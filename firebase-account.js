/* Firebase account integration — Ruang Dmitrive Sky */
(function () {
  "use strict";

  const firebaseConfig = {
    apiKey: "AIzaSyBYGMJmV93rEhEr9rNyWObWqUYZyBcVBlM",
    authDomain: "ruang-dmitrive-sky.firebaseapp.com",
    projectId: "ruang-dmitrive-sky",
    storageBucket: "ruang-dmitrive-sky.firebasestorage.app",
    messagingSenderId: "919537216887",
    appId: "1:919537216887:web:280d169531ac3a09eb8572"
  };

  const FAV_KEY = "dmitrive_favorites_v1";
  const PROGRESS_PREFIX = "dmitrive_reading_";
  const $ = function (id) { return document.getElementById(id); };
  let auth, db, currentUser = null, selectedStoryId = null, selectedStoryTitle = "", mode = "login";

  function message(text, isError) {
    const el = $("accountMessage");
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("error", !!isError);
  }

  function openAccount() {
    $("accountModal").classList.add("open");
    $("accountModal").setAttribute("aria-hidden", "false");
    message("");
  }
  function closeAccount() {
    $("accountModal").classList.remove("open");
    $("accountModal").setAttribute("aria-hidden", "true");
  }
  function setMode(nextMode) {
    mode = nextMode;
    const registering = mode === "register";
    $("accountTitle").textContent = registering ? "Buat akun baru" : "Selamat datang kembali";
    $("accountSubtitle").textContent = registering
      ? "Daftar untuk menyimpan profil, progres membaca, dan cerita favoritmu."
      : "Masuk untuk melanjutkan perjalanan membaca dari perangkat mana pun.";
    $("accountNameLabel").hidden = !registering;
    $("accountName").required = registering;
    $("accountSubmit").textContent = registering ? "Daftar akun" : "Masuk";
    $("accountForgot").hidden = registering;
    $("accountSwitchText").innerHTML = registering
      ? 'Sudah punya akun? <button id="accountSwitch" type="button">Masuk</button>'
      : 'Belum punya akun? <button id="accountSwitch" type="button">Daftar</button>';
    $("accountSwitch").addEventListener("click", function () {
      setMode(registering ? "login" : "register");
    });
    $("accountPassword").autocomplete = registering ? "new-password" : "current-password";
    message("");
  }

  function readFavorites() {
    try {
      const value = JSON.parse(localStorage.getItem(FAV_KEY) || "{}");
      if (Array.isArray(value)) {
        const converted = {};
        value.forEach(function (id) { converted[id] = { active: true, updatedAt: 0 }; });
        return converted;
      }
      return value && typeof value === "object" ? value : {};
    } catch (_) { return {}; }
  }
  function writeFavorites(value) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(value)); } catch (_) {}
  }
  function isFavorite(storyId) {
    const item = readFavorites()[storyId];
    return !!(item && item.active);
  }
  function renderFavoriteList() {
    const host = $("accountFavoriteList");
    if (!host) return;
    const items = readFavorites();
    const active = Object.keys(items).filter(function (id) { return items[id] && items[id].active; });
    host.innerHTML = active.length
      ? '<strong>Cerita favorit</strong>' + active.map(function (id) {
          const title = items[id].title || id;
          return '<div class="account-favorite-item">★ ' + String(title).replace(/[&<>"']/g, function (c) { return ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" })[c]; }) + '</div>';
        }).join("")
      : '<strong>Cerita favorit</strong><small>Belum ada cerita favorit.</small>';
    host.hidden = false;
  }

  function updateFavoriteButton() {
    const button = $("favoriteStoryBtn");
    if (!button || !selectedStoryId) return;
    const active = isFavorite(selectedStoryId);
    button.classList.toggle("is-favorite", active);
    button.setAttribute("aria-pressed", String(active));
    button.textContent = active ? "★ Tersimpan di favorit" : "☆ Tambahkan ke favorit";
  }

  async function syncFavorites(user) {
    const local = readFavorites();
    const ref = db.collection("users").doc(user.uid).collection("favorites");
    const snapshot = await ref.get();
    snapshot.forEach(function (doc) {
      const remote = doc.data() || {};
      const localItem = local[doc.id];
      const remoteTime = Number(remote.updatedAt) || 0;
      const localTime = localItem ? Number(localItem.updatedAt) || 0 : -1;
      if (!localItem || remoteTime > localTime) {
        local[doc.id] = { active: remote.active !== false, updatedAt: remoteTime };
      } else if (localTime > remoteTime) {
        ref.doc(doc.id).set(local[doc.id], { merge: true }).catch(console.warn);
      }
    });
    Object.keys(local).forEach(function (id) {
      if (!snapshot.docs.some(function (doc) { return doc.id === id; })) {
        ref.doc(id).set(local[id], { merge: true }).catch(console.warn);
      }
    });
    writeFavorites(local);
  }

  async function syncProgress(user) {
    const collection = db.collection("users").doc(user.uid).collection("progress");
    const localKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.indexOf(PROGRESS_PREFIX) === 0) localKeys.push(key);
    }
    for (const key of localKeys) {
      const storyId = key.slice(PROGRESS_PREFIX.length);
      let localValue;
      try { localValue = JSON.parse(localStorage.getItem(key) || "null"); } catch (_) { localValue = null; }
      if (!localValue) continue;
      const doc = await collection.doc(storyId).get();
      const remoteValue = doc.exists ? doc.data() : null;
      const localTime = Number(localValue.updatedAt) || 0;
      const remoteTime = remoteValue ? Number(remoteValue.updatedAt) || 0 : -1;
      if (!remoteValue || localTime > remoteTime) {
        await collection.doc(storyId).set({
          page: Number(localValue.page) || 0,
          updatedAt: localTime || Date.now()
        }, { merge: true });
      } else {
        localStorage.setItem(key, JSON.stringify(remoteValue));
      }
    }
    const snapshot = await collection.get();
    snapshot.forEach(function (doc) {
      const key = PROGRESS_PREFIX + doc.id;
      let localValue = null;
      try { localValue = JSON.parse(localStorage.getItem(key) || "null"); } catch (_) {}
      const remoteValue = doc.data();
      if (!localValue || (Number(remoteValue.updatedAt) || 0) > (Number(localValue.updatedAt) || 0)) {
        localStorage.setItem(key, JSON.stringify(remoteValue));
      }
    });
  }

  async function syncUser(user) {
    try {
      await db.collection("users").doc(user.uid).set({
        displayName: user.displayName || "",
        email: user.email || "",
        photoURL: user.photoURL || "",
        updatedAt: Date.now()
      }, { merge: true });
      await syncProgress(user);
      await syncFavorites(user);
      message("Akun tersinkronisasi. Progres dan favorit sudah diperbarui.");
      if (selectedStoryId) updateFavoriteButton();
    } catch (error) {
      console.error("Sinkronisasi akun gagal:", error);
      message("Login berhasil, tetapi sinkronisasi belum selesai. Periksa koneksi dan Security Rules.", true);
    }
  }

  function renderAccount(user) {
    currentUser = user || null;
    const profile = $("accountProfile");
    const form = $("accountForm");
    const google = $("googleAccountButton");
    const switchText = $("accountSwitchText");
    if (user) {
      $("accountButton").textContent = (user.displayName || "Akun").split(" ")[0];
      $("accountTitle").textContent = "Akun kamu";
      $("accountSubtitle").textContent = "Profil Ruang Dmitrive Sky";
      $("accountDisplayName").textContent = user.displayName || "Pembaca";
      renderFavoriteList();
      $("accountEmail").textContent = user.email || "";
      const avatar = $("accountAvatar");
      if (user.photoURL) {
        avatar.src = user.photoURL;
        avatar.hidden = false;
      } else {
        avatar.hidden = true;
      }
      profile.hidden = false;
      form.hidden = true;
      google.hidden = true;
      switchText.hidden = true;
      $("accountFavoriteList").hidden = false;
    } else {
      $("accountButton").textContent = "Masuk";
      $("accountTitle").textContent = mode === "register" ? "Buat akun baru" : "Selamat datang kembali";
      profile.hidden = true;
      form.hidden = false;
      google.hidden = false;
      switchText.hidden = false;
      $("accountFavoriteList").hidden = true;
    }
  }

  function friendlyError(error) {
    const code = error && error.code ? error.code : "";
    const messages = {
      "auth/email-already-in-use": "Email ini sudah terdaftar. Silakan masuk.",
      "auth/invalid-email": "Format email belum benar.",
      "auth/weak-password": "Kata sandi terlalu lemah. Gunakan minimal 6 karakter.",
      "auth/user-not-found": "Akun dengan email tersebut tidak ditemukan.",
      "auth/wrong-password": "Kata sandi tidak sesuai.",
      "auth/invalid-credential": "Email atau kata sandi tidak sesuai.",
      "auth/popup-closed-by-user": "Jendela login Google ditutup sebelum selesai.",
      "auth/popup-blocked": "Popup Google diblokir browser. Izinkan popup lalu coba lagi.",
      "auth/network-request-failed": "Koneksi internet bermasalah. Coba lagi."
    };
    return messages[code] || (error && error.message) || "Terjadi kesalahan. Silakan coba lagi.";
  }

  async function init() {
    // Tombol akun tetap dapat membuka modal meskipun Firebase belum termuat.
    const accountButton = $("accountButton");
    if (accountButton) {
      accountButton.addEventListener("click", function () {
        openAccount();
        renderAccount(currentUser);
        if (!window.firebase || !firebase.apps || !firebase.apps.length) {
          message("Layanan akun belum siap. Periksa koneksi internet lalu muat ulang halaman.", true);
        }
      });
    }

    if (!window.firebase || !firebase.initializeApp) {
      message("Firebase SDK tidak berhasil dimuat. Periksa koneksi internet.", true);
      return;
    }
    try {
      firebase.initializeApp(firebaseConfig);
      auth = firebase.auth();
      db = firebase.firestore();
      await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    } catch (error) {
      console.error(error);
      message("Firebase belum dapat diinisialisasi: " + friendlyError(error), true);
      return;
    }

    $("accountClose").addEventListener("click", closeAccount);
    $("accountModal").addEventListener("click", function (event) {
      if (event.target.dataset.accountClose) closeAccount();
    });
    $("accountForm").addEventListener("submit", async function (event) {
      event.preventDefault();
      message("");
      const email = $("accountEmailInput").value.trim();
      const password = $("accountPassword").value;
      const submit = $("accountSubmit");
      submit.disabled = true;
      try {
        if (mode === "register") {
          const credential = await auth.createUserWithEmailAndPassword(email, password);
          const name = $("accountName").value.trim();
          if (name) await credential.user.updateProfile({ displayName: name });
          await syncUser(credential.user);
          renderAccount(auth.currentUser);
          message("Akun berhasil dibuat. Selamat datang!");
        } else {
          await auth.signInWithEmailAndPassword(email, password);
          closeAccount();
        }
      } catch (error) {
        message(friendlyError(error), true);
      } finally { submit.disabled = false; }
    });
    $("googleAccountButton").addEventListener("click", async function () {
      message("");
      try {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: "select_account" });
        await auth.signInWithPopup(provider);
        closeAccount();
      } catch (error) { message(friendlyError(error), true); }
    });
    $("accountForgot").addEventListener("click", async function () {
      const email = $("accountEmailInput").value.trim();
      if (!email) { message("Masukkan alamat email terlebih dahulu.", true); return; }
      try {
        await auth.sendPasswordResetEmail(email);
        message("Tautan pengaturan ulang kata sandi sudah dikirim ke email.");
      } catch (error) { message(friendlyError(error), true); }
    });
    $("accountEditProfile").addEventListener("click", async function () {
      const nextName = window.prompt("Nama tampilan baru:", currentUser && currentUser.displayName || "");
      if (nextName === null) return;
      const cleanName = nextName.trim();
      if (!cleanName) { message("Nama tampilan tidak boleh kosong.", true); return; }
      try {
        await currentUser.updateProfile({ displayName: cleanName });
        await db.collection("users").doc(currentUser.uid).set({ displayName: cleanName, updatedAt: Date.now() }, { merge: true });
        renderAccount(currentUser);
        message("Nama profil berhasil diperbarui.");
      } catch (error) { message(friendlyError(error), true); }
    });
    $("accountLogout").addEventListener("click", async function () {
      try { await auth.signOut(); closeAccount(); }
      catch (error) { message(friendlyError(error), true); }
    });
    $("favoriteStoryBtn").addEventListener("click", async function () {
      if (!selectedStoryId) return;
      if (!currentUser) {
        openAccount();
        renderAccount(null);
        message("Masuk terlebih dahulu untuk menyinkronkan favorit antarperangkat.");
        return;
      }
      const favorites = readFavorites();
      const next = { active: !(favorites[selectedStoryId] && favorites[selectedStoryId].active), title: selectedStoryTitle || selectedStoryId, updatedAt: Date.now() };
      favorites[selectedStoryId] = next;
      writeFavorites(favorites);
      updateFavoriteButton();
      renderFavoriteList();
      if (currentUser) {
        try {
          await db.collection("users").doc(currentUser.uid).collection("favorites").doc(selectedStoryId).set(next, { merge: true });
        } catch (error) { message("Favorit tersimpan di perangkat, tetapi belum tersinkronisasi.", true); }
      }
    });

    window.RDSyncProgress = function (storyId, page, updatedAt) {
      if (!currentUser || !storyId) return;
      db.collection("users").doc(currentUser.uid).collection("progress").doc(String(storyId)).set({
        page: Number(page) || 0,
        updatedAt: Number(updatedAt) || Date.now()
      }, { merge: true }).catch(function (error) {
        console.warn("Progres belum tersinkronisasi:", error);
      });
    };
    window.RDSetSelectedStory = function (storyId, storyTitle) {
      selectedStoryId = storyId;
      selectedStoryTitle = storyTitle || storyId;
      updateFavoriteButton();
    };
    window.RDUpdateFavoriteButton = updateFavoriteButton;

    auth.onAuthStateChanged(async function (user) {
      renderAccount(user);
      if (user) await syncUser(user);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setMode("login");
    init();
  });
})();
