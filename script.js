/* ==========================================================
   RUANG DMITRIVE SKY — DATA CERITA DAN INTERAKSI
   Edit bagian STORY_DATA untuk mengganti judul, deskripsi,
   tokoh, bab, video, dan sinopsis cerita milikmu.
   ========================================================== */

const STORY_DATA = [
  {
    id: "andai",
    title: "Andai Kau Bukan Idola",
    subtitle: "Menyukai Bintang Tanpa Pernah Berharap Bisa Memilikinya.",
    type: "Novel",
    genre: "Slice of Life · Angst · Fan Fiction",
   status: "END",
    cover: "assets/cover/andaikaubukanidola.jpg",
    description: `
Cerita ini hanyalah kisah fiksi yang terinspirasi dari makna lagu "Andai 'Ku Bukan Idola", diceritakan dari sudut pandang seorang cowok bernama Christian-seorang fans biasa yang tanpa sengaja menemukan arti lain dari sosok seorang idola.

Sebuah cerita tentang rasa kagum, batas antara penggemar dan idola, serta perasaan yang tumbuh di tempat yang seharusnya tidak terjadi.

Ditulis oleh seorang fans yang mencoba menuangkan imajinasi tentang bagaimana jika sebuah pertemuan kecil mampu mengubah segalanya.
`,
   disclaimer: `

Cerita ini merupakan karya fiksi.

Nama, tokoh, tempat, dan kejadian di dalamnya dibuat untuk kepentingan cerita. Kesamaan dengan kehidupan nyata merupakan kebetulan.

Mohon bijak dalam membaca dan menghargai proses kreatif penulis.
`,
    prologue: `
Tidak semua cerita dimulai dari sesuatu yang luar biasa. Terkadang, semuanya berawal dari kejadian yang sederhana yang bahkan tidak pernah kita anggap penting.

Bagi Christian, kehidupan berjalan sebagaimana mestinya. Seorang mahasiswa dengan rutinitas, teman-teman, dan kesibukannya sendiri. 

Dunia Idol bukan sesuatu yang pernah menarik perhatiannya. JKT48 hanya sebatas nama idol group yang pernah ia dengar, tanpa pernah terpikir untuk mengenal lebih jauh.

Sampai suatu sore, Daniel datang membawa empat tiket konser yang gagal ia jual. Sebuah ajakan sederhana yang awalnya hanya dianggap pengalaman baru. 

Christian akhirnya mengiyakan, tanpa tahu keputusan kecil itu akan membawanya memasuki dunia yang selama ini hanya ia lihat dari kejauhan.

Dunia dengan panggung, sorotan lampu, nyanyian dan ribuan orang yang menganggumi seseorang yang sama.

Di antara banyaknya wajah yang berdiri diatas panggung, ada seseorang yang kelak menarik perhatiannya. Bukan sekedar karena statusnya seorang idol, melainkan ada sisi lain dari dirinya yang perlahan ingin Christian kenal.

Namanya...

**Kathrina Irene**

Seorang idola yang dikenal banyak orang, tetapi juga seorang gadis biasa yang memiliki kehidupan, perasaan dan cerita dibalik senyumnya.

Lalu, bagaimana jika seorang penggemar biasa bertemu dengan seseorang yang selama ini hanya bisa ia lihat dari atas panggung?

Dan bagaimana pertemuan itu perlahan membuat keduanya mempertanyakan batas antara seorang penggemar dan idolanya?

Mungkin, semuanya memang hanya berawal dari sebuah konser.
    `,
    introVideo: "assets/video/andaikaubukanidola.mp4", // Kosongkan "" jika tidak memakai video.
    introVideoCaption: `
Sebuah cuplikan kecil untuk memperkenalkan kisah ini.

*Selamat menikmati perjalanan cerita.*
`,
    characters: [
      {name:"Christian Aditama", nickname:"Christian", photo:"assets/tokoh/andaikaubukanidola/christian.jpg", description:"Seorang mahasiswa yang terlihat santai dan percaya diri, tetapi sebenarnya menyimpan banyak keraguan dalam hidupnya."},
      {name:"Kathrina Irene", nickname:"Kathrina", photo:"assets/tokoh/andaikaubukanidola/kathrina.jpg", description:"Seorang member JKT48 yang sedang berada di puncak popularitas. Di atas panggung dia adalah bintang, tetapi di luar panggung dia hanyalah Kathrin-gadis yang ingin dipahami."},
   {name:"Gito Aditama", nickname:"Gito", photo:"assets/tokoh/andaikaubukanidola/gito.jpg", description:"Kakak Christian. Percaya diri, populer. Namun ada satu hal yang membuat nya takut, Christian juga mulai menggemari Kathrin."},
   {name:"Cornellio", nickname:"Daniel", photo:"assets/tokoh/andaikaubukanidola/daniel.jpg", description:"Sahabat yang lebih kalem dan rasional. Sering menjadi penengah ketika Christian terlalu mengikuti perasaan."},
   {name:"Justin Chandra", nickname:"Justin", photo:"assets/tokoh/andaikaubukanidola/justin.jpg", description:"Sahabat Christian sejak lama. Orang yang selalu mendengar semua keluh kesah Christian walau selalu berujung menjadi sosok yang menyebalkan."},
   {name:"Febriollan", nickname:"Ollan", photo:"assets/tokoh/andaikaubukanidola/ollan.jpg", description:"Teman yang humoris dan suka menggoda Christian. Namun sebenarnya sangat mendukung sahabatnya."},
   {name:"Indah Cahya", nickname:"Indah", photo:"assets/tokoh/andaikaubukanidola/indah.jpg", description:"Sosok yang tenang dan dewasa. Sering menjadi tempat Kathrina meminta nasihat ketika menghadapi masalah."},
   {name:"Marsha Lenathea", nickname:"Marsha", photo:"assets/tokoh/andaikaubukanidola/marsha.jpg", description:"Sahabat dekat Kathrina yang selalu menjadi orang pertama yang menyadari perubahan perasaan Kathrin. Ceria, jahil, tetapi sangat peduli."},
   {name:"Anggelina Christy", nickname:"Christy", photo:"assets/tokoh/andaikaubukanidola/christy.jpg", description:"Sahabat yang paling sering mencairkan suasana. Selalu membuat kelompok mereka tertawa."},
   {name:"Azizi Shaffa", nickname:"Zee", photo:"assets/tokoh/andaikaubukanidola/zee.jpg", description:"Sosok yang tegas dan protektif. Dia sangat menjaga Kathrina karena tahu beratnya kehidupan seorang idola."},
   {name:"Reva Fidela", nickname:"Adel", photo:"assets/tokoh/andaikaubukanidola/adel.jpg", description:"Sahabat yang sering memberikan sudut pandang berbeda. Dia orang yang paling cepat membaca keadaan."},     
    ],
    chapters: [
  {
    title: "Awal Mula Pertemuan",
    text: `
Hujan baru saja berhenti mengguyur kota Jakarta. Sisa air hujan masih terlihat di jalanan, memantulkan cahaya lampu kendaraan yang mulai ramai. Suasana kedai kopi kecil di pinggir jalan itu terasa hangat, menjadi tempat favorit bagi Christian dan teman-temannya untuk berkumpul.

Di meja pojok dekat jendela, Christian duduk bersama Justin dan Ollan. Tiga gelas kopi berada di atas meja, ditemani beberapa makanan ringan yang hampir habis.

Obrolan mereka sebenarnya tidak membahas sesuatu yang penting. Hanya percakapan biasa tentang kuliah, pekerjaan, dan hal-hal kecil yang sering mereka tertawakan bersama.

"Gue masih nggak habis pikir sama dosen kemarin. Tugasnya bilang gampang, tapi pas dikumpulin kayak mau bikin skripsi."

Justin tertawa. "Makanya jangan suka nunda pekerjaan atau tugas."

Ollan yang mendengar itu, langsung melihat Justin dengan wajah tidak percaya. "Lo ngomong begitu? Orang yang baru ngerjain tugas lima jam sebelum deadline?"

Justin terdiam.

Christian yang melihat dan mendengar itu hanya tersenyum kecil. "Kalian berdua kalau debat nggak pernah ada habisnya."

"Namanya juga hiburan gratis."

Christian menggeleng pelan. Bagi Christian, momen seperti ini adalah sesuatu yang sederhana, tetapi menyenangkan. Tidak ada tekanan, tidak ada masalah besar. Hanya tiga sahabat yang menghabiskan waktu bersama.

Namun sore itu, seseorang datang membawa masalah baru.

Pintu kedai terbuka. Seorang pria berjalan masuk dengan langkah cepat.

**Daniel.**

Christian langsung menyadari ada yang berbeda. Biasanya Daniel adalah orang yang paling tenang di antara mereka. Dia jarang panik dan selalu punya cara menghadapi masalah.

Tapi hari ini...

Wajah Daniel terlihat kacau. Dia bahkan tidak menyapa seperti biasanya. Daniel langsung berjalan menuju meja mereka sambil membawa sebuah tas.

"Lah, kenapa muka lo begitu? Kayak habis lihat saldo rekening."

Daniel tidak menjawab, dia langsung duduk di kursi kosong. Tas yang dibawanya diletakkan di atas meja. "Gue punya masalah besar."

Christian menatap Daniel dengan serius. "Masalah apa?"

Daniel menarik napas panjang, Kemudian dia membuka tasnya dan meletakkan sesuatu.

Beberapa lembar kertas dikeluarkan dan diletakkan di atas meja. Christian melihat benda itu. **Tiket.**

Tulisan besar di bagian atas langsung terlihat.

**JKT48 10th Anniversary Concert "HEAVEN" & Gaby Graduation**

Christian mengangkat alis. "Tiket konser?"

Daniel mengangguk dengan wajah sedih. "Iya."

Ollan mengambil salah satu tiket. "Terus kenapa? Bukannya konser JKT48 itu banyak yang mau nonton?"

Daniel menatap Ollan. "Masalahnya..." Dia berhenti sebentar. "Gue beli empat."

Suasana meja langsung hening. Justin langsung menatap Daniel. "Empat?"

Daniel mengangguk pelan. "Empat."

Christian melihat jumlah tiket yang ada di meja. Empat tiket. Semuanya atas nama Daniel. Christian menahan senyum. "Kenapa beli empat?"

Daniel mengusap wajahnya.



**[Flashback] - Beberapa Hari Sebelumnya**

Daniel duduk di depan laptop. Matanya fokus melihat halaman pembelian tiket. Hari itu adalah hari yang sudah ditunggu oleh banyak penggemar JKT48.

**Konser 10th Anniversary Concert "HEAVEN" & Gaby Graduation**

Bukan hanya konser biasa. Itu adalah perayaan perjalanan panjang JKT48 selama sepuluh tahun. Dan bagi banyak penggemar, termasuk Daniel, momen itu sangat spesial.

Daniel sebenarnya hanya berniat membeli satu tiket. Satu tiket untuk dirinya sendiri. Namun ketika melihat pilihan kursi yang tersedia, dia mulai berpikir.

-"Kalau beli sekarang, siapa tahu nanti ada teman atau orang yang mau ikut. Naikin harga dikit, lumayanlah bisa untung gue. Keren banget otak lo Daniel, calon pebisinis muda nih bos!"

Tangannya bergerak. *Klik!* Satu tiket.

Lalu *Klik!* Dua tiket.

Kemudian tanpa sadar... 

*Klik!! Klik!!!* Empat tiket berhasil terbeli.

Daniel terdiam melihat layar. Dia menghitung ulang. Satu, dua, tiga, empat.

-"Gue udah beli empat, sekarang aman, gue cuma tinggal cari orang yang mau nampung tiket gue"

Namun ternyata, benar adanya bahwa hari sial itu tidak ada di Kalender, tiket Daniel tidak laku barangkali satu pun.


**[Kembali ke Kedai Kopi]**

"Awalnya gue pikir gampang. Gue jual tiga tiket sisanya."

Justin mengambil tiket tersebut. "Terus?"

Daniel menghela napas. "Nggak ada yang beli. Niat mau untung malah buntung"

Ollan tertawa kecil. "Mampus lo, lagian bisa-bisanya kepikiran buat jadi calo, tapi masa konser JKT48 nggak ada yang mau?"

Daniel langsung menunjuk Ollan. "Bukan begitu. Yang mau banyak, tapi kebanyakan sudah punya tiket."

Christian melihat tiket tersebut. Jujur saja, Christian mengenal JKT48.

Dia tahu mereka adalah grup besar dengan banyak penggemar. Namun Christian bukan tipe orang yang mengikuti dunia idol.

Baginya, musik hanyalah hiburan. "Jadi sekarang lo mau gimana?"

Daniel melihat ke arah mereka bertiga. Kemudian senyum kecil muncul di wajahnya.

Christian langsung merasa curiga. "Kenapa lo lihat kita begitu?"

Daniel mendorong tiga tiket ke arah mereka. "Kalian beli."

Hening, lalu...

"Hah?"
"Serius?"

Christian hanya menatap Daniel. "Lo ngajak kita nonton?"

Daniel mengangguk. "Iya."

"Gue kira masalah besar lo sesuatu yang serius dan lo juga malah ngajak-ngajak kita kedalam masalah besar lo itu."

Daniel menunjuk tiket. "Ini serius buat gue, tiket Konser JKT48 mahal anjir. Gue ambil Row deket panggung, lagian kalian temen gue. Kita harus berbagi pengalaman baik dan buruk."

Christian tertawa kecil. Namun Daniel tetap terlihat yakin. "Kalian nggak pernah coba nonton konser mereka kan?"

Justin, Ollan dan Christian saling menatap lalu kompak menggeleng.

"Gue tahu Idol group Ibukota satu ini, tapi gue baru tahu ternyata mereka masih ada."

"Iyalagi, gue kira udah bubar."

Daniel langsung menoleh Ollan dengan mulut sedikit menganga tak percaya. "Mulut kalian, gue tampol ya. Makanya karena kalian belum nonton, ayo coba."

Christian menyandarkan tubuhnya ke kursi. "Tapi gue bukan fans JKT48."

Daniel tersenyum. "Nggak harus jadi fans dulu buat menikmati sesuatu. Awalnya gue dulu biasa aja, eh malah kelelep dalam dunia idol ini.

Daniel mengangkat bahunya "Dan... kalian harus tau sekalo masuk nggak ada kunci untuk keluar"

Kalimat itu membuat Christian diam sebentar. Ada benarnya.

Kadang seseorang menemukan sesuatu yang baru bukan karena mencari, tetapi karena mencoba. Beberapa menit kemudian, perdebatan panjang dimulai. Ollan masih mencari alasan untuk menolak. Justin menghitung dan menawar biaya tiket. Sedangkan Christian hanya melihat tiket yang ada di meja.

**JKT48 10th Anniversary Concert "HEAVEN" & Gaby Graduation**

Entah kenapa, ada rasa penasaran kecil muncul dalam dirinya. Bukan karena konsernya. Bukan karena idolanya. Tapi karena melihat Daniel begitu bersemangat membicarakan sesuatu yang dia sukai.

"Gimana?"

Christian melihat Justin dan Ollan. Justin mengangkat bahu. "Kalau Christian ikut, gue ikut."

Ollan menghela napas. "Kenapa keputusan selalu nunggu Christian?"

Justin tersenyum. "Karena biasanya dia paling masuk akal."

Christian tertawa kecil. "Padahal gue yang paling sering bikin keputusan aneh."

Daniel tersenyum. "Jadi?"

Christian melihat tiket terakhir, kemudian mengambilnya. "Oke."

Daniel langsung tersenyum lebar. "Serius?"

"Iya. Anggap aja pengalaman baru."

Ollan langsung menunjuk Christian. "Gue nggak percaya. Orang yang paling nggak tertarik sama idol malah duluan setuju."

Christian hanya tersenyum.

Saat itu Christian belum tahu...

Bahwa keputusan kecil di kedai kopi sore itu akan membawa dirinya menuju sebuah cerita yang tidak pernah dia bayangkan.

Sebuah cerita tentang panggung. Tentang batas antara idola dan manusia biasa, dan tentang seseorang bernama **Kathrina Irene.**


*Lokasi: Jakarta International Stadium - Ruang Persiapan JKT48*

Sehari Sebelum Konser, suara musik terdengar memenuhi ruangan besar di dalam Jakarta International Stadium Lampu panggung yang belum sepenuhnya dinyalakan tetap memberikan kesan megah. Para kru berjalan kesana kemari memastikan semua persiapan berjalan sempurna.

Besok adalah hari besar.

Konser *JKT48 10th Anniversary Concert "HEAVEN" & Gaby Graduation* akan digelar.

Namun sebelum konser dimulai, para member harus melewati beberapa tahap persiapan.

Malam itu adalah jadwal baik para staff, member dan coach koreografer untuk melakukan gladi kotor *(technical/partial rehearsal)*, latihan parsial per bagian, dan pengecekan alat *(sound/light check)*.

Latihan penuh pertama dengan konsep panggung, perpindahan posisi, kamera, serta urutan acara. Di tengah panggung, seorang gadis berdiri dengan pakaian biasa untuk latihan.

**Kathrina.**

Rambutnya diikat sederhana, wajahnya terlihat lelah, tetapi matanya masih menunjukkan semangat. Musik kembali diputar.

*"Posisi tiga puluh detik lagi!"*

Suara coach terdengar dari pinggir panggung. Kathrina segera bergerak mengikuti formasi.

Di sampingnya ada Marsha, Indah, Christy, Adel, Zee dan banyak member lainnya. Mereka semua berusaha memberikan yang terbaik.

Setelah lagu selesai dan musik berhenti.

Kathrina menarik napas panjang. “Capek juga ya..."

Marsha langsung duduk di lantai. “Capek, tapi besok bakal lebih capek."

Christy tertawa. "Tapi seru. Sepuluh tahun JKT48 bukan momen biasa.”

Indah mengangguk. "Apalagi konser ini sekaligus perayaan graduation kak Gaby. Semua orang pasti ingin memberikan yang terbaik."

Kathrina melihat panggung yang luas di depannya. Ribuan kursi penonton terlihat kosong karena konser belum dimulai. Namun dalam pikirannya, dia bisa membayangkan tempat itu penuh oleh penggemar. "Aneh ya..."

Zee menoleh. “Aneh kenapa?"

Kathrina tersenyum kecil. "Di panggung, banyak orang mengenal kita. Tapi kadang aku penasaran... apakah ada orang yang melihat kita bukan sebagai idola?"

Adel memperhatikan Kathrina. "Maksudnya?"

Kathrina terdiam sebentar, dia hanya tersenyum. "Nggak apa-apa."

Namun Marsha yang mengenal Kathrina cukup lama langsung menyadari sesuatu. "Jangan bilang kamu memikirkan seseorang."

Kathrina langsung menatap Marsha. "Hah? Nggak."

Christy ikut menggoda. "Mukanya udah ngejawab semua."

Kathrina hanya tertawa kecil. Mereka kembali berlatih. Tidak ada yang tahu bahwa besok malam. Seseorang yang tidak pernah masuk ke dunia mereka akan datang.

Sedangkan disisi lain, Christian masih berdiri di depan lemari sambil memilih pakaian untuk konser besok.

Sebuah jaket hitam sudah berada di atas tempat tidur bersama beberapa pilihan kaus.

Bagi Christian, ini terasa sedikit aneh, biasanya kalau pergi bersama Justin, Ollan, atau Daniel, dia tidak pernah terlalu memikirkan penampilan.

Tapi kali ini berbeda. Mungkin karena ini pertama kalinya Christian datang ke acara yang benar-benar asing baginya. Tiba-tiba pintu kamar terbuka.

Gito berdiri di sana sambil menyilangkan tangan. "Tumben banget lo lama pilih baju."

Christian menoleh. "Kak, kebiasaan masuk kamar orang tanpa ketuk masih belum berubah?"

Gito tertawa kecil lalu masuk, matanya langsung tertuju pada tiket yang ada di meja. "Jadi benar lo mau pergi?"

Christian melihat arah pandangan kakaknya. "Iya. Kenapa?"

Gito mengambil tiket itu dan melihatnya, snyumnya langsung muncul.

"JKT48 10th Anniversary Concert 'HEAVEN' & Gaby Graduation." Dia mengangguk pelan. "Konser ini bakal besar."

Christian berjalan sambil membawa beberapa pilihan baju lalu duduk di tepi tempat tidur.

Setelah meletakkan beberapa baju itu, pandangan Christian terangkat untuk menatap Gito. "Kakak tahu banyak soal JKT48?"

Gito tertawa kecil. "Oh tentu dong. Kakak udah lama ngikutin mereka."

Christian terlihat sedikit terkejut. Selama ini dia hanya mengenal Gito sebagai kakaknya yang suka musik dan mengikuti banyak hal, tetapi tidak menyangka Gito adalah penggemar JKT48. "Sejak kapan?"

Gito berjalan melihat poster kecil JKT48 yang tersimpan di galeri hp nya sendiri. "Udah lama. Dari dulu kakak tertarik karena JKT48 bukan cuma soal nyanyi atau dance."

Gito kembali melihat Christian. "Mereka punya sistem yang beda."

Christian memperhatikan. "Beda gimana?"

Gito duduk di kursi dekat meja belajar. "Dunia JKT48 itu punya banyak aturan."

Christian mengangkat alis. "Aturan?"

Gito mengangguk. "Iya."

Gito menyandarkan tubuhnya pada sandaran kursi dan melanjutkan penjelasannya. "Banyak orang lihat mereka cuma sebagai idol yang tampil di panggung. Padahal di balik itu ada banyak kegiatan dan hubungan antara member sama fans."

Gito mengambil tiket konser dari tangan Christian. "Ada pertunjukan teater rutin tiap minggunya. Ada konser spesial seperti yang besok lo datangi. Ada event Personal Meet & Greet, sesi 2-Shot, OFC Event, dan banyak event lainnya."

Christian mendengarkan dengan serius. "Jadi fans bisa bertemu langsung?"

"Bisa, tapi tetap ada batasnya."

Gito meletakkan tiket itu kembali. "Itu yang banyak orang nggak pahami."

Christian diam dan Gito melanjutkan.

"JKT48 punya yang namanya **golden rules.**"

"Golden rules?"

"Aturan dasar yang harus dihormati. Bukan cuma untuk member, tapi juga penggemar."

Gito menatap Christian. "Fans harus tahu batas. Mendukung boleh, mengagumi boleh, tapi jangan sampai merasa memiliki."

Kalimat itu membuat Christian terdiam. Entah kenapa, cara Gito mengatakannya terdengar sangat serius. "Maksud kakak?"

Gito kembali bersandar di kursi. "Kadang orang lupa kalau seorang idola tetap manusia. Mereka punya kehidupan sendiri, punya perasaan sendiri."

Christian mengangguk perlahan. Gito kemudian melihat pakaian yang sudah dipilih Christian. Senyum jahil muncul di wajahnya.

"Tapi yang bikin kakak penasaran..."

Christian langsung menoleh. "Apa?"

Gito menunjuk pakaian di tempat tidur. "Kenapa lo sampai mikirin pakaian kalau katanya cuma mau nongkrong dan nonton konser?"

Christian terdiam sesaat. Dia tahu pertanyaan itu sulit dijawab, karena sebenarnya Christian sendiri tidak tahu. "Ya... cuma mau lihat aja."

Gito tersenyum. "Lihat konser, yakin itu doang?"

Christian mengangguk. "Iyalah apalagi, lagian..."

Christian melirik pakaian yang masih berserakan diatas kasurnya. "masa lihat konser pake pakaian yang acak-acakan, kan nggak mungkin"

Gito berdiri lalu berjalan menuju pintu. Sebelum keluar kamar, dia berhenti di dekat pintu. Ekspresinya berubah menjadi lebih serius. "Christian."

Christian menoleh.

"Kakak cuma mau bilang satu hal."

Christian memperhatikan.

"Kalau lo sudah masuk ke dunia JKT48..." Dia berhenti sebentar. "...bakal susah buat cari jalan keluar."

Christian mengernyit. "Maksudnya?"

Gito tersenyum kecil. "Nanti lo juga ngerti. Kakak yakin, Daniel pernah ngomong hal yang hampir sama kan?"

Christian terdiam, dia mengingat perkataan Daniel di kedai kopi, dan memang benar pesan itu sama.

Gito melanjutkan. "Awalnya cuma mau coba nonton. Terus mulai hafal lagu, kenal nama-nama member dan mulai ikut-ikutan event."

Gito menunjuk tiket konser. "Pelan-pelan dunia itu bisa bikin lo tertarik."

Christian hanya diam mendengarkan, lalu Gito memberikan peringatan terakhir.

"Tapi satu hal lagi." Christian menatap kakaknya. "Jangan jatuh cinta."

Christian langsung mengangkat alis. "Hah?"

Gito tertawa kecil. "Serius." Dia membuka pintu kamar. "Kagum boleh. Mendukung boleh. Tapi jangan lupa posisi lo."

Christian masih diam.

**"Mereka idola, dan lo cuma fans."**

Kalimat itu sederhana, namun terdengar seperti peringatan.

*"Jangan sampai lo lupa batas hanya karena merasa dekat."*

Gito kemudian keluar dari kamar, pintu tertutup perlahan.

Christian kembali melihat tiket di tangannya. Sebuah tiket konser yang awalnya hanya dianggap sebagai ajakan biasa dari Daniel.

Namun sekarang...

Tiket itu terasa seperti membawa banyak pertanyaan.

Seperti apa sebenarnya JKT48? Seperti apa dunia yang membuat kakaknya bertahan menjadi fans selama bertahun-tahun Dan kenapa Gito sampai mengingatkannya agar tidak jatuh cinta?

Christian tersenyum kecil.

*"Tenang saja. Gue cuma datang nonton konser."*

Dia tidak tahu...

Bahwa terkadang manusia paling sering salah pada hal yang paling dia yakini.

Karena malam konser itu. Christian tidak hanya akan melihat seorang idola. Dia akan melihat seseorang bernama Kathrina Irene namun dikenal banyak orang sebagai **Kathrina JKT48.**

Setelah Gito keluar dari kamar, Christian masih duduk di atas tempat tidurnya.

Lampu kamar hanya menyala satu sisi, membuat suasana terasa lebih tenang. Tatapan Christian masih tertuju pada tiket konser yang berada di tangannya. *JKT48 10th Anniversary Concert "HEAVEN" & Gaby Graduation*. Sebuah acara yang beberapa hari lalu bahkan tidak pernah masuk dalam pikirannya.

Christian mengambil ponselnya dan membuka media sosial. Tanpa sengaja, beberapa video tentang JKT48 muncul di berandanya. Entah sadar atau tidak melihat itu Christian melanjutkan *scrolling* ponsel nya.

Video latihan, potongan konser, sorakan para penggemar dan wajah-wajah member yang terlihat bahagia ketika berada di atas panggung. Christian memperhatikan beberapa detik. Bukan karena dia tiba-tiba menjadi penggemar.

Tetapi karena dia mulai memahami kenapa banyak orang begitu menyukai mereka. Bukan hanya karena lagu, bukan hanya karena penampilan, tapi ada hubungan yang terbentuk antara idola dan orang-orang yang mendukung mereka. Christian kemudian menemukan sebuah video yang disana disebutkan nama Kathrina yang sedang tersenyum di atas panggung. Dia berhenti menggulir layar.

"Kathrina..."

Nama itu terdengar asing, dia meletakkan ponsel. Kemudian kembali melihat pakaian yang sudah dipilih. Jaket hitam, kaos sederhana tidak berlebihan.

"Cuma nonton konser."

Dia mengulang kalimat itu sekali lagi. Seolah mencoba meyakinkan dirinya sendiri, namun Christian tidak tahu. Bahwa besok adalah hari yang akan mengubah cara pandangnya tentang dunia yang selama ini tidak pernah dia pahami.



Keesokan Harinya, Suasana di sekitar Jakarta International Stadium sudah ramai. Para penggemar mulai berdatangan dengan berbagai atribut JKT48. Ada yang memakai kaus member favorit mereka. Ada yang membawa lightstick, ada juga yang datang bersama teman-teman sesama fans dan mungkin pacar masing-masing.

Christian berjalan bersama Justin, Ollan, dan Daniel. Berbeda dengan tiga orang lainnya yang terlihat santai, Daniel terlihat paling bersemangat. Matanya terus melihat sekeliling.

"Daniel, lo kenapa kayak anak kecil pertama kali masuk taman hiburan?"

Daniel langsung menoleh. "Karena kalian nggak ngerti."

Justin tertawa. "Iya, iya. Dunia JKT48."

Daniel mengangguk bangga. "Betul."

Christian hanya memperhatikan. Dari cara Daniel berbicara, terlihat jelas bahwa konser ini bukan sekadar hiburan baginya. Ini adalah pengalaman.

Sebelum masuk kedalam stadion Daniel langsung mengarahkan mereka ke sebuah area yang dipenuhi antrean panjang.

Berbagai barang resmi JKT48 terpajang. Mulai dari kaus, poster, lightstick, photocard, hingga berbagai merchandise khusus konser.

Christian melihat banyak penggemar yang begitu antusias. "Semua orang beli sebanyak ini?"

Daniel tersenyum. "Karena setiap event punya kenangan sendiri." Dia menunjuk beberapa barang. "Buat fans, merchandise bukan cuma barang."

Christian melihat sebuah photocard. "Terus apa?"

Daniel menjawab tanpa ragu. "Kenangan."

Jawaban sederhana itu membuat Christian kembali terdiam. Dia mulai melihat dunia ini dari sudut yang berbeda.

"Ayo, jangan cuma berdiri." Daniel menarik mereka bertiga. "Kalian harus punya sesuatu."

Ollan langsung protes. "Lah, gue kan datang cuma karena tiket lo."

Daniel tertawa. "Sekarang kalian sudah masuk dunia JKT48."

Justin langsung menunjuk Daniel. "Baru masuk stadion udah mulai doktrin."

Ollan menyenggol lengan Justin. "Yakan? Bisa jebol dompet gue kalo kayak gini"

Mereka semua langsung tertawa.

Setelah membeli beberapa merchandise, mereka masuk ke area utama. Panggung besar terlihat di depan mereka. Lampu-lampu sudah menyala.

Kursi penonton perlahan mulai terisi. Christian melihat sekeliling. Ribuan orang datang untuk satu tujuan yang sama. Melihat JKT48.

Di sisi lain stadion, para member JKT48 bersiap untuk *Grand Rehearsal*, Ini adalah latihan terakhir sebelum konser dimulai.

Kathrina berdiri bersama Marsha, Indah, Christy, Adel, Zee dan semua member masih mengenakan pakaian latihan yang sama hanya kaos hitam yang memiliki design JKT48”

"*Grand rehearsal* dimulai lima menit lagi."

Semua member mengangguk. Kathrina melihat ke arah panggung.

Hari ini berbeda. Bukan hanya konser biasa. Sepuluh tahun perjalanan. Satu panggung besar, dan ribuan penggemar yang menunggu.

"Deg-degan juga."

Marsha tersenyum. "Padahal udah sering naik panggung."

Kathrina tertawa kecil. "Tetap aja beda."

Zee menepuk bahu Kathrina. "Nikmati saja."

Kathrina mengangguk. Suara sorakan penonton semakin memenuhi stadion.

Walaupun konser resmi belum dimulai, atmosfer di dalam Jakarta International Stadium sudah seperti malam pertunjukan besar. Lampu panggung bergerak, musik terdengar, dan para member JKT48 mulai melakukan *Grand Rehearsal*, sambil sedikit bercanda sesama mereka.

Christian duduk bersama Justin, Ollan, dan Daniel di area tempat duduk mereka.

Awalnya Christian mengira dirinya akan merasa asing. Namun semakin lama dia melihat sekitar. Ada sesuatu yang menarik.

Bukan hanya tentang panggung. Bukan hanya tentang musik. Tetapi tentang bagaimana ribuan orang bisa berkumpul dengan energi yang sama. Semua orang terlihat bahagia.

"Gue baru sadar, fans JKT48 sebanyak ini."

Justin mengangguk sambil melihat sekeliling. "Iya. Padahal ini baru latihan."

Daniel tersenyum. "Karena buat mereka, bisa melihat member saja sudah cukup."

Christian mendengar perkataan itu. Dia kembali melihat panggung. Di sana, para member sedang melakukan pengecekan formasi. Salah satu dari mereka terlihat beberapa kali melambaikan tangan ke arah penonton. Mata Christian berhenti pada seorang gadis... **Kathrina.**

Christian memperhatikan tanpa sadar.

Ada sesuatu dari caranya tersenyum.

Bukan hanya senyum seorang bintang.

Tapi senyum seseorang yang terlihat tulus menghargai orang-orang yang datang mendukungnya.

Kathrina berjalan ke depan panggung bersama member lainnya. Walaupun masih dalam sesi latihan, mereka tetap melakukan interaksi dengan penggemar.

Beberapa fans meneriakkan nama mereka.

* "Kathrina!"*

Kathrina langsung melambaikan tangan. "Halo!"

Sorakan semakin besar.

Marsha yang berada di sampingnya tersenyum. "Lihat, mereka sudah semangat padahal konser belum mulai."

Kathrina tertawa kecil. "Mereka luar biasa."

Indah melihat ke arah penonton. "Makanya kita harus memberikan yang terbaik."

Kathrina mengangguk. Baginya, panggung bukan hanya tempat untuk tampil.

Panggung adalah tempat untuk memberikan kebahagiaan.

Christian masih memperhatikan. Tanpa sadar, dia tersenyum kecil. Daniel yang berdiri di sebelahnya menyadari perubahan itu.

"Kenapa senyum?"

Christian langsung menoleh. "Apaan?"

Daniel menunjuk panggung. "Tadi katanya cuma mau nemenin."

Christian terdiam dia memang mengatakan itu.

Datang hanya karena Daniel membutuhkan teman dan tidak mau rugi jika tiket-nya tidak laku terjual.

Tetapi sekarang...

Christian mulai menikmati suasananya.

Namun bukan Christian namanya jika tidak lebih mendahulukan rasa gengsinya.

"Gue cuma lihat suasananya."

Ollan langsung ikut berbicara. "Itu awalnya."

Christian menatap Ollan.

"Biasanya orang bilang begitu sebelum akhirnya hafal nama member."

Justin tertawa. "Jangan-jangan besok Christian sudah beli lightstick."

"Jangan lebay."

Mereka bertiga tertawa.

Namun Daniel hanya tersenyum.

Seolah dia tahu sesuatu yang belum Christian sadari. *Grand Rehearsal* selesai. Para member meninggalkan panggung.Sorakan terakhir terdengar dari penonton. Christian melihat panggung yang kembali kosong. 

Aneh.

Beberapa jam lalu dia bahkan tidak terlalu tertarik dengan konser ini. Sekarang dia mulai penasaran. Tentang dunia mereka, tentang para penggemar, tentang seseorang bernama Kathrina.

Daniel mengajak mereka berdiri. ”Ayo."

Christian menoleh. "Kemana?"

Daniel menunjukkan area luar. "Makan dulu. Nanti malam konsernya panjang."

Ollan mengangguk. "Setuju. Gue belum siap teriak selama tiga jam." Ollan menepuk-nepuk perutnya. "Gue nggak mau perut gue meronta-ronta"

Justin tertawa. "Padahal tadi yang paling semangat."

Mereka berjalan keluar dari area kursi. Namun sebelum pergi, Christian sempat melihat kembali ke arah panggung.

*Kosong*

Tidak ada siapa-siapa. Tapi entah kenapa, bayangan senyum Kathrina masih teringat.

Christian sedikit menunduk sambil memasukkan kedua tangannya kedalam saku celana lalu dia tersenyum kecil. Kemudian sebuah pesan masuk.
Dari Gito.
Gito: *"Gimana? Masih mau bilang cuma nonton?"*
Christian melihat pesan itu, dia tertawa kecil. Lalu membalas.

Christian: *"Cuma lihat-lihat aja."*
Beberapa detik kemudian, Gito membalas.
Gito: *"Ingat pesan kakak."*
Christian membaca pesan itu.
Gito: *"Jangan lupa batas antara fans dan idola."*

Christian kembali memasukkan Hp-nya kedalam saku celana, dia masih mengingat perkataan Gito.

-"Kalau sudah tercebur dalam dunia JKT48, sulit mencari jalan keluar."

Christian menganggapnya berlebihan. Karena baginya dia bukan fans.

Dia hanya seseorang yang kebetulan datang ke konser dan hanya seseorang yang ingin mencoba pengalaman baru.

Tidak lebih. Namun Christian tidak tahu bahwa hari itu bukanlah akhir melainkan awal dari segalanya. Awal dari sebuah cerita yang mempertemukan dua dunia berbeda.

Dunia seorang laki-laki biasa dan dunia seorang gadis yang hidup di bawah sorotan ribuan orang dan kilauan cahaya.

Karena terkadang...
**Seseorang tidak perlu mencari cinta.**
**Cinta bisa datang dengan sendirinya. Bahkan ketika seseorang hanya ingin melihat sebuah pertunjukan.**

`
  },

  {
    title: "Cookie Yang Membawamu Mendekat",
    text: `
Lampu stadion perlahan padam. Suara ribuan orang yang sejak tadi memenuhi ruangan berubah menjadi satu gelombang besar. Semua orang tahu konser akan dimulai.

Christian duduk di antara Justin, Ollan, dan Daniel. Di tangannya terdapat lightstick yang tadi dibeli Daniel di booth merchandise.

Awalnya Christian merasa sedikit canggung. Duduk di tengah ribuan penggemar yang sudah mengetahui setiap lagu, setiap member, bahkan setiap detail kecil tentang JKT48.

Sementara Christian. Bahkan dia masih mencoba menghafal nama mereka.

"Christian, lo yakin nggak mau pulang sekarang?"

Christian menoleh. "Kenapa?"

Ollan menunjuk sekeliling. "Karena kayaknya semua orang di sini lebih siap daripada kita."

Christian melihat sekitar dan emang benar. Banyak penggemar sudah membawa lightstick, banner, dan atribut member favorit mereka. Namun Daniel hanya tersenyum. “Nanti juga terbiasa."

Christian mengangkat alis. "Terbiasa?"

Daniel mengangguk. "Tunggu saja."

Tiba-tiba suara musik intro mulai terdengar. Seluruh stadion langsung bersorak.

Lampu panggung menyala. Satu per satu member JKT48 muncul, dan mengambil blocking masing-masing.

Dan dalam hitungan detik **Jakarta International Stadium** berubah menjadi lautan cahaya. Christian terdiam. Bukan karena lagunya. Bukan karena dia mengenal mereka. Tetapi karena energi yang diberikan dari atas panggung terasa berbeda. Ribuan orang tersenyum hanya karena melihat mereka.

Diatas panggung para member mulai menampilkan lagu pembuka dengan penuh semangat.

Kathrina berdiri di antara para member lainnya.

Gerakannya penuh percaya diri. Senyumnya terlihat jelas. Berbeda dengan saat latihan tadi. Kini dia benar-benar menjadi seorang idola. Seseorang yang mampu membuat satu stadion memperhatikannya Christian tanpa sadar terus melihat ke arah panggung.

*"Jadi ini yang Daniel maksud..."*

Bukan sekadar konser.

Ini adalah hubungan antara seseorang yang tampil dan seseorang yang mendukung.

Beberapa lagu berlalu sampai akhirnya, lampu panggung berubah dan musik berhenti. Kini saatnya sesi MC pertama, empat member berjalan ke depan panggung.

yaitu: Eli, Muthe, Indah, dan Kathrina. Sorakan kembali terdengar.

"Halo semuanya!"

"Halo!"

"Apa kabar semuanya?" 

Sorakan semakin ramai.

Christian memperhatikan bagaimana para member berbicara santai di atas panggung. Tidak seperti saat mereka tampil.

Lebih seperti seseorang yang sedang berbicara dengan teman. Para member terus bercerita mengenai perjuangan dan pengalaman selama di JKT48. Eli kemudian melihat ke arah Kathrina.

"Kali ini aku mau tanya sesuatu ke Kathrina."

Kathrina sedikit terkejut. "Aku?"

Muthe tertawa. "Iya, kamu."

Penonton mulai bersorak. Christian ikut melihat ke arah panggung.

"Kathrina, sekarang kamu bisa dibilang salah satu member termuda di era sekarang, era 33 JKT48. Bagaimana perasaan kamu?"

Kathrina tersenyum. Dia melihat ke arah penonton. Kemudian menarik napas kecil. "Jujur..."

Dia berhenti sebentar. "Aku merasa senang, tapi juga merasa punya tanggung jawab besar."

Penonton mendengarkan.

"Karena berada di posisi sekarang, aku belajar banyak dari kakak-kakak yang sudah lebih dulu ada."

Indah tersenyum. "Tapi kamu juga sudah berkembang jauh."

Kathrina tertawa kecil. "Masih perlu banyak belajar lagi."

Muthe langsung menggoda. "Padahal sekarang banyak yang sudah jadi oshinya Kathrin."

Sorakan penonton langsung terdengar. Christian melihat ekspresi Kathrina yang sedikit malu. Dia tersenyum kecil.

Ada sesuatu yang menarik. Di atas panggung dia adalah idola.

Namun saat malu seperti itu dia terlihat seperti gadis biasa. Daniel memperhatikan Christian. "Gimana?"

Christian menoleh. "Apanya?"

Daniel tersenyum. "Konsernya."

Christian melihat panggung. "Lumayan."

Ollan langsung tertawa. "Jawaban orang yang mulai tertarik tapi gengsi."

Christian hanya menggeleng. Namun dia tidak membantah. Karena memang ada rasa penasaran yang mulai muncul.

Setelah sesi MC selesai kembali lagi beberapa Lagu kembali bergema.

Konser terus berjalan. Energi penonton semakin meningkat.

Hingga akhirnya.

Musik yang sangat familiar bagi para penggemar mulai terdengar. Seketika stadion berubah, sorakan kembali terdengar dan sekarang menjadi lebih besar.

Daniel langsung tersenyum. "Ini dia."

Christian melihat Daniel. "Apa?"

Daniel hanya menunjuk panggung. "Tunggu dan lihat sendiri nanti"

**Fortune Cookie in Love**

Nada lagu mulai dimainkan. Para member mulai bergerak.

Para penonton memulai chant sambil menggerakkan lighstick, Christian melihat perubahan suasana. Semua orang bernyanyi. Semua orang tersenyum.

Melihat Daniel, Ollan dan Justin yang ikut menggerak-gerakkan lightstick mereka, dengan kaku Christian menggerakkan lightstick miliknya berusaha menyamakan gerakan dengan yang lainnya

Namun yang lebih membuat Christian terkejut...

Beberapa member mulai bergerak turun dari panggung. Mereka berjalan mendekati area penonton membawa sesuatu di tangan mereka.

**Cookie kecil dan Berisi pesan.**

Beberapa penonton mulai berteriak. Member-member menyapa penggemar sambil tetap bernyanyi. Christian hanya melihat.

Sampai akhirnya...
Seorang member berjalan semakin dekat ke arah tempat Christian duduk. Langkahnya semakin mendekat. Dan Christian mulai menyadari siapa orang itu, Kathrina.

Jantung Christian tiba-tiba terasa berdetak lebih cepat. Bukan karena ribuan orang. Bukan karena lagu. Tetapi karena seseorang yang beberapa menit lalu hanya dia lihat dari kejauhan. Sekarang berada tepat di depannya.

Kathrina tersenyum sambil tetap bernyanyi. Tangannya mengulurkan sebuah Cookie. Christian refleks mengulurkan tangannya.

Perlahan tapi pasti tangan Christian dan tangan Kathrina hampir bertemu. Namun Christian tidak melihat Cookie itu. Tidak melihat orang-orang di sekitar. Tatapannya hanya tertuju pada mata Kathrina dan untuk sesaat...

Dunia terasa berhenti.

Christian terpaku menatap gadis yang ada didepannya sementara Kathrina masih tersenyum. Senyuman seorang idola kepada penggemarnya. Atau mungkin senyuman seseorang kepada seseorang yang baru pertama kali dia temui.

Tangan Christian akhirnya menyentuh Cookie itu namun matanya masih tidak bisa berpaling dari sosok gadis yang masih berada didepannya.

Tangan Christian masih menggenggam cookie kecil itu.

Namun pikirannya masih tertinggal beberapa detik yang lalu. Saat mata mereka bertemu. Saat Kathrina berdiri tepat di depannya. Saat senyuman itu muncul. Semuanya terjadi begitu cepat. Hanya beberapa detik.

Tapi entah kenapa...

Bagi Christian, momen itu terasa jauh lebih lama Christian perlahan menatap cookie yang sudah dipegangnya itu,

Kathrina perlahan menarik kembali tangannya setelah memberikan cookie tersebut membuat Christian mengangkat pandangannya.

Kathrina masih tersenyum. Kemudian dia kembali bergerak mengikuti irama lagu. Langkah kecilnya berubah menjadi lari ringan menuju panggung. Rambutnya bergerak mengikuti gerakan tubuhnya. Lampu stadion menyorotnya.

Dan dalam hitungan detik...
Kathrina kembali menjadi bagian dari formasi JKT48. Namun Christian masih diam. Tidak bergerak. Tidak berbicara. Matanya masih mengikuti arah Kathrina yang semakin menjauh.

"Christian?"

Tidak ada jawaban Justin menoleh ke arah Ollan dan Daniel lalu menunjuk Christian dengan dagu nya. "Dia kenapa?"

Ollan melihat Christian yang masih memegang cookie. Kemudian tersenyum kecil. "Kayaknya sistemnya sedang loading."

Daniel langsung tertawa dan menepuk pelan pundak Christian. "Christian."

Christian baru tersadar. Dia menoleh. "Hah?"

Justin menunjuk tangannya. "Cookie lo."

Christian melihat tangannya. Baru sadar bahwa sejak tadi dia menggenggam benda kecil itu. "Oh..."

Dia memasukkan cookie tersebut ke dalam kantong jaket.

Tetapi pikirannya masih kembali ke kejadian tadi. Tatapan dan senyuman itu.

Padahal Christian tahu Kathrina melakukan hal yang sama kepada banyak orang.

Itu bagian dari pekerjaannya sebagai seorang idola. Memberikan kebahagiaan kepada para penggemar. Namun tetap saja ada sesuatu yang terasa berbeda.

Atau mungkin. Christian yang mulai melihatnya berbeda. Christian sedikit menunduk berusaha menyembunyikan sudut bibirnya yang sedikit terangkat "Bro."

Christian langsung mengubah ekspresinya lalu menoleh. "Apa?"

Ollan tersenyum jahil. "Jangan bilang..."

Christian langsung tahu arah pembicaraan itu. "Jangan mulai."

Justin tertawa. "Ollan bahkan belum ngomong apa-apa."

"Tapi muka lo semua sudah menjawab." Christian menggeleng. "Dia cuma kasih cookie."

Daniel yang mendengar hanya tersenyum. "Iya. Dia cuma kasih cookie." Daniel berhenti sebentar. "Tapi kadang hal kecil bisa punya arti besar buat seseorang."

Christian diam. Kalimat itu terdengar sederhana. Namun entah kenapa terasa mengena. 

Sementara itu, Kathrina kembali bersama member lainnya. Lagu Fortune Cookie masih berlangsung. Dia bernyanyi sambil tersenyum.

Namun sesekali pikirannya kembali ke arah penonton. Ke seseorang yang tadi menerima cookie darinya.

Seorang laki-laki yang terlihat berbeda. Bukan karena berteriak paling keras. Bukan karena membawa banner besar. Bukan karena memakai atribut member tertentu.

Tetapi karena dia terlihat benar-benar terkejut ketika Kathrina mendekat. Seolah tidak menyangka akan mendapatkan cookie darinya. Disela-sela pergantian blocking Kathrina mendengar suara pelan seseorang.

"Kathrina."

Kathrina menoleh sambil tetap bernyanyi dan ternyata orang tersebut adalah Marsha.

"Kenapa senyum terus?"

Kathrina langsung menggeleng. "Nggak kenapa-kenapa."

Marsha tersenyum. "Yakin?"

Kathrina hanya mengangguk kecil.  Dia kembali fokus ke panggung. Karena malam ini bukan tentang satu orang. Malam ini adalah tentang JKT48. Tentang sepuluh tahun perjalanan JKT48.

Lagu Fortune Cookie akhirnya selesai. Sorakan besar memenuhi stadion. Para member kembali ke posisi masing-masing.

Christian masih melihat panggung sekarang dia mulai mengerti kenapa banyak orang menyukai JKT48.

Bukan hanya karena mereka cantik. Bukan hanya karena mereka berbakat. Tetapi karena ada momen kecil yang membuat seseorang merasa dihargai. Seperti cookie yang sekarang berada di tangannya.

"Christian."

Christian menoleh. "Apa?"

Daniel menunjuk cookie. "Nanti jangan lupa dibuka."

Christian melihat cookie yang ada ditangnnya itu. "Memangnya isinya apa?"

Daniel tersenyum. "Pesan."

"Dari siapa?"

Daniel mengangkat bahu. "Bisa dari siapa saja."

Christian melihat cookie itu. Tanpa alasan jelas, dia merasa ingin menyimpannya lebih lama. Konser kembali dilanjutkan. Lagu-lagu berikutnya mulai dimainkan.

Namun bagi Christian, ada satu bagian malam itu yang terus terulang dalam pikirannya.

Bukan lagu. Bukan efek panggung. Bukan sorakan penonton. Melainkan sebuah senyuman. Senyuman seorang gadis yang hanya memberikan cookie kecil. Tapi berhasil membuat Christian lupa bahwa dia sedang berada di tengah ribuan orang.

Beberapa lagu berlalu. Hingga akhirnya konser memasuki bagian berikutnya. Lampu panggung kembali berubah. Para member bersiap untuk sesi MC selanjutnya.

Christian kembali memperhatikan dan dia tidak tahu. Bahwa malam ini akan semakin membuatnya masuk lebih jauh ke dunia yang kemarin bahkan tidak dia kenal.

Empat member kembali maju ke depan panggung dan yang lainnya ke backstage, mempersiapkan diri untuk pertunjukkan berikutnya dan istirahat sejenak. Kali ini giliran: Chika, Shani, Gracia, dan Sisca. Sorakan penonton kembali terdengar.

"Bagaimana konsernya hari ini?"

Penonton menjawab dengan teriakan.

"Seruuu!"

"Tadi ada yang dapat cookie?"

Seketika banyak tangan terangkat. Christian melihat ke arah sekeliling. Banyak orang menunjukkan cookie mereka dengan bangga.

Sisca tersenyum. "Wah banyak banget yang dapat."

Shani melihat ke arah penonton. "Tapi kita penasaran." Dia menunjuk beberapa area. "Apa perasaan kalian dapat cookie langsung dari member?"

Sorakan semakin ramai. Christian hanya diam karena dia tahu. salah satu cookie itu sekarang ada di tangannya. Dan tanpa Christian sadari dari sebuah tiket konser yang awalnya hanya ingin dia habiskan bersama teman.

Kini dia membawa pulang sebuah benda kecil yang diberikan oleh seseorang yang baru saja membuat pikirannya tidak tenang. Sebuah cookie. Sebuah senyuman. Dan sebuah perasaan yang belum bisa dia mengerti.

Suasana stadion masih sangat ramai. Energi para penonton belum turun. Justru semakin banyak yang mengangkat tangan untuk menunjukkan cookie mereka. Ada yang langsung membuka, ada yang menyimpan dengan hati-hati. Bahkan ada beberapa penggemar yang mengabadikannya terlebih dahulu menggunakan kamera Hp mereka. Christian masih memegang cookie pemberian Kathrin. Benda kecil itu terlihat sederhana. Hanya sebuah cookie dengan tulisan kecil.

Namun bagi Christian...

Ada sesuatu yang membuatnya ingin menyimpannya. Di atas panggung, empat member yang membawakan sesi MC sebelumnya masih berdiri.

"Kita mau tahu dong, siapa saja yang dapat."

Shani melihat ke arah beberapa area penonton.

"Oke, kalo gitu kita akan tanya beberapa orang ya, dibantu oleh adik-adik kita Ella dan Indira"

Terlihat dari sudut panggung ada dua member yang tengah berjalan menuju kursi para penonton. Mereka adalah Ella dan Indira member trainee yang akan bertanya pada beberapa penonton.

Sorakan semakin ramai Christian yang melihat itu langsung merasa tidak nyaman. Bukan karena takut ditanya-tanya banyak hal.

Tetapi karena dia tahu. Kalau sampai ditanya sesuatu tentang JKT48, dia tidak punya banyak jawaban. Ella dan Indira mulai berjalan mendekati area penonton.

Beberapa orang ditanya ada yang menceritakan rasa senangnya. Ada yang mengatakan bahwa cookie dari member favoritnya adalah hadiah terbaik malam itu.

Sampai akhirnya. Langkah Ella dan Indira berhenti tidak jauh dari tempat Christian berdiri. Daniel langsung melihat Christian. Lalu tersenyum. Christian langsung curiga.

"Ngapain lo ngelihatin gue? Jangan macem-macem yah. Tampol nih"

Daniel menahan tawa. "Kenapa? gue nggak ngomong apa-apa"

"Karena gue tahu muka lo."

Ollan tertawa kecil. "Nah, akhirnya kena juga."

Ella menunjuk ke arah Christian. "Halo kak, boleh ngobrol sebentar?"

Semua teman Christian langsung melihat ke arahnya. Christian menunjuk dirinya sendiri. "Saya?"

Indira tersenyum. "Iya, kak."

Christian menarik napas dia membenarkan posisi duduknya sedikit.

Berusaha terlihat santai. Padahal sebenarnya dia mulai gugup.

"Halo kak, namanya siapa?"

"Christian."

"Kak Christian datang sama siapa?"

Christian menunjuk ke samping. "Sama teman-teman."

Kamera panggung menyorot mereka sorakan penonton terdengar.

"Kak Christian dapat cookie dari siapa?"

Pertanyaan itu membuat Christian berhenti sebentar. Dia tahu jawabannya. Tentu saja Kathrina. Namun entah kenapa mengucapkan nama itu terasa berbeda.

"Dari..." Dia melihat cookie di tangannya. "Kathrina."

Penonton langsung bersorak Daniel yang duduk disamping langsung menyenggol lengan Christian pelan sambil tersenyum lebar.

Sedangkan Christian sendiri mengerung pada Daniel. "Diem lo"

Ella tersenyum. "Wah, berarti beruntung dong dapat dari kak Kathrina."

Christian mencoba tetap tenang. "Iya, mungkin kebetulan."

Ollan langsung menutup mulut menahan tawa. Justin menepuk bahunya. Christian berusaha terlihat biasa saja padahal dalam pikirannya. Momen tadi masih terulang.

Saat Kathrina berdiri di depannya dan saat mata mereka bertemu. Kemudian Indira memberikan pertanyaan yang membuat Christian langsung kehilangan kata-kata.

"Kalau boleh tahu..." Dia tersenyum jahil. "Kak Christian *oshinya* siapa?"

Suasana langsung berubah. Christian membeku, Christian berkedip sekali lalu menoleh Indira. "Oshi?"

Ella mengangguk. "Iya, member favorit."

Christian menoleh sebentar ke arah Justin dan Ollan. Mereka berdua sudah menahan tawa. Daniel bahkan terlihat menikmati situasi itu.

"Saya... belum punya."

Penonton tertawa kecil.  Ella menaikkan alis. "Masa sih... Belum punya atau belum mau bilang?"

Sorakan semakin ramai. Christian mulai salah tingkah. Namun dia berusaha tetap tenang. "Belum punya."

Indira melihat cookie di tangannya, lalu melihat Christian. "Tapi dapat cookie dari Kak Kathrina?"

Christian diam beberapa detik, lalu menjawab dengan gaya santai. "Itu... cuma keberuntungan."

Ollan langsung tertawa dari samping. "Buset stecu banget temen kita!"

Christian mendengar itu mendelik kearah Ollan lalu hanya bisa tersenyum pada Ella dan Indira.

Ella dan Indira akhirnya berterima kasih. "Terima kasih ya Kak."

"Semoga makin menikmati konsernya."

Christian mengangguk. "Terima kasih."

Saat mereka kembali ke tempatnya. Justin langsung menyenggol Christian. "Belum punya oshi?"

Christian menatap Justin. "Memang belum. Arti *oshi* aja baru tau sekarang"

Daniel tersenyum. "Tapi nama yang keluar pertama Kathrin."

Christian langsung melihat Daniel. "Karena dia yang kasih cookie."

Daniel hanya tertawa.

Waktu terus berjalan. Lagu demi lagu berlalu. Hingga akhirnya konser memasuki bagian paling emosional. Lampu stadion berubah lebih lembut para member JKT48 berdiri di atas panggung.

Namun kali ini ada seseorang yang berada di tengah mereka. **Gaby.**

Gaby berjalan perlahan ke tengah panggung menggunakan gaun yang indah. Bukan pakaian panggung biasa. Melainkan gaun yang menandakan sebuah perpisahan.

Sorakan berubah menjadi haru. Christian yang tidak terlalu memahami dunia JKT48 hanya memperhatikan. Ada suasana berbeda. Bukan lagi seperti konser biasa. Banyak penggemar terlihat menangis.

"Kenapa suasananya berubah?"

Daniel yang berdiri di sampingnya terdiam sebentar. Kemudian menjawab. "Karena ini momen terakhir Gaby sebagai member."

Christian menoleh. "Maksudnya?"

Daniel melihat ke arah panggung. "Dia *graduate*."

Christian masih belum mengerti. "*Graduate?*"

Daniel mengangguk. "Dia melepas statusnya sebagai member JKT48."

Christian kembali melihat panggung. Gaby berdiri di antara para member lainnya.

Mengucapkan terima kasih kepada semua orang yang sudah mendukungnya selama bertahun-tahun.

"Terima kasih sudah menemani perjalanan saya..." Suara Gaby terdengar penuh emosi dan penonton ikut menangis.

Christian melihat sekeliling. Ribuan orang yang tadi bernyanyi dan tertawa kini berdiri memberikan penghormatan. "Berarti setelah ini dia bukan member lagi?"

Daniel mengangguk. "Iya."

Kemudian Daniel menjelaskan. "Saat seorang member graduate, dia sudah tidak lagi terikat sebagai member JKT48. Termasuk aturan-aturan yang selama ini harus dia jalani."

Christian teringat perkataan Gito tentang *golden rules*.

"*Golden rules* itu sudah tidak berlaku untuk dia sebagai member."

Christian kembali melihat Gaby. Sekarang dia mengerti.

Ini bukan sekadar seseorang meninggalkan sebuah grup. Ini adalah seseorang menutup satu bab dalam hidupnya untuk memulai bab-bab berikutnya.

Setelah konser selesai. Stadion perlahan mulai kosong. Christian berjalan bersama Justin, Ollan, dan Daniel.

Namun sebelum pulang tangannya masih merasakan keberadaan cookie kecil itu. Christian perlahan menoleh kearah stadion sudut bibirnya terangkat, hanya untuk sekilas.



Sesampainya di rumah, Christian duduk di tempat tidur. Cookie itu masih berada di meja. Dia melihatnya beberapa saat. Kemudian teringat pesan Daniel.

-"Nanti jangan lupa dibuka."

Christian akhirnya mengambil cookie tersebut. Perlahan dia membuka bungkusnya. Sebuah kertas kecil berada di dalamnya. Christian membukanya. Matanya membaca tulisan itu dan seketika dia terdiam. Karena kata-kata di dalamnya bukan sekadar kalimat biasa.

**Tertulis:**
*"Jangan lupa tersenyum. Karena mungkin, senyummu juga bisa membuat seseorang bahagia."*

Christian membaca ulang. Lalu melihat bagian bawahnya ada tanda kecil.
**- Kathrin**

Untuk pertama kalinya malam itu Christian tersenyum sendiri. Bukan sebagai fans bukan sebagai seseorang yang mengidolakan.

Tapi sebagai seseorang yang baru saja menerima sesuatu yang terasa sangat personal. Padahal dia tahu itu hanyalah sebuah cookie. Namun entah kenapa. Pesan sederhana itu terasa berbeda.

Christian kemudian melihat gelang kertas konser yang masih melingkar ditangannya.

Christian melepas gelang kertas itu. Lalu kembali menatapnya.

Beberapa jam lalu, gelang kertas itu hanyalah tanda bahwa dia seseorang yang menonton konser dengan alasan ikut teman.

Sekarang...

Alasan itu menjadi awal dari sesuatu yang baru.

Dan Christian belum sadar. Bahwa pertemuan singkat dengan Kathrina malam itu akan menjadi awal dari cerita yang jauh lebih rumit. Karena semakin Christian mengenal dunia JKT48.

***Semakin dekat dia dengan seseorang yang seharusnya tidak dia cintai.***
`
  },
{
title: "Di Balik Nama Kathrina JKT48",
    text: `
Jam di dinding sudah menunjukkan pukul 00:15. Rumah mulai benar-benar sunyi. Lampu kamar Christian hanya menyala kecil di samping tempat tidur. Jaket yang tadi dipakai ke konser masih tergantung di kursi. Hari yang panjang akhirnya selesai.

Namun anehnya.
Christian merasa belum ingin tidur. Dia masih memikirkan banyak hal. Tentang konser, tentang ribuan orang yang menyanyikan lagu yang sama. Tentang bagaimana para member JKT48 bisa membuat satu stadion terasa begitu hidup.

Dan terutama...

Tentang satu momen kecil. Sebuah cookie, sebuah senyuman dan tatapan singkat dari seseorang bernama Kathrina.

Christian mengambil Hp-nya yang berada di samping bantal. Awalnya dia hanya berniat melihat-lihat sebentar sebelum tidur. Membuka media sosial. Melihat apa yang sedang ramai setelah konser tadi.

Aplikasi pertama yang dibuka adalah **X.**

Timeline langsung dipenuhi oleh berbagai unggahan tentang konser. Foto panggung, video penampilan. Ucapan terima kasih untuk Gaby. Dan tentu saja banyak penggemar yang membicarakan member favorit mereka.

Christian membaca beberapa postingan. Ada banyak nama yang sebelumnya tidak dia kenal. Nama-nama yang bagi orang lain memiliki arti besar.

*"Jadi beginilah dunia mereka..."*

Kemudian tanpa sadar...

Jarinya membuka kolom pencarian. Christian berhenti dia sendiri tidak tahu kenapa melakukan itu. Namun satu nama muncul di pikirannya.

**Kathrina.**

Jarinya kembali mengetik. *Kathrina JKT48* Beberapa akun langsung muncul muncul. Ada akun Official milik JKT48, Akun penggemar dan akun pribadi milik Kathrina.

Christian menekan profil tersebut. Foto profil seorang gadis tersenyum muncul di layar. Beberapa unggahan tentang kegiatan sebagai member JKT48. Foto panggung, foto bersama member lain, momen latihan dan beberapa tulisan sederhana, hanya sapaan, sekedar ngasih kabar dan beberapa cuitan yang terkesan konyol dengan member lainnya.

Christian menggulir perlahan tidak terlalu lama dan tidak terlalu cepat. Seperti seseorang yang sedang mengenal sesuatu yang baru. Kemudian Christian membuka Instagram.
Hal yang sama terjadi. Dia mencari nama yang sama. **Kathrina JKT48** Profilnya muncul. Christian melihat jumlah pengikutnya. Angka yang besar.

Sangat berbeda dengan akun pribadinya. Dia hanya orang biasa.

Sedangkan Kathrina...

Adalah seseorang yang hidupnya selalu dilihat banyak orang. Christian berhenti pada tombol di layar *Follow* Jempolnya berada tepat di atas tombol tersebut. Namun dia tidak langsung menekannya. Ada keraguan bukan karena dia tidak ingin mengikuti tapi karena dia teringat perkataan Gito.

-"Jangan lupa batas antara fans dan idola."

Christian menatap layar, menggeleng kecil sambil terkekeh pelan

"Konyol, lo cuma *follow* akun dia doang Tian, kagak lebih."

Dia mencoba meyakinkan dirinya.
Namun tetap saja. Ada rasa aneh. Karena beberapa jam lalu, Kathrina hanyalah nama yang disebut Gito. Sekarang namanya sudah tersimpan di pikirannya.

Pintu kamar tiba-tiba diketuk. Christian langsung mengunci layar ponsel-nya dan menoleh ke arah pintu, dan terlihat Gito disana. "Belum tidur?"

Christian menoleh. Kakaknya yang berdiri di pintu kamarnya. "Belum."

Gito masuk sedikit, kemudian melihat wajah dan gelagat Christian yang terlihat seperti menyembunyikan sesuatu. "Ngapain?"

Christian langsung menjawab sambil meletakkan ponsel nya yang layarnya sudah dimatikan dalam posisi terbalik diatas kasur. "Main HP."

Gito menyipitkan mata. "Main HP atau mulai masuk dunia JKT48?"

Christian terdiam. “Nggak usah kepo, dan nggak usah lebay kak."

Gito tertawa kecil. "Kakak dulu juga bilang begitu."

Christian melihat kakaknya. "Terus?"

Gito bersandar di pintu. "Terus tahu-tahu hafal jadwal teater, tahu member, tahu lagu, tahu event."

Christian tersenyum kecil. "Itukan Kakak, aku nggak akan sampai segitunya."

Gito hanya mengangkat bahu. "Yaudah, lihat aja nanti."

Sebelum benar-benar pergi, langkah Gito kembali berhenti. "Tapi satu hal jangan terlalu cepat merasa dekat."

Christian menoleh Gito dan dia hanya diam.

"Kadang interaksi kecil dari seorang idola bisa berarti besar bagi fans."

Gito tersenyum. "Tapi jangan lupa, mereka juga sedang bekerja."

Kemudian Gito keluar. Christian kembali melihat layar Hpnya.

Profil Kathrina masih terbuka. Tombol Follow masih ada jempolnya kembali mendekat.

Kali ini Christian menarik napas. Lalu menekan tombol tersebut.

***Following.***

Entah kenapa...

Hal sederhana itu membuat Christian tersenyum kecil. Bukan karena sekarang dia menjadi penggemar. Bukan karena dia merasa dekat.

Hanya karena dia ingin tahu lebih banyak tentang seseorang yang berhasil membuat malamnya terasa berbeda. Christian kemudian meletakkan ponselnya.

Dia berbaring dan menarik selimut, namun sebelum benar-benar tidur pikiran muncul di kepalanya.

*"Kathrina... sebenarnya kamu seperti apa kalau tidak sedang di atas panggung?"*



Keesokan Harinya, Suara notifikasi ponsel membangunkan Christian. Dengan mata masih setengah terbuka, dia mengambil Hp-nya.

Satu notifikasi muncul. Sebuah akun yang baru saja dia ikuti memberikan tanda **Kathrina menyukai salah satu unggahan anda**.

Christian langsung terbangun. Dia melihat layar beberapa detik. Kemudian duduk. "Hah?"

Untuk pertama kalinya Christian merasakan sesuatu yang sederhana. Sebuah interaksi kecil. Dari seseorang yang kemarin hanya dia lihat dari kejauhan. Namun bagi Christian itu cukup untuk membuat pagi harinya terasa berbeda dan tanpa dia sadari

Langkah kecil menekan tombol Follow tadi malam adalah langkah pertama Christian masuk lebih jauh ke dunia yang selama ini hanya dia dengar dari cerita orang lain. Dunia bernama JKT48.



Beberapa hari telah berlalu sejak konser JKT48. Namun anehnya Christian masih sering membuka media sosialnya.

Bukan karena dia tiba-tiba menjadi fans berat. Setidaknya itu yang selalu dia katakan kepada dirinya sendiri.

Tetapi entah kenapa, setiap kali notifikasi muncul, tangannya selalu refleks mengambil ponsel.

Kadang hanya melihat unggahan terbaru. Kadang melihat story. Kadang hanya membaca komentar penggemar dan beberapa kali Christian tersenyum sendiri.

"Lo kenapa?"

Christian langsung mengangkat kepala. "Kenapa apanya?"

Ollan menunjuk ponsel Christian. "Dari tadi senyum lihat HP. Awas lo jadi kayak Plankton yang ada di Spongebob pacaran sama Elektronik"

Christian langsung mematikan layar. "Nggak, lagian gue bukan Plankton. Nggak ada yang bisa bikin gue deg-degan kecuali kopi"

Justin tertawa. "Lambung lo kena tuh, btw... Jawaban lo klasik dan mencurigakan Christian."

Christian meletakkan ponselnya diatas meja. "Gue cuma lagi lihat sesuatu. Kalian tuh kenapa kepo banget sih?"

Ollan menyeringai. "Sesuatu atau seseorang?"

Christian langsung melihat Ollan. "Jangan mulai Febriollan."

Daniel yang duduk di sebelahnya hanya tertawa kecil dia tahu. Perubahan kecil Christian mulai terlihat.

Sedangkan disisi lain, Kathrina duduk bersama Marsha, Indah, Christy, Adel, dan Zee.

Hari ini jadwal mereka tidak terlalu padat. Tidak ada panggung besar, Tidak ada sorotan lampu, hanya waktu latihan dan istirahat biasa.

Kathrina membuka Hp nya. Melihat beberapa komentar dan pesan dari penggemar.

"Masih baca komentar?"

Kathrina tersenyum. "Iya, cuma scroll-scroll aja"

"Kamu nggak capek?"

Kathrina menggeleng sambil mematikan layar hp nya. Kemudian menatap teman-temannya. "Kadang capek. Tapi mereka juga bagian dari perjalanan kita. Lagian... apa susahnya scroll doang."

Indah tersenyum. "Tapi jangan terlalu dipikirkan semuanya. Terutama sesuatu yang nggak penting"

Kathrina mengangguk, karena dia tahu menjadi seorang idola berarti hidup di antara dua hal. Memberikan kebahagiaan. Namun juga harus siap menerima berbagai pendapat.

"Ngomong-ngomong..." Zee melihat Kathrina. "Ada fans yang menarik perhatian kamu akhir-akhir ini?"

Kathrina langsung menoleh kearah Zee. "Hah, maksudnya?"

Marsha langsung tertawa. “Jangan pura-pura nggak tahu."

Kathrina tersenyum kecil menggaruk pipinya yang tidak gatal. Dia memang teringat satu orang.

Seseorang yang menerima cookie darinya saat konser. Bukan fans yang berteriak paling keras, bukan yang membawa banner besar.

Tapi seseorang yang terlihat sangat terkejut ketika dia datang. "Ada seseorang yang kemarin kelihatan lucu."

Christy langsung mendekat. "Lho?"

Kathrina tertawa. "Bukan begitu." Dia mencoba menjelaskan. "Dia seperti orang yang baru mengenal dunia ini."

Zee tersenyum. "Berarti bukan fans lama?"

Kathrina menggeleng. "Kayaknya bukan, soalnya wajahnya cengo banget kayak kaget, bercampur heran jadi satu"



Dikedai kopi favorit mereka, Christian masih berkumpul bersama Daniel, Justin dan Ollan.

Christian melihat Daniel membuka ponselnya. Di layar Daniel terlihat berbagai akun JKT48. Christian mencoba melihat sekilas. Daniel menyadari.

"Mau tanya sesuatu, sampe lehernya jadi panjang kayak gitu?"

Christian langsung mengalihkan pandangan. "Nggak."

Daniel tersenyum, dan menggeleng kecil. Berbeda dengan Justin dan Ollan yang lebih suka bercanda, Daniel adalah orang yang paling mengerti dunia JKT48 karena itu, Christian mulai mencari jawaban. "Christian."

"Apa?"

"Kalau mau tahu, tanya aja."

Christian diam sebenarnya memang punya pertanyaan. Tapi dia gengsi, hingga suara Justin dan Ollan terdengar mereka berdiri hampir bersamaan.

"Gue sama Ollan mau beli minum dulu."

Christian langsung melihat mereka. “Lama?"

Ollan tersenyum. Dia tahu. Christian ingin berbicara dengan Daniel. "Memangnya Kenapa manusia stecu? Kangen?"

Christian langsung mengerutkan dahi. Dan melempar tisu bekas pada Ollan. "Apaan sih? Najis tau nggak.”

Ollan hanya tertawa. Dia menarik Justin untuk segera pergi menjauh. "Ayo."

Namun sebelum pergi Ollan memberi kode kecil kepada Justin. Mereka saling melihat. Lalu tersenyum. Beberapa meter dari meja. "Lo sadar nggak?"

"Sadar."

"Dia mau nanya sesuatu."

"Makanya jangan ganggu."

Mereka berjalan menjauh namun ternyata. Mereka tidak benar-benar pergi. Mereka berhenti di tempat yang masih bisa mendengar percakapan bersembunyi dibalik sebuah tiang

"Niel..."

Daniel menoleh. "Ya?"

Christian melihat sekitar. Memastikan Justin dan Ollan benar-benar tidak ada. "Member JKT48 itu boleh nggak sih..." Dia berhenti. Daniel menunggu. "Misalnya like postingan orang?"

Daniel tersenyum. "Boleh."

Christian melanjutkan. "Komentar?"

"Bisa saja."

"Kalau... Repost?"

Daniel mengangguk. "Selama sesuai batas dan aturan."

Christian memainkan gelasnya. "Tapi kalau fans tahu, apa yang bakal terjadi? Soalnya gue pernah lihat kayak sering jadi ribut-ribut gitu."

Daniel tersenyum. "Fans yang baik biasanya tidak masalah." Christian memperhatikan. "Masalahnya bukan di interaksinya."

Daniel melihat ke arah luar jendela.

"Masalahnya ada orang yang apa-apa dijadikan bahan."

Christian diam.

"Sekarang zaman semua orang mengejar viral.” Dia mengambil ponselnya. "Kadang sesuatu yang sebenarnya biasa saja bisa dipelintir kemana-mana."

Christian mengkerutkan keningnya tetal memperhatikan Daniel. "Contohnya?"

"Member like postingan seseorang." Daniel mengangkat bahu. "Bagi fans normal, ya cuma like, nggak lebih. Tapi bagi sebagian orang, bisa dibuat cerita, dan digoreng sampe gosong."

Christian mengangguk mulai memahami.

"Sekarang ini, FYP lebih penting daripada fakta buat sebagian orang." Daniel menghela napas. "Bahkan gue yakin lo tau kalau hoax sekarang sering langsung dipercaya tanpa dicek."

Christian mengangguk.

"Makanya member itu serba salah. Interaksinya kenceng salah. Diam juga dibilang sombong, fans servicenya kuranglah. Bahkan nggak melakukan apa-apa pun kadang tetap bisa ditubir. Ada... aja celah nya. Cuma karena apa? Biar rame."

Christian terdiam. Dia mulai melihat sisi lain dunia idola. Bukan hanya panggung. Tapi juga tekanan. Christian akhirnya bicara. "Niel."

"Iya?"

Christian melihat sekeliling lagi, memastikan Justin dan Ollan benar-benar tidak ada. "Kalau misalnya..."

Daniel tersenyum. "Kalau misalnya?"

"Kalau mau nonton theater JKT48..."

Daniel langsung tertawa yang membuat Christian langsung defensif. "Kok lo ketawa sih? gue kan belom selesai ngomong."

"Oke-oke sorry, Lanjut." Daniel berusaha menetralkan ekspresinya. Christian mengabaikan.

"Cara beli tiketnya gimana? Katanya susah ya?"

Daniel tersenyum."Ya, lumayan sih, kenapa mau ikut?"

"Nggak, gue cuma nanya doang."

Daniel hanya tersenyum tipis sambil mengangguk-anggukkan kepalanya. "Oke-oke, lo cuma nanya."

Namun dari kejauhan, Justin dan Ollan sudah mendengar. Mereka menahan tawa.

"What the hell nah... lo denger? Theater."

"Dia bilang nggak tertarik, ujung-ujung ngomongin theater"

"Cepat juga keceburnya."


Pada malam harinya, Christian berada dikamarnya dia sudah berbaring diatas kasur dengan selimut yang sudah menutupi tubuhnya, tanganbya masih sibuk membuka WhatsApp. Jarinya mengetik pesan.
Christian: *"Niel, kalau suatu saat ada kesempatan nonton theater JKT48, ajak gue ya."*
Dia berhenti. Kemudian menambahkan.
Christian: *"Tapi jangan kasih tahu Justin sama Ollan."*
Christian mengirim pesan.
Beberapa menit kemudian...
Daniel membalas.
Daniel: *"Siap. Tenang aja gue bisa jaga rahasia dan bakal bantu lo verif theater."*

Namun Christian tidak tahu, malam itu Justin dan Ollan sedang menginap di rumah Daniel.

Daniel membuka layar HP-nya. "Bro, Christian barusan nge-chat."

Justin langsung mendekat. "Dia ngomongin Apa?"

Daniel menunjukkan layar. Mereka membaca. Hening, lalu meledak tertawa.

"JANGAN KASIH TAHU JUSTIN DAN OLLAN?"

Justin tertawa sampai memegang perut. "Dia serius?"

Daniel hanya tertawa.

"Kalo gitu kita kasih dia kejutan di hari H nya, dia bakal lihat gue sama Justin ikut theateran."

Dirumah mereka, Gito berjalan melewati kamar Christian. Pintu kamar sedikit terbuka. Dia berniat menutupnya. Namun matanya menangkap sesuatu. Sebuah cookie. Masih tersimpan di atas nakas. Dan di bawahnya sebuah kertas kecil dan memiliki Tanda tangan.

*"Kathrina."*

Gito berhenti dan masuk kedalam kamar tanpa membuat suara. Dia mengambil kertas itu. Matanya membaca pesan tersebut. Kemudian melihat cookie. Ada rasa aneh muncul. **Iri.** Bukan kepada Kathrina. Tapi kepada adiknya sendiri. *"Christian."*

Gito menoleh kearah adiknya yang sudah tertidur lelap, dia tahu seperti apa adiknya. Christian bukan orang yang mudah tertarik. Selalu berpikir panjang. Menghitung semuanya. Tapi ketika dia sudah nyaman dia tidak pernah setengah-setengah. Dia bisa sangat menghargai sesuatu. Bahkan soal uang. Dia tahu kapan harus hemat. Dan kapan harus memberikan sesuatu yang memang dianggap penting.

Gito mengepalkan tangan kecil.

"Baru sekali nonton..." Dia melihat cookie itu. "Sudah dapat waro."

Sebuah rasa tidak mau kalah muncul. Sebagai kakak dan sebagai fans lama. Gito merasa aneh.

Kenapa adiknya yang baru masuk dunia ini mendapat sesuatu yang bahkan membuat dirinya merasa iri?



Waktu terus berjalan tanpa menunggu siapapun. Beberapa Hari Kemudian di Perpustakaan Kota pada Sore Hari.

Christian duduk sendirian. Sebuah buku terbuka di depannya. Namun fokusnya bukan sepenuhnya pada buku. Melainkan pada ponsel yang berada di tangannya. Dia membuka Instagram. Melihat story Kathrina.

Sebuah foto sederhana, tanpa panggung, tanpa make up konser dan hanya pakaian sederhana.

Hanya wajah Kathrina dalam keadaan bareface dan natural. Dengan sebuah buku di tangannya.

Christian berhenti entah kenapa...

Foto itu terasa berbeda, lebih dekat, dan lebih manusiawi.

Tanpa sadar Christian memperbesar foto itu, sudut bibirnya terangkat sedikit membentuk senyuman tipis dan suaranya keluar sangat pelan. Bahkan hampir tertutup suara angin dari jendela perpustakaan.

* "Cantik..."*

Jempol Christian bergerak. Berhenti tepat di atas tombol love. Dia ragu. Namun akhirnya

*Klik.*

Saat itu juga seseorang menarik kursi di depannya. Duduk, lalu membuka buku. Christian mengangkat kepala, dan langsung membeku. Karena orang yang duduk di depannya adalah seseorang yang selama beberapa hari ini hanya dia lihat dari layar.

**Kathrina.**

Suasana perpustakaan sore itu sangat tenang. Hanya terdengar suara langkah kaki pengunjung yang melewati rak-rak buku. Angin dari jendela besar di sisi ruangan masuk perlahan, membuat beberapa halaman buku bergerak kecil. Christian masih duduk di tempat yang sama. Buku yang tadi terbuka di depannya sudah hampir tidak disentuh sejak beberapa menit terakhir.

Bukan karena dia tidak suka membaca. Tapi karena pikirannya sedang tidak berada di sana. Matanya masih terpaku pada seseorang yang baru saja duduk di depannya Kathrina. Gadis itu sama seperti yang Christian lihat di layar Hp-nya.

Hanya seorang gadis dengan pakaian sederhana, rambut yang ditata santai, dan sebuah buku di tangannya seorang manusia biasa Kathrina membuka bukunya. Beberapa detik berlalu kemudian dia menyadari Christian masih melihatnya. Kathrina sedikit tersenyum. Bukan senyum sebagai idol. Lebih seperti senyum ketika seseorang menyadari ada orang lain yang memperhatikannya.

"Maaf..."

Christian langsung tersadar. "Hah?"

Kathrina menunjuk kursi kosong di sebelah meja. "Kursi ini kosong?"

Christian masih diam. Otaknya seperti membutuhkan waktu untuk memproses pertanyaan sederhana itu. Kathrina menunggu beberapa detik. Kemudian bertanya lagi dengan nada sedikit lebih pelan.

"Kak?"

Barulah Christian tersadar.

"Oh..." Dia langsung mengangguk. "Iya. Kosong duduk aja nggak apa-apa."

Kathrina tersenyum. "Terima kasih."

Dia kemudian duduk. Christian kembali menatap bukunya. Berusaha terlihat normal. Berusaha tidak terlihat seperti seseorang yang baru saja bertemu orang yang beberapa hari lalu membuat pikirannya penuh pertanyaan. Namun semakin dia mencoba biasa saja. Semakin dia merasa canggung.

Akhirnya Christian memutuskan berbicara. Hanya basa-basi. Setidaknya itu yang dia pikirkan.

"Kamu..." Dia berhenti sebentar sedangkan Kathrina menoleh. “Kathrina JKT48 kan?"

Ekspresi Kathrina sedikit terkejut bukan karena dia tidak pernah dikenali. Tetapi karena orang ini berbeda.

Tidak langsung meminta foto, tidak langsung meminta tanda tangan. Hanya bertanya. "Iya."

Christian mengangguk kecil. "Suka baca buku juga?"

Kathrina melihat buku yang sedang dia pegang. Kemudian tersenyum. "Iya. Kalau ada waktu."

"Jarang ya lihat member JKT48 baca buku."

Kathrina tertawa kecil. "Kenapa?"

Christian langsung sadar kalimatnya terdengar aneh.

"Bukan begitu maksudnya." Dia menggaruk kepala kecil. "Maksudnya... aku pikir kalian lebih sering latihan atau kegiatan. Jadi kayak sibuk gitu, nggak ada waktu."

Kathrina mengangguk.

"Memang banyak kegiatan." Dia melihat bukunya. "Makanya kadang aku cari waktu buat baca."

Suasana perlahan mulai mencair. Tidak ada lagi rasa canggung seperti awal. Mereka berdua kembali membaca. Sesekali berbicara.

Tidak terlalu banyak. Tapi cukup membuat suasana terasa nyaman. Christian sesekali memperhatikan buku Kathrina lalu kembali membuka suara.

"Buku itu bagus?"

Kathrina melihat sampulnya. "Lumayan."

"Genre favorit?"

Kathrina berpikir sebentar. "Aku suka yang bikin mikir."

Christian tersenyum. “Berarti bukan yang ringan-ringan."

Kathrina tertawa kecil. "Kadang yang ringan juga suka."

Christian kemudian melihat ke arah rak buku. Lalu berkata spontan. "Sebenarnya..." Kathrina menoleh. "Kalau kamu suka baca, nggak ada salahnya bawa satu buku atau novel saat latihan."

Kathrina sedikit bingung. "Saat latihan?"

Christian mengangguk. "Iya."Dia menjelaskan. "Maksudnya kalau lagi break. Daripada nunggu atau bosan."

Kathrina memperhatikan. "Bisa sambil baca, biar waktu istirahat lebih menyenangkan."

Kathrina tersenyum. "Kamu sering baca?"

Christian mengangkat bahu. "Lumayan." Dia melihat bukunya. "Kadang buku membantu waktu pikiran lagi penuh."

Kalimat itu membuat Kathrina diam sebentar karena dia merasa...

Christian tidak berbicara seperti kebanyakan orang yang baru mengenalnya. Tidak memperlakukannya hanya sebagai idol. Dia berbicara seperti seseorang yang sedang berbicara dengan orang lain.

Kathrina kembali melihat bukunya. Tapi pikirannya sedikit berbeda.

Biasanya ketika bertemu orang yang mengenalnya sebagai member JKT48. Mereka akan langsung menunjukkan antusiasme. Bertanya soal grup, bertanya soal event dan bertanya tentang member lain.

Namun Christian...
Justru bertanya tentang buku. Tentang hal kecil. Tentang kegiatan di luar panggung. Kathrina tersenyum kecil.

* "Dia menarik..."*

Bukan dalam arti yang berlebihan. Tapi karena dia merasa nyaman berbicara dengannya. Beberapa menit berlalu. Waktu terus berjalan. Kathrina melihat jam di ponselnya. Ekspresinya berubah sedikit.

Hening beberapa saat, menciptakan suasana yang tenang dan damai, mereka berdua tenggelam dalam bacaan mereka masing-masing. Sampai akhirnya Kathrina melirik jam tangan miliknya. "Oh..."

Christian langsung menoleh dan menatap Kathrina. "Kenapa?"

Kathrina menutup bukunya. "Aku harus pergi."

Christian mengangguk. "Ada kegiatan?"

Kathrina tersenyum. "Latihan."

Christian langsung teringat. Tentu saja. Dia adalah member JKT48. Hidupnya tidak sama seperti orang biasa.

Kathrina berdiri, kemudian memasukkan bukunya ke dalam tas.

Sebelum pergi, dia melihat ke arah rak buku di samping mereka. Sebuah sudut kecil.

Cahaya sore masuk melalui jendela. Membentuk bayangan seseorang yang sedang duduk membaca. **Christian.**

Kathrina mengambil Hp nya dan mengambil foto. Bukan wajah Christian. Hanya sebuah sudut perpustakaan. Rak buku. Cahaya sore dan bayangan seseorang. Sebuah momen sederhana.

Kathrina kembali memasukan Hp nya kedalam tas, lalu melambai pada Christian. "Sampai ketemu lagi."

Christian mengangguk. "Iya."

Kathrina berjalan pergi. Christian masih melihat ke arahnya beberapa detik. Namun kali ini berbeda. Dia tidak melihat seorang idol.

Dia melihat seseorang yang baru saja berbagi percakapan kecil dengannya. Tidak lama kemudian Hp Christian berbunyi. Sebuah pesan masuk dari Daniel.
Daniel: *"Bro, jangan lupa. Minggu depan kalau jadi ikut theater, gue kabarin."*

Christian melihat pesan itu. Lalu tersenyum kecil. Sementara itu Kathrina sudah berada di dalam mobil. Kakaknya sedang mengemudi. Setelah seharian menjalani aktivitas, akhirnya dia memiliki waktu sedikit untuk bersantai.

Kathrina membuka Hp-nya. Melihat foto yang tadi dia ambil. Foto sederhana, rak buku, cahaya matahari dan bayangan seseorang. Tanpa banyak berpikir Kathrina membuka Instagram.

Kemudian mengunggah foto tersebut ke story. Tanpa wajah, tanpa penjelasan panjang. Hanya sebuah foto. Dengan tulisan kecil:

*Tempat yang tenang selalu punya cerita sendiri.*

Kathrina meletakkan Hp-nya. Melihat keluar jendela mobil. Senyum kecil muncul. Di tempat lain Christian masih melihat pesan dari Daniel.

Tanpa mengetahui bahwa sebuah foto sederhana dari perpustakaan tadi Sudah menjadi awal dari cerita baru.

**Karena terkadang seseorang tidak perlu berdiri di atas panggung untuk membuat orang lain mengingatnya.**
`
 },
{
title: "KETIKA RASA 'IRI' MENGALAHKAN LOGIKA",
    text: `
Pada malam hari kediaman Christian sudah mulai sepi lampu ruang keluarga hanya menyala sebagian. Gito duduk di sofa sambil memainkan Hp-nya. Sebagai seorang fans JKT48 lama, kebiasaan membuka media sosial bukan sesuatu yang asing baginya.

Dia mengikuti banyak akun. Mulai dari akun resmi, akun komunitas. Sampai akun yang sering membahas berbagai isu tentang member. Kadang *informatif*, kadang berlebihan dan bahkan bahkan sengaja mencari masalah.

Jarinya berhenti ketika melihat sebuah story dari Kathrina. Sebuah foto sederhana.

Tidak ada wajah, tidak ada nama atau mention, hanya sebuah sudut perpustakaan. Rak buku, Cahaya sore, sebuah bayangan seseorang dan hanya tulisan kecil
*"Tempat yang tenang selalu punya cerita sendiri"*

Awalnya Gito hanya melihat sekilas, bahkan sempat menggeser. Namun beberapa detik kemudian matanya menyipit. Gito kembali menggeser menuju story Kathrina Dia memperbesar foto tersebut. Bukan karena foto itu. Tapi karena bayangan yang terlihat. Postur tubuh, dan cara duduk. Gito mengenalinya bahkan terlalu mengenalnya.

Itu adalah Christian. Adiknya sendiri.

Gito diam sampai beberapa detik, kemudian tertawa kecil. Bukan tawa bahagia. Meliankan lebih seperti seseorang yang baru menemukan sesuatu. "Jadi benar..."

Dia mengingat beberapa hari terakhir. Christian yang mulai sering membuka Hp. Christian yang mulai bertanya tentang JKT48. Christian yang tiba-tiba ingin ikut theater.

Dan sekarang...

Christian bertemu Kathrin. Gito meletakkan ponselnya. Ada rasa tidak nyaman muncul. Padahal seharusnya dia senang.

Adiknya mulai tertarik dengan sesuatu yang selama ini dia sukai. Tapi yang muncul justru rasa lain.

**"Iri"** Karena Gito sudah bertahun-tahun menjadi fans. Mengikuti perjalanan JKT48. Mengerti sistemnya. Mengikuti event. Mengenal banyak cerita.

Namun Christian baru masuk. Baru satu konser, bahkan belum pernah menonton theater yang diadakan secara rutin tapi dia sudah mendapatkan sesuatu yang membuat Gito sendiri merasa tertinggal.

"Baru masuk dunia ini..." Dia melihat kembali story itu. "Tapi sudah sampai sini."


Keesokan harinya Christian sedang sarapan bersama Gito suasana rumah terlihat normal. Namun Gito yang duduk di depannya memperhatikan adiknya sejak tadi. Christian terlihat santai, terlalu santai untuk seseorang yang sengaja membuat masalah

"Kemarin pergi kemana?"

Christian melihat sekilas lalu tetap makan. "Keluar."

Jawaban singkat. Gito tersenyum kecil. "Keluar kemana?"

Christian mengangkat bahu. "Perpustakaan."

Jawaban itu, sangat sederhana, mamun cukup dan Gito sudah tahu dia hanya sedang memastikan bahwa dugaannya tidak salah.

"Perpustakaan?"

Christian menoleh lalu mengangguk. "Iya."

Gito memperhatikan wajah adiknya. Tidak ada rasa bersalah, tidak ada tanda berbohong, justru itu yang membuat Gito semakin yakin. "Sendirian?"

Christian berhenti sebentar. Kemudian menatap Gito lalu menjawab. "Iya, kenapa?"

Gito hanya menggeleng dan dia tidak bertanya lagi karena sekarang dia sudah tahu jawabannya.

Christian tidak menyadari bahwa diamnya Gito bukan karena tidak penasaran.

Tetapi karena Gito sedang berpikir. Beberapa saat Christian sudah selesai sarapan, mengambil kunci mobil dan tasnya. "Gue duluan ya kak"

Gito menoleh lalu mengangguk. "Okay hati-hati, dan jangan salah arah"

Christian mengkerutkan keningnya. "Maksudnya?"

Gito tersenyum lalu menggeleng. "Nggak ada, udah sana berangkat"

Christian akhirnya melanjutkan langkah sambil memgendikkan bahu. "Aneh"



Beberapa jam kemudian Gito berada didalam kamarnya, dia duduk di depan meja. Hp nya masih membuka story Kathrina.

Dia membuka sebuah akun. Akun yang cukup dikenal sering membuat perdebatan. Akun yang sering mengunggah opini tentang member. Kadang membahas fakta, kadang mencampur opini. Dan kadang membuat fans saling menyerang.

Gito tahu. Tidak semua yang akun itu posting adalah salah. Beberapa memang pernah mengangkat fakta tapi cara penyampaiannya sering membuat masalah dan banyak orang langsung percaya tanpa mencari tahu. Jarinya mengetik, kemudian berhenti. Dia tahu apa yang dia lakukan. Dia tahu dampaknya.

Namun pikirannya kembali ke satu hal tentang Christian tentang Kathrina dan tentang rasa tidak adil yang dia rasakan.

***"Kalau gue nggak pernah dapat momen seperti itu... Kalau gue yang sudah lama mengikuti JKT48 aja nggak pernah sedekat itu..."***

Tangannya kembali bergerak. Mengirim screenshot story tersebut tanpa nama, tanpa penjelasan. Hanya sebuah foto.

Beberapa menit kemudian...

Notifikasi muncul, pesan masuk dari akun tersebut:

@X: *"Menarik nih."*

Gito melihat layar dadanya terasa sedikit berat. Namun dia mencoba mengabaikannya.

*"Kalau gue nggak dapat waro dan dekat sama dia... Maka lo juga nggak boleh."*

Untuk pertama kalinya Gito bukan lagi melihat Christian sebagai adiknya.

Tetapi sebagai seseorang yang mengambil sesuatu yang selama ini dia inginkan.



Sementara itu Kathrina sedang bersama Marsha, Indah, Christy, Adel, dan Zee.

Mereka sedang beristirahat, namun suasana berubah ketika Zee membuka Hp-nya. "HAH!"

Yang lain sontak langsung menoleh. "Kenapa?"

Zee tidak langsung menjawab, bahkan langsung mematikan layar Hp nya. "N-nggak ada apa-apa kok"

Indah menoleh kearah Zee sambil mengernyit. Dia tau Zee tengah berbohong karena Zee terlalu gugup, terlalu panik "Zee... ada apa?"

Zee menghela napas. "Ada postingan baru."

Kathrina yang sedang minum langsung melihat. "Tentang apa?"

Zee menoleh Kathrina sebelum munjukkan layar. Sebuah postingan yang mulai membicarakan story Kathrin.

Tentang bayangan seseorang yang terlihat di foto, tentang dugaan, tentang asumsi. Kathrina diam dia tahu dunia seperti ini. Sangat tahu.

"Padahal cuma foto perpustakaan."

"Tapi orang bisa menyimpulkan apa saja."

Kathrina melihat layar dia tidak marah tapi ada rasa tidak nyaman. Karena dia tahu, satu hal kecil bisa menjadi besar. "Aku bahkan tidak menyebut siapa-siapa."

Zee mengangguk.

Indah menambahkan "Justru itulah masalahnya."



*Lokasi: Kedai Kopi - Sore Hari*

Christian sedang bersama Daniel, Justin, dan Ollan. Mereka belum tahu apa yang sedang terjadi. Christian malah sedang membahas hal lain. "Niel, kalau theater itu biasanya kayak gimana sih?"

Daniel yang ingin menjelaskan terpotong oleh Ollan yang tiba-tiba yang tiba-tiba melotot saat melihat Hp-nya. "Anjir..."

Ollan menunjukkan layar, Justin, Daniel ikut melihat. Mereka membaca. Asumsi tentang Kathrina, tentang foto perpustakaan. Tentang dugaan orang-orang.

Christian yang melihat perubahan wajah mereka langsung bertanya. "Ada apa?"

Tidak ada yang langsung menjawab Daniel menatap Christian karena dia tahu. Orang yang ada dalam foto itu adalah Christian dan jika hal ini membesar Christian yang paling mungkin terkena dampaknya.

Sementara di tempat lain Gito masih duduk sendirian, sambil melihat Hp-nya. Melihat komentar yang mulai bertambah awalnya dia merasa puas karena dia ingin membuat jarak, antara Christian dan Kathrina.

Namun perlahan dia mulai menyadari api yang dia nyalakan. Mulai membesar tanpa tau apa yang terjadi, tanpa tau kebenarannya hanya satu unggahan sederhana, satu foto tanpa wajah dan satu bayangan seseorang di antara rak buku.

Awalnya terlihat seperti hal kecil.

Namun di dunia maya...
Hal kecil bisa berubah menjadi sesuatu yang besar. Sebuah akun X mulai mengunggah screenshot story Kathrina. Tanpa menyebut nama. Tanpa bukti. Hanya dengan kalimat yang mengundang rasa penasaran.
@X: *"Menarik. Ada yang bisa jelasin siapa orang ini?"*
Dalam hitungan menit komentar mulai berdatangan ada yang langsung mengambil kesimpulan.
@akunbesar1: *"Bukannya member ada aturan? Kok bisa upload hal kayak gini?"*

@akunbesar2: *"Kayaknya ada sesuatu yang disembunyikan nih. Patut untuk dipertanyakan ke membernya langsung nggak sih?."*
@akunbesar3: *"Fans jangan pura-pura nggak tahu. Hal seperti ini harus dibahas."*

Sebagian akun besar mulai ikut membagikan. Bukan karena benar-benar tahu. Tetapi karena topik seperti ini selalu mengundang perhatian. Komentar bertambah, retweet bertambah, dan semakin banyak orang yang ikut berbicara namun tidak semua orang berpikir seperti itu. Beberapa fans mencoba menenangkan.

@fanslama: *"Santai. Itu cuma foto perpustakaan. Jangan membuat asumsi tanpa tahu fakta."*

@supporterJKT: *"Member juga manusia. Foto suasana biasa jangan selalu dikaitkan dengan hal negatif."*
@oldfans: *"Kalau tidak ada bukti, jangan rusak nama orang."*
Tetapi suara yang bijak perlahan tenggelam karena di internet kontroversi selalu lebih cepat menyebar dibanding penjelasan.



Gito tengah duduk di depan komputer. Melihat semua yang terjadi, jumlah komentar, jumlah repost nama Kathrina yang mulai masuk pembahasan. Awalnya ada rasa puas, karena rencananya berhasil. Dia ingin membuat orang-orang memperhatikan. Dia ingin membuat Kathrina menjaga jarak.

Dia ingin Christian merasakan bahwa dunia JKT48 tidak semudah yang dia pikir.
Namun ada sesuatu yang berbeda dia melihat beberapa komentar yang mulai terlalu jauh.

. *"Kalau benar harus dikeluarkan."*
. *"Member seperti ini merusak nama grup."*
. *"Cari tahu siapa cowoknya."*

Gito diam karena sebenarnya itu bukan yang dia inginkan dia hanya ingin membuat jarak.

Bukan menghancurkan, tetapi ego membuatnya sulit mundur. Kemudian Gito membuat sebuah postingan dengan akun pribadi miliknya.
@Gito: *"Ada yang bilang ini bukan masalah besar. Tapi fans harus sadar, idol punya aturan. Dan jangan kelewatan kita juga belum tau kebenarannya, jangan sampai orang yang nggak tau apa-apa kena getahnya "*

Gito membaca kemudian tersenyum kecil. Karena sekarang Gito terlihat seperti fans yang hanya ikut berdiskusi bahkan beberapa orang mulai menganggapnya sebagai fans yang *"peduli".*

. *"Untung masih ada fans lama yang kritis, tapi tetap saja yang begini harus diingatkan."*
Gito membaca komentar itu dan untuk sesaat dia merasa seperti seorang pahlawan yang sedang melindungi Kathrina.

Padahal dia sendiri yang melempar batu pertama.


*Lokasi: Ruang Istirahat JKT48*

Kathrina masih duduk bersama teman-temannya. Suasana tidak seperti biasanya. Biasanya mereka bercanda, bercerita dan tertawa. Namun hari itu lebih banyak diam Christy melihat ponselnya. "Komentarnya makin banyak."

Adel menghela napas. "Padahal belum tentu benar."

Kathrina hanya diam. Dia membaca beberapa komentar. Ada yang mendukung, ada yang menyerang dan ada yang bahkan mulai menyebut hal-hal pribadi. "Aku cuma foto tempat." Suaranya pelan. "Kenapa bisa jadi seperti ini?"

Zee melihat Kathrina. Dia tahu. Yang paling melelahkan bagi seorang idol bukan hanya jadwal. Tetapi ketika sesuatu yang sederhana harus dijelaskan berkali-kali. "Kamu jangan baca semuanya."

Kathrina tersenyum kecil. "Aku tahu, cuma penasaran aja walau aku juga kesel ngelihatnya."

Dia menutup Hp-nya namun rasa tidak nyaman tetap ada.



Sedangkan disisi kedai kopi, Christian akhirnya tahu Daniel yang sejak tadi diam membuka pembicaraan. "Christian."

Christian menoleh. "Kenapa?"

Daniel menunjukkan layar Hp-nya. Christian membaca komentar satu per satu.

Tentang Kathrina, tentang foto itu dan tentang dugaan orang-orang ekspresi wajah Christian langsung berubah. Bukan marah lebih kepada tidak percaya. "Ini gara-gara foto itu?"

Daniel mengangguk. "Iya."

Christian melihat komentar. Ada yang menghina, ada yang menuduh bahkan ada yang jelas-jelas tidak tahu apa-apa tapi ikut berbicara. "Mereka bahkan nggak tahu apa yang sebenarnya terjadi."

Daniel hanya diam. Karena itu memang masalah terbesar. Justin melihat Christian. "Lo gimana, yakin mau ikut campur?"

Christian tidak langsung menjawab. Dia hanya mengambil Hp-nya, dan menghela nafas panjang.

Untuk pertama kalinya Christian berpikir sebagai seseorang yang melihat orang yang tidak bersalah tengah disudutkan. *"Dia nggak salah, kalo gue bisa bantu... kenapa nggak."*

Pada malam hari, Christian duduk dimeja belajar yang ada dikamarnya. Dia masih melihat postingan dan komentar-komentar yang terus bertambah. Hingga akhirnya dia memutuskan untuk menutup aplikasi X dan berpindah membuka Instagram. Mencari akun Kathrina.

Tangannya berhenti beberapa detik ada rasa ragu, karena dia tahu setiap interaksi bisa diperhatikan. Namun kali ini dia tidak ingin memikirkan itu. Christian membuka halaman DM lalu mulai mengetik, menghapus, mengetik lagi akhirnya dia mengirim.

. *"Hai Kathrina. Mungkin aku bukan siapa-siapa dan mungkin pesan ini tidak terbaca. Tapi aku cuma mau bilang, tetap semangat. Jangan terlalu memikirkan perkataan orang yang bahkan tidak tahu cerita sebenarnya. Tuhan selalu punya rencana. Kadang sesuatu yang terlihat berat sekarang, nanti bisa menjadi sesuatu yang membuat kita lebih kuat. Tetap tersenyum seperti waktu di panggung. Semoga latihan dan aktivitas kamu selalu dimudahkan."*

Christian melihat pesan itu. Dia tidak berharap dibalas dia hanya ingin menyampaikan bahwa Tuhan selalu ada. apapun dan bagaimana keadannya.

Namun ternyata itu belum cukup bagi Christian. Setelahnya Christian kembali membuka X. Mencari akun pertama yang membuat unggahan tersebut. Akun yang memulai semuanya.

Dia membuka DM X Jarinya berhenti.
Christian: *"Saya ingin bertanya. Postingan tentang Kathrina pertama kali muncul dari akun ini. Saya ingin tahu, siapa yang memberikan informasi atau ide untuk membuat postingan tersebut?"*
Christian berhenti, kemudian  dia menambahkan, kemudian Christian kembali mengirimkan pesannya.
Christian: *"Kalau memang ada seseorang yang memberikan ide dan Anda mau jujur, saya bisa memberikan imbalan sesuai yang Anda inginkan."*
Christian melihat pesan itu, dia sendiri sadar. Biasanya dia tidak akan melakukan hal seperti ini. Dia orang yang selalu menghitung.

Memikirkan untung rugi. Tidak mudah mengeluarkan uang, tapi malam itu berbeda.

Entah kenapa...

Untuk Kathrina dia tidak berpikir panjang bukan karena dia merasa memiliki bukan karena dia ingin menjadi penyelamat.

Tapi karena...

Untuk pertama kalinya dia melihat seseorang yang membuatnya tersenyum sedang terluka oleh sesuatu yang tidak dia lakukan.

Pesan terkirim Christian meletakkan hp nya, dia tidak tahu apa yang akan terjadi setelah ini, dia tidak tahu apakah pemilik akun akan menjawab, dia tidak tahu apakah masalah akan semakin besar.

Namun satu hal yang Christian tahu...

Dia sudah memilih untuk tidak hanya menjadi penonton apalagi secara tidak lamgsung dirinya terlibat, karena bayangan pada foto itu adalah dirinya.

Di waktu yang sama Gito kembali melihat Hp-nya. Sebuah notifikasi muncul. Sebuah pesan dari akun yang dia hubungi.
@X: *"Ada seseorang yang mencari tahu sumber postingan awal."*
Jari tangan dan pandangan Gito berhenti saat melihat pesan masuk.
@X: *"Namanya Christian."*

Gito menatap layar perlahan ekspresinya berubah karena untuk pertama kalinya. Rencana yang dia buat mulai bergerak ke arah yang tidak dia perkirakan. Suasana kamar terasa lebih sunyi dari biasanya.

Gito duduk di depan meja. Hp nya masih berada di tangannya sejak tadi dia hanya menatap satu layar, pesan dari akun X yang sebelumnya dia hubungi. Awalnya dia berpikir semuanya akan berjalan sesuai rencana.

Dia hanya ingin membuat situasi tidak nyaman. Membuat Kathrina menjaga jarak. Membuat Christian sadar bahwa dunia JKT48 tidak semudah yang dia bayangkan namun sekarang, situasinya mulai berbeda.

Beberapa detik kemudian, pesan baru kembali masuk, dari akun yang sama
@X: *"Orang yang kirim screenshot ke gue itu elu."*
Jantung Gito berhenti sebentar tangannya menggenggam Hp lebih erat.
Gito: *"Terus?"*
Balasan kembali datang.
@X: *"Well, well, well. Gini aja. Kalau lo mau masalah ini tetap berhenti sampai sini, ikut bantu gue."*
Gito membaca, dan satu pesan kembali masuk.
@X: *"Gue nggak akan kasih tau ke orang-orang kalau lo yang ngasih gue bahan tapi lo harus bayar."*

Gito terdiam jadi dari awal akun ini aktif bukan hanya soal opini.

Bukan hanya soal memperingatkan fans, bukan hanya soal mencari kebenaran. Akun itu mencari keuntungan.

Gito mulai menyadari kesalahannya dia terlalu fokus pada tujuannya sendiri.

Dia lupa melihat siapa orang yang dia ajak bermain, dia mengira akun itu hanya ingin membuat keributan. Padahal keributan adalah cara untuk mendapatkan sesuatu.

"Sial..."

Dia membuka aplikasi rekening melihat sisa saldo yang berujung membuatnya terdiam, sisa saldonya tidak cukup bahkan jauh dari cukup.

Berbeda dengan Christian. Gito tahu bagaimana adiknya mengatur uang. Christian bukan orang yang boros. Dia bisa menahan diri. Selalu berpikir sebelum membeli sesuatu.

Memisahkan uang kebutuhan, uang tabungan dan bahkan punya cadangan jika sesuatu terjadi. Sedangkan dirinya kadang terlalu mengikuti keinginan.

Terutama soal hobinya.
*Event, Merchandise* dan Hal-hal yang berhubungan dengan JKT48 maupun diluar JKT48 Ironis. Dia yang merasa lebih lama mengenal dunia ini justru tidak lebih siap dari adiknya.



Keesokan harinya, Christian dan Gito sedang sarapan. Gito duduk di depannya namun kali ini. Ada sesuatu yang berbeda. Biasanya Gito selalu terlihat percaya diri, tegas, banyak memberi nasihat.

Namun sekarang...
Dia terlihat seperti seseorang yang sedang memikirkan sesuatu dan berada dalam masalah besar Christian memperhatikan.

"Kak." Gito menoleh. "Lo kenapa?"

Gito langsung mengalihkan pandangan. "Nggak kenapa-kenapa."

Christian mengkerutkan keningnya namun dia tidak bertanya lagi itulah salah satu sifatnya, dia tidak suka memaksa.

Namun dalam pikiran Gito ada satu hal yang terus berputar Kalau Christian tahu...

Apa yang akan terjadi? Dia mengenal adiknya Christian bukan tipe orang yang langsung meledak. Bukan tipe yang berteriakn apalagi menghina. Justru itu yang membuat Gito takut.

Christian mungkin hanya akan diam. Menerima kenyataan bahwa kakaknya sendiri melakukan itu. Lalu mencari solusi.

Dan mungkin itu akan jauh lebih menyakitkan karena Gito tidak takut dimarahi dia takut melihat kekecewaan Christian.



Pada siang harinya, Christian kembali duduk bersama Daniel, Justin, dan Ollan di kedai kopi favorit mereka.

Masalah tentang Kathrina memang sudah mulai mereda karena beberapa fans mulai membela, namun tetap ada bekasnya. "Setidaknya sekarang sudah lebih tenang."

Christian mengangguk. "Karena ada klarifikasi?"

Daniel mengangguk. "Iya, tumben banget. Biasanya nih akun orang gila, langsung ngilang gitu aja kalau udah ngelempar bensin dan beritanya meledak"

Namun Christian merasa ada sesuatu yang belum selesai. Dia masih memikirkan satu hal.

Siapa yang pertama kali mengirim informasi?

Karena dia merasa ini bukan sekadar orang salah paham ada seseorang yang sengaja memulai.

Christian mengambil Hp nya berbunyi. Sebuah pesan masuk. Dari akun X tersebut. Christian membuka pesan itu.
@X: *"Gue sudah bikin klarifikasi seperti yang lo minta."*
Christian melihat postingan tersebut, benar akun itu sudah mengunggah klarifikasi sesuai dengan apa yang dia inginkan.

Tidak ada nama, tidak ada tuduhan, dan semoga Kathrina tidak akan diserang lagi.

Christian menghela napas lega melihat postingan klarifikasi tersebut yang sudah mendapat respon dari beberapa akun lainnya.
@X: *"Setelah melihat kembali situasi yang ada, kami menyadari bahwa unggahan sebelumnya menimbulkan asumsi yang tidak perlu. Tidak ada bukti yang cukup untuk menyimpulkan hal tertentu. Kami meminta maaf jika membuat pihak tertentu merasa dirugikan."*
Beberapa saat kemudian kembali terdapat pesan masuk dari akun yang sama.
@X: *"Karena lo sudah memenuhi permintaan gue... Gue kasih tahu satu hal."*
Christian membaca sambil menunggu pesan berikutnya.

@X: *"Orang yang pertama kasih screenshot itu... namanya Gito."*
Dunia Christian seperti berhenti beberapa detik. Matanya tetap melihat layar. Namun pikirannya kosong. **Gito.** Kakaknya sendiri.

Orang yang selama ini mengenalkan dia pada JKT48. Orang yang menjelaskan tentang batasan idol. Orang yang mengingatkan agar dia tidak terlalu jauh. Justru dia yang memulai semuanya.

Justin memperhatikan perubahan wajah Christian. "Kenapa?"

Christian tidak menjawab. Daniel ikut melihat. Namun Christian langsung mengunci layar, sambil menggelengkan kepala.

"Nggak ada apa-apa."

Jawaban yang sama seperti biasanya tetapi kali ini Daniel tahu. Ada sesuatu yang berbeda.



Pada malam hari Gito duduk sendirian didalam kamarnya. Hp-nya berada di meja dia kembali membuka X. Melihat klarifikasi yang sudah dibuat. Masalah mulai mereda. Kathrina tidak lagi menjadi sasaran utama. Namun dia tahu ada satu orang yang sekarang mengetahui semuanya. **Christian.** Hp nya berbunyi. Satu pesan kembali masuk. Namun sekarang pesan itu dari Christian.

Christian: *"Kak, besok kita ngobrol ya."*

Hanya itu, tidak ada marah, tidak ada ancaman, tidak ada pertanyaan dan justru itu yang membuat Gito semakin takut. Karena dia tahu Christian sudah mengtahui semua.

Malam itu terasa berbeda. Tidak ada suara televisi. Tidak ada suara bercanda. Tidak ada percakapan kecil antara kakak dan adik seperti biasanya. Hanya suara jam dinding yang terdengar memenuhi ruang tengah. Gito duduk di sofa. Tangannya menggenggam ponsel. Pesan terakhir dari Christian masih terbuka.

*"Kak. Besok kita ngobrol ya."*

Kalimat sederhana, namun bagi Gito.

Itu lebih menakutkan daripada kemarahan. Karena Gito tahu Christian.

Christian lebih sering menyimpan semuanya, memikirkan, menganalisa, lalu mengambil keputusan, dan untuk seseorang seperti Gito. Diamnya Christian terasa seperti hukuman.



Ditaman belakang kediaman keluarga Christian, suasana masih terasa asri dan udara pagi yang segar berhembus. Christian duduk di kursi taman dia sedang menunggu, tidak lama kemudian Gito datang. Biasanya Gito akan langsung berbicara, namun kali ini, dia justru diam.

Christian melihat kakaknya. "Duduk, Kak."

Gito mengambil langkah dan duduk di depannya.

Beberapa detik hanya diselimuti keheningan tidak ada yang bicara hingga akhirnya Christian membuka suara. "Aku sudah tahu."

Kalimat itu membuat Gito menunduk. Tidak perlu bertanya tahu tentang apa dia sudah mengerti. "Dari siapa?"

Christian melihat ke arah lain. "Bukan itu yang penting."

Jawaban itu membuat Gito terdiam. Karena itu bukan jawaban yang dia harapkan. Dia mengira Christian akan marah, mempertanyakan, dan menyalahkan.

Namun ternyata Christian justru lebih fokus pada masalahnya utamanya.

"Kenapa?"

Satu kata, hanya satu kata tapi mampu untuk membuat pertahanan Gito runtuh. "Karena..."

Dia berhenti. Sulit menjelaskan sesuatu yang bahkan dia sendiri tahu salah. "Karena kakak kesal. Kakak sudah lama mengikuti JKT48."

Dia tersenyum kecil namun senyuman itu terasa pahit. "Bertahun-tahun. Nggak pernah ada moment special."

Dia melihat Christian. "Terus kamu datang. Baru nonton satu konser langsung dapat momen yang bahkan kakak nggak pernah dapat."

Christian memahami. Bukan membenarkan tapi memahami. "Jadi karena itu?"

Gito tidak menjawab.

"Karena aku dapat cookie dari Kathrina?"

Gito mengepalkan tangan. Karena mendengar nama itu langsung membuatnya semakin sadar. "Kamu nggak ngerti."

Christian menatap kakaknya. "Memang aku nggak ngerti." Dia menarik napas. "Karena aku nggak pernah masuk dunia ini dengan niat mengambil apa yang kakak punya."

Kalimat itu menusuk. "Aku cuma pergi konser, yang awalnya cuma ikut Daniel, tapi akhirnya aku penasaran melihat kedekatan para member dengan fans mereka, lalu tanpa sengaja aku ketemu salah satu dari mereka diperpustakaan terus kami cuma ngobrol biasa. Udah, gitu aja. *It's nothing fucking special.*"

Christian berhenti namun tatapannya tidak berpindah. "Tapi kakak membuat semuanya jadi masalah."

Gito terdiam bukan karena marah. Tapi karena perkataan Christian benar.

Untuk pertama kalinya. Gito melihat dirinya sendiri dari sudut pandang orang lain dia selalu merasa menjadi orang yang menjaga Christian. Yang mengenalkan, yang memberi tahu batas, yang mengajarkan tentang dunia JKT48.

Tapi tanpa sadar dia berubah menjadi seseorang yang ingin mengatur, dia tidak ingin Christian terluka dan tidak ingin Christian mendapatkan sesuatu yang tidak dia dapatkan dan itu yang paling membuatnya malu.

"Kak."

Gito menatapnya.

"Aku nggak marah."

Gito terkejut. "Nggak marah?"

Christian menggeleng. "Marah nggak akan menyelesaikan apa-apa."

Namun kemudian nada Christian berubah lebih serius. "Tapi aku kecewa."

Bagi Gito dua kata itu lebih berat daripada kemarahan Christian. "Kakak yang ngajarin aku tentang JKT48. Kakak yang bilang member juga manusia. Kakak yang bilang jangan menyakiti mereka karena mereka punya perasaan."

Christian berhenti. "Tapi kakak sendiri melakukan sesuatu yang bisa menyakiti mereka. Bukannya kakak selalu bilang jadi fans JKT48 itu jangan terlalu kaku *enjoy* aja, *Life is hard enough*, jangan bikin hobi sendiri malah bikin stres!"

Gito tidak mampu menjawab. Dia masih tetap diam dan menunduk.

Christian akhirnya bangkit lalu mulai berjalan pergi. Sebelum jauh dia berhenti lalu berbicara tanpa menoleh.

"Aku cuma mau bilang. Semoga kakak nggak ngelakuin hal yang sama untuk kedua kalinya hanya karena rasa iri. Semua punya porsinya masing-masing"

Gito menoleh kearah Christian sedangkan Christian kembali melanjutkan langkahnya meninggalkan Gito yang hanya mampu terdiam dan masih menatap punggung adiknya yang mulai menjauh.



Pada siang harinya, Christian kembali bertemu Daniel, Justin, dan Ollan. Mereka langsung tahu ada sesuatu.

"Lo sudah ngomong sama Gito?"

Christian mengangguk. "Terus?"

Christian diam sebentar. "Dia salah." Hening beberapa saat. "Tapi dia tetap kakak gue."

Ketiga temannya diam. Itulah Christian, dia bisa kecewa, bisa terluka. Tapi tetap melihat hubungan.

"Terus sekarang?" 

Christian melihat keluar jendela. "Gue cuma mau dia sadar."



Sementara itu...

Kathrina yang duduk bersama teman-temannya masih membahas kejadian sebelumnya. Namun suasana sudah menjadi sedikit lebih baik.

"Setidaknya sudah ada klarifikasi."

Kathrina mengangguk, Marsha menoleh Kathrina dan membuka mulutnya. "Tapi kamu kuat ya."

Kathrina tersenyum kecil. "Sebenarnya tidak selalu. Lagian, aku tidak salah jadi aku biasa aja"

Dia melihat ponselnya. Pesan dari Christian masih belum dibalas. Bukan karena tidak ingin.

Tapi karena dia masih memikirkan. Pesan seseorang yang dia kenal dari perpustakaan. Seseorang yang tidak banyak bicara. Tapi tiba-tiba mengirim pesan dan memberikan semangat saat dia membutuhkannya.

"Kamu tahu siapa yang kirim pesan semangat itu?"

Kathrina menoleh. "Hah?"

Christy tersenyum, lalu menyenggol lengan Kathrina pelan. "Aku lihat kamu senyum waktu baca."

Kathrina langsung menyimpan ponselnya. "Bukan apa-apa."

Namun teman-temannya hanya saling melihat, mereka tahu. Ada sesuatu yang berbeda.



Malamnya Gito kembali duduk sendiri sambil membuka akun X yang dulu dia gunakan. Melihat semua komentar lama. Dulu dia berpikir dia sedang memperingatkan. Dia sedang menjaga. Tapi sekarang dia sadar.

Kadang seseorang bisa melakukan kesalahan besar bukan karena membenci. Tetapi karena terlalu ingin memiliki sesuatu. Ponselnya berbunyi, pesan dari Christian.
Christian: *"Kak, Kalau suatu hari mau ngajarin aku lagi tentang JKT48 aku tetap mau dengar. Tapi jangan ajarin aku untuk membenci atau mencurigai orang yang bahkan tidak salah."*
Gito membaca berkali-kali untuk pertama kalinya dia merasa kalah. Bukan oleh Christian, tapi oleh dirinya sendiri.

Dan di sisi lain Christian tidak tahu. Bahwa konflik terbesar dalam perjalanannya mengenal JKT48 Bukan tentang menjadi fans, bukan tentang Kathrina, bukan tentang aturan idol. Tetapi tentang seseorang yang paling dekat dengannya. Kakaknya sendiri.
 ` 
 },
{
title: "PERASAAN YANG MULAI TUMBUH",
    text: `
**Beberapa Minggu setelahnya.**

Di Kantin Sekolah — Siang Hari Suasana kantin cukup ramai. Suara murid bercampur dengan suara sendok, gelas, dan obrolan berbagai kelompok. Christian duduk bersama Daniel, Justin, dan Ollan di meja pojok seperti biasa.

Namun berbeda dari biasanya. Daniel terlihat sangat serius memperhatikan layar ponselnya.
Bukan bermain game, bukan melihat media sosial tapi menatap satu halaman website.

Ekspresi Daniel semakin lama semakin kesal. Dia menekan *refresh*, menunggu *refresh* lagi. Dan hasilnya Tetap sama. "Astaga..."

Christian yang sedang minum melihat ke arahnya. "Kenapa?"

Daniel tidak langsung menjawab matanya masih fokus ke layar. "War."

Ollan yang sedang makan langsung menoleh. "War apa?"

Daniel menunjukkan layar ponselnya di sana tertulis:

**|Anda sedang berada dalam antrean.
Mohon tunggu. Perkiraan waktu tunggu: 4 Jam lagi.|**

Justin langsung tertawa. "Anjir empat jam?"

Daniel menatapnya datar. "Iya."

Justin: "Cuma buat beli tiket?"

Daniel mengangguk Christian yang sejak tadi memperhatikan mulai mendekat dia melihat layar Daniel. "Serius harus antre selama itu?"

Daniel mengangguk. "Estimasi doang, tapi ini belum tentu dapat."

Christian mengernyit. "Maksudnya?"

Daniel menyimpan ponselnya sebentar. "Selamat datang di dunia fans JKT48."

Ollan langsung tertawa. "Dramatis banget."

Daniel mengabaikan, dia kembali membuka website. "Ini tiket theater khusus."

"Khusus?"

Daniel mengangguk. "**Seitansai** Indah."

Christian langsung mengingat nama itu. Indah. Salah satu teman Kathrina yang sering dia dengar dari cerita. "Seitansai itu apa?"

Daniel tersenyum, karena akhirnya Christian mulai bertanya. "Perayaan ulang tahun member di theater."

"Jadi kayak acara ulang tahun?"

"Kurang lebih." Daniel mulai menjelaskan.

"Tapi bukan sekadar ulang tahun biasa. Biasanya ada suasana khusus. Member bisa dapat kesempatan lebih dekat dengan fans, ada ucapan, lagu tertentu, dan momen yang berbeda dari theater reguler."

Christian mengangguk di mulai memahami. "Makanya tiketnya susah."

Ollan menyela. "Yaudah sih nggak usah nonton."

Daniel langsung melihat Ollan. "Kan masih banyak theater berikutnya."

Beberapa detik hening lalu Daniel mendelik. "Lo ngomong gampang."

"Kenapa?"

Daniel menunjuk layar. "Karena ini Indah."

Ollan langsung mengerti dia tertawa. "Oh iya oshi lo."

Daniel mengangguk. "Kalau theater rutin mungkin masih ada kesempatan." Dia berhenti. "Tapi kalau ada sesuatu yang spesial..." Dia menunjuk layar lagi. "Beginilah."

Christian memperhatikan. "Sesusah itu?"

Daniel mengangguk. "Iya."

Dia kembali menjelaskan. "Buat theater biasa aja kadang sudah harus cepat. Karena kapasitas theater terbatas. Apalagi kalau event khusus." Dia menghitung dengan jarinya. "*Seitansai, Anniversary Theater, event spesial, Personal Meet and Greet, 2-Shot*. Bahkan konser."

Christian memperhatikan.

"Jangan pikir karena konser tempatnya ribuan orang jadi gampang." Dia tertawa kecil. "Tetap war."

"Padahal ribuan?"

"Iya." Daniel bersandar. "Kadang fans protes. Harga mahal, Susah dapat tiket.'" Dia tersenyum. "Tapi ujung-ujungnya?"

Justin langsung menjawab. *"Sold out."*

Mereka tertawa. Namun Christian justru semakin penasaran. "Kalau nggak dapat dari website resmi..."

Dia berhenti, Daniel melihat.

"Kenapa?"

"Boleh beli dari calo?"

Semua langsung melihat Christian.

Christian bingung. "Kenapa?"

Daniel menjawab serius. "Jangan, selain merugikan, banyak risiko. Harga bisa jauh lebih mahal, belum tentu tiket asli. Dan ada aturan yang memang harus dipatuhi."

Christian mengangguk. "Kalau diwakilkan?"

Daniel kembali tersenyum. "Nah, mulai masuk pertanyaan fans."

Christian tidak sadar dia semakin banyak bertanya.

"Tergantung event dan sistemnya. Ada aturan identitas dan verifikasi."

Christian mengangguk. Namun kemudian, Sebuah pertanyaan keluar begitu saja. "Kalau Kathrina kapan Seitansai?"

Hening. Daniel berhenti membuka website Justin dan Ollan saling melihat. Christian sendiri baru sadar apa yang dia katakan.

"Maksudnya..." Dia mencoba memperbaiki. "Bukan apa-apa. Cuma nanya."

Ollan langsung tersenyum lebar. "Cepat juga. Kemarin katanya belum punya oshi."

Christian langsung mengambil minum. "Memang belum."

Daniel tertawa kecil. "Tapi nama yang keluar sudah jelas."

Christian tidak menjawab.

Karena dia sendiri mulai menyadari ada sesuatu yang berubah. Dulu dia hanya penasaran, kemudian dia mulai mengikuti. Lalu mulai memahami.

Sekarang...
Dia mulai mencari tahu jadwal seseorang.
Dan itu adalah hal yang pernah Gito ingatkan.
-"Jangan jatuh cinta karena dia seorang idola."


Di tempat lain Kathrina sedang beristirahat bersama Marsha, Indah, Christy, Adel, dan Zee.

Indah masih membicarakan Seitansai yang akan datang.

"Aku masih nggak percaya tiketnya seramai itu."

Christy tertawa. "Namanya juga event khusus."

Kathrina tersenyum melihat temannya. "Fans selalu punya cara sendiri untuk menunjukkan dukungan."

Zee melihat Kathrina. "Nanti kalau Seitansai kamu gimana?"

Kathrina sedikit terkejut. "Aku?"

"Iya."

Kathrina berpikir. "Masih lama."

Namun tanpa dia sadari, di tempat lain. Ada seseorang yang baru mengenal dunia ini dan mulai bertanya kapan hari spesialnya tiba.

Setelah cukup lama menunggu, Daniel akhirnya berhasil keluar dari antrean. Namun hasilnya

"Yah..."

Christian melihat. "Kenapa?"

Daniel menunjukkan layar. "Harus coba lagi nanti."

Ollan tertawa. "Empat jam sia-sia."

Daniel menatapnya. "Makanya jangan bilang 'nggak usah nonton'."

Mereka tertawa, sedangkan Christian kembali melihat layar Daniel. Bukan lagi karena penasaran tentang tiket. Tetapi karena sekarang dia mulai ingin memahami dunia yang selama ini hanya dia lihat dari luar.

Tanpa sadar...
Christian sudah mulai berjalan masuk bukan sebagai penonton konser, bukan sebagai orang yang kebetulan mendapat cookie. Tetapi sebagai seseorang yang perlahan menjadi bagian dari dunia fans.

Bel istirahat hampir selesai. Satu per satu murid mulai meninggalkan kantin untuk kembali ke kelas.

Justin melihat jam di tangannya. "Gue duluan ya. Ada urusan sama guru."

Ollan ikut berdiri. "Gue juga balik dulu. Ada tugas yang belum kelar."

Daniel hanya mengangguk. "Yaudah sana, ntar kita nyusul"

Christian yang sejak tadi masih duduk bersama mereka memperhatikan kedua sahabatnya pergi.

Biasanya Justin dan Ollan selalu menjadi sumber gangguan, selalu menggoda. Selalu membuat Christian sulit bertanya serius.

Dan sekarang...
Kesempatan itu muncul. Christian melihat Daniel yang masih sibuk dengan ponselnya. Membuka website JKT48 mencoba mencari informasi tiket theater. Christian berdiri. Kemudian pindah duduk lebih dekat.

Daniel menoleh. "Kenapa?"

Christian tidak langsung menjawab dia membuka ponselnya.

Memastikan tidak ada orang lain yang mendengar kemudian sedikit mendekat lalu berbicara dengan suara pelan. "Niel."

Daniel menoleh.

"Ajarin gue daftar website JKT48."

Daniel mengernyit. "Hah?"

Christian melihat kanan kiri. Lalu berbisik. "Gue mau ikut war."

Beberapa detik Daniel hanya diam. Kemudian dia tersenyum. "Akhirnya."

Christian langsung melihatnya. "Apa?"

Daniel tertawa kecil. "Nggak apa-apa. Oke. Pertama kita daftar dulu."

Daniel menunjukkan halaman website resmi JKT48. "Bikin akun dulu."

"Pakai email?"

"Iya."

Christian mengikuti instruksi. Mengisi nama, Email, password. Kemudian Daniel berhenti. "Siapkan KTP."

Christian menoleh. "Buat apa?"

"Verifikasi identitas." Daniel menjelaskan. "Beberapa proses pembelian tiket atau event tertentu membutuhkan data yang sesuai. Jadi jangan asal pakai data."

Christian mengangguk.

"Dunia JKT48 itu kelihatannya cuma nonton."

Dia tersenyum. "Tapi kalau sudah masuk, banyak sistem yang harus dipahami."

Christian mulai mengerti. Bukan hanya datang. Beli tiket, menonton. Selesai, ada aturan, ada sistem dan ada komunitas saat akun selesai dibuat, Daniel menunjukkan bagian lain.

"Ini apa?"

*"Official Fans Club."* Christian membaca. "Kalau mau lebih aktif sebagai fans, biasanya orang daftar OFC."

"Keuntungannya?" Daniel menjelaskan. "Ada akses tertentu. Informasi event, dan beberapa kesempatan khusus."

Christian mengangguk. "Harus daftar?"

Daniel menggeleng.  “Nggak wajib. Fans biasa juga tetap bisa menikmati." Dia berhenti sebentar. "Kalau gagal dapat tiket theater, masih ada opsi lain."

"Apa?"

"Streaming."

Christian mengangguk-anggukkan kepalanya, hal itu membuat Daniel tersenyum.

"Memang suasananya bakal beda sih tapi yang penting jangan memaksakan sampai melanggar aturan."

Christian mengingat perkataan Daniel Dan juga perkataan Gito dulu. Tentang batas, tentang menghargai member kemudian Daniel menunjukkan satu halaman.

"Nah, nanti ada bagian pilih oshi."

Christian langsung berhenti. "Oshi?"

Daniel tertawa. "Member favorit."

Christian langsung mengalihkan pandangan. "Belum tahu."

Daniel hanya tersenyum. "Masih bisa nanti."

Namun dalam hati...
Christian tahu ada satu nama yang selalu muncul. **Kathrina.** Beberapa Menit Kemudian akun Christian akhirnya selesai dibuat. Namun bukannya langsung menutup Christian justru mulai menjelajahi website tersebut.

Daniel yang melihat hanya tersenyum. "Mulai penasaran?"

Christian tidak menjawab dia melihat berbagai menu. Ada *Schedule* berisi jadwal theater, jadwal *event*. Dan siapa saja member yang tampil. Ada juga informasi member.

Christian membuka bagian tersebut. Satu per satu profil muncul. Nama lengkap, nama panggung, tanggal lahir, *Horoskop*, golongan darah bahkan Tinggi badan. Christian membaca. "Ternyata lengkap."

Daniel mengangguk. "Makanya fans lama biasanya hafal banyak hal."

Christian terus scroll dia melihat pembagian tim. **Team Dream, Team Passion dan Team Love** Christian mengernyit.

"Sekarang dibagi tiga tim?"

"Iya."

Daniel menjelaskan singkat Christian kembali melihat jadwal. Kemudian matanya berhenti.
Seitansai Indah. Dia melihat daftar member yang tampil. Indah dan beberapa member lain.

Namun...
Tidak ada nama Kathrina Christian memperhatikan layar beberapa detik hanya untuk memastikan bahwa nama Kathrina memang tidak ada.

"Niel." Daniel menoleh. "Kalau Seitansai Indah..." Dia berhenti. Daniel menunggu. "Kathrina nggak tampil?"

Daniel melihat layar. "Kayaknya nggak."

Christian mengangguk namun masih terlihat berpikir. Beberapa detik berlalu. "Tapi..."

Daniel tersenyum. "Tapi?"

Christian diam sejenak lalu akhirnya bertanya. "Kalau dia nggak tampil, Kemungkinan datang nggak?"

"Maksud lo, datang buat kasih semangat?"

Christian pura-pura melihat layar. "Iya. Maksudnya cuma nanya."

Daniel tersenyum. "Bisa aja."

"Bisa?"

"Tergantung jadwal." Daniel melihat Christian. "Tapi kenapa lo pengen tahu?"

Christian langsung menjawab. "Nggak kenapa-kenapa."

Daniel hanya tertawa. Dia sudah terlalu mengenal Christian.

Sementara itu, Justin dan Ollan tidak benar-benar pergi karena urusan penting. Mereka hanya mencari tempat yang lebih tenang. Justin membuka email. Matanya langsung membesar.

Ollan mendekat. Dan langsung paham dia melihat layar hp Justin, disana terlihat:
**|Verifikasi Theater Berhasil|**

Ollan tersenyum lebar. "Dapat?"

Justin mengangguk. "Dapat.

Mereka saling melihat. Karena diam-diam. Mereka sudah mendapatkan tiket Theater Seitansai Indah tanpa Daniel dan tanpa Christian tahu.

"Jangan kasih tahu dulu."

Justin tertawa. "Kenapa?"

Ollan tersenyum jahil "Gue mau lihat muka Christian kalau tahu."

Justin tertawa.

Sementara di kantin...
Christian masih sibuk mempelajari dunia yang baru dia masuki. Tidak sadar bahwa kesempatan pertamanya melihat theater JKT48. Sudah lebih dekat dari yang dia bayangkan.

Dan lebih tidak terduga karena seseorang yang dia pikir tidak akan datang. Mungkin saja akan berada di sana.



*Lokasi: Rumah Christian - Sore Hari*

Suasana rumah cukup tenang. Christian berdiri di depan pintu kamar Gito. Ada sedikit rasa canggung. Bukan karena hubungan mereka memburuk. Setelah kejadian sebelumnya, memang masih ada jarak kecil yang terasa. Namun keduanya sama-sama berusaha memperbaiki. Tidak langsung kembali seperti dulu. Tapi setidaknya mereka masih saling menghargai Christian mengetuk pintu.

"Kak."

Tidak lama kemudian Gito membuka pintu. "Kenapa?"

Christian sedikit ragu. "Malam ini gue nginep di rumah Daniel."

Gito diam sebentar. Dulu mungkin dia akan bertanya banyak.

Kenapa? Untuk apa? Dengan siapa? Namun sekarang dia hanya mengangguk.

"Besok ada kegiatan?"

Christian mengangguk. "Iya."

Gito memahami, tanpa bertanya lebih banyak dia tahu. Christian mulai masuk lebih dalam ke dunia yang dulu hanya dia kenal. "Jaga diri baik-baik."

Christian sedikit terkejut jawaban yang sederhana, tidak ada pertanyaan-pertanyaan secara mendetail seperti biasanya. Biasanya Gito akan bertanya secara terperinci namun sekarang hanya kalimat sederhana 'jaga diri baik-baik' dan kalimat sederhana itu cukup membuat suasana tidak terlalu kaku.

"Iya, Kak."

Christian berbalik untuk pergi, sedangkan Gito hanya melihat punggung adiknya. Ada rasa bersalah.

Tapi juga ada rasa lega. Setidaknya adiknya masih mau berbicara dengannya.


Beberapa saat kemudian, Christian sudah tiba didepan rumah Daniel, dia datang membawa tas kecil. Di rumah Daniel sudah ada beberapa barang yang membuatnya penasaran, namun dia tetap diam hanya melihat sambil duduk di ruang tamu.

Tiba-tiba terdengar suara dari depan rumah.

"Paket, Mas Daniel!"

Daniel langsung berdiri. "Nah!"

Christian mengikuti Daniel keluar, sebuah paket datang. "Apa itu?"

Daniel tersenyum. **"Birthday T-shirt Indah."**

Christian mengangguk. Namun ternyata Daniel tidak langsung membuka bajunya.

Hal pertama yang dia cari bukan kaos, tetapi sesuatu yang berada di dalam plastik kecil. Christian memperhatikan. "Itu apa?"

Daniel mengeluarkan sebuah **photocard.** "Ini."

Christian melihat sebuah kartu kecil dengan foto Indah. "Cuma foto?"

Daniel langsung melihatnya. "Cuma foto?"

Nada Daniel seperti tersinggung. "Christian..." Dia menunjukkan *photocard* itu. "Ini bukan cuma foto. Ini bisa jadi sesuatu yang spesial."

Christian masih bingung. "Kenapa?"

Daniel menjelaskan. "Ada yang limited. Ada yang cuma keluar di event tertentu. Ada yang punya momen khusus."

Christian mengangguk pelan.

"Bahkan ada yang dilelang."

Christian langsung menoleh. "Dilelang?"

Daniel mengangguk. "Iya."

"Foto? Dilelang?"

Daniel tertawa. "Jangan lihat dari sisi orang biasa." Dia menunjuk *photocard* itu. "Kalau itu rare, ada cerita, ada kenangan..."

Daniel tersenyum. "Fans bisa menawar jauh di atas harga normal."

Christian mengernyit. "Seberapa jauh?"

Daniel diam sebentar. "Kadang sampai bikin orang mikir."

Christian tertawa kecil. "Maksudnya?"

Daniel mengangkat bahu. "Entah kelewat kaya atau memang merasa itu berharga."

Christian melihat *photocard* itu lagi. Dalam pikirannya dunia ini ternyata jauh lebih dalam daripada yang dia bayangkan. Christian tersenyum kecil. "Aneh."

Daniel menunjuknya. "Iya, buat sekarang tapi lo cuma perlu nunggu beberapa bulan."

Christian hanya menggeleng.

Selang beberapa saat mereka sudah berada dikamar Daniel. Chtistian meletakkan tas nya didekat lemari sedangkan Daniel membuka laptop. "Sekarang cek email."

Christian membuka email, sebuah pesan masuk.
b|Verifikasi Theater Berhasil
Silakan tunjukkan barcode saat registrasi.|

Christian tersenyum kecil. "Jadi ini tiketnya?"

Daniel mengangguk. "Iya."

Christian menyimpan barcode tersebut.

Berpindah ke ruang tamu Daniel
Rumah Daniel tidak terlalu besar, tidak terlalu mewah. Tapi cukup nyaman untuk mereka berempat menghabiskan waktu.

Tempat dimana obrolan random bisa berubah menjadi pembahasan serius. Tempat dimana candaan tidak pernah habis.

Christian duduk santai di sofa ruang keluarga. Satu kakinya dinaikkan ke ujung sofa. Ponselnya berada di tangan.

Namun bukan bermain game. Bukan membuka media sosial. Dia masih membuka website JKT48. Sejak tadi dia memperhatikan berbagai menu. Jadwal, profil member dan informasi event.

Bahkan beberapa kali membaca ulang hal yang sudah Daniel jelaskan. Di meja depan sofa terdapat satu botol yoghurt Christian mengambilnya. Kemudian menyedot perlahan sambil memperhatikan layar.

Dari luar rumah terdengar suara motor berhenti tidak lama kemudian pintu terbuka.

"Daniel!"

Tidak ada jawaban.

"Masuk aja."

Mereka berdua masuk, tanpa salam panjang, tanpa basa-basi Seperti rumah sendiri. Daniel yang sedang berada di kamar langsung keluar. "Kalian datang?"

Ollan dan Justin hanya mengangguk. Kemudian, hal pertama yang mereka lakukan bukan duduk. Bukan ngobrol, tapi menuju dapur. Christian yang melihat hanya mengangkat alis. "Mereka ngapain?"

Daniel menghela napas. "Udah kebiasaan."

Benar saja, tidak lama terdengar kulkas dibuka.

"Wah..."

Nada suaranya seperti menemukan sesuatu yang menarik. Justin ikut melihat. "Astaga Tuhan"

Christian menoleh dari sofa. "Kenapa?"

Ollan berdiri di depan kulkas Daniel. Pintunya masih terbuka. Isi didalam kulkas tidak banyak. Beberapa minuman, beberapa makanan ringan, tidak ada makanan berat. Ollan menatap Daniel. "Daniel."

Daniel yang sedang mengambil sesuatu dari kamarnya menoleh. "Apa?"

Ollan menunjuk kulkas. "Ini kulkas apa tempat pajangan?"

Justin ikut membuka bagian bawah. "Serius sekosong ini?" Dia melihat beberapa bagian kosong. "Lo kalau lapar makan apa?"

Daniel menjawab dengan santai. "Beli."

Ollan langsung tertawa. "Beli?"

Dia melihat ke arah meja. Di sana ada sebuah kaos yang baru saja Daniel keluarkan. *Birthday T-shirt* khusus design Indah. Ollan langsung mengambilnya. "Oh... pantes"

Dia melihat Daniel.

"Ngisi kulkas kagak bisa." Dia mengangkat kaos itu. "Tapi beli *Birthday T-shirt* Indah bisa lo."

Justin langsung tertawa. "Prioritas."

Daniel mengambil kembali kaosnya. "Beda kebutuhan."

Ollan memasang wajah serius. "Nggak, gue ngerti." Dia menunjuk kaos. "Indah penting." Kemudian menunjuk kulkas. "Makan juga penting." Dia menghela napas dramatis. "Nih ya... gue kasih tahu"

Justin sudah mulai tertawa sebelum kalimat selesai.

"Kalau lambung lo punya perasaan..." Dia melihat Daniel. "Dia bakal iri dan cemburu sama Indah."

Suasana langsung pecah. Justin tertawa. Christian yang sejak tadi diam bahkan ikut tersenyum. Daniel hanya menggeleng.

"Kalian lebay."

Namun Ollan dan Justin belum selesai mereka kembali membuka lemari dapur. Satu pintu, dua pintu, laci dan rak. Seolah-olah sedang mencari harta karun.

"Kalian nyari apa?"

"Keadilan."

"Keadilan apa coba?"

"Makanan buat manusia normal." Ollan membuka satu rak, Kosong. Rak berikutnya, Kosong sampai akhirnya... "YES!"

Semua menoleh. Di tangannya ada beberapa Pop Mie. "Akhirnya."

Justin mengambil satu. "Masih ada harapan hidup."

Daniel hanya menutup wajah. "Kalian datang ke sini cuma buat makan?"

Ollan mengangguk. "Salah?"

Christian yang melihat tingkah mereka hanya menggeleng. Namun di balik candaan itu dia merasa nyaman.

Karena beberapa minggu terakhir dunia JKT48 yang awalnya terasa asing.

Namun sekarang berkat mereka dunia itu mulai terasa lebih dekat dengan lebih banyak warna.

Bukan hanya karena konser bukan hanya karena Kathrin. Tapi karena teman-teman yang membantunya memahami semuanya.

Beberapa Menit Kemudian Ollan dan Justin akhirnya berhenti mengacak dapur. Dan berpindah memasak Pop Mie sudah berada di tangan mereka.

Daniel duduk di lantai sambil melihat *Birthday T-shirt* Indah. Christian memperhatikan. Ada sesuatu yang berbeda dari Daniel.

Daniel bukan sekadar membeli kaos. Dia terlihat benar-benar menghargai momen itu.

Christian kemudian berdiri, erjalan mendekati Daniel. Merasa ada yang mendekat hal itu sontak membuat Daniel menoleh.

"Kenapa?"

Christian duduk di sebelahnya. Suaranya dibuat pelan. "Niel."

"Hm?"

Christian melihat Ollan dan Justin yang masih sibuk. Kemudian berbisik. "Jangan bilang siapa-siapa ya kalau gue barusan ikut war teater juga."

Daniel langsung tersenyum. "Kenapa?"

Christian melihat ke arah dua temannya. "Mereka pasti ribut."

Daniel menahan tawa. "Lo takut diketawain?"

Christian langsung menjawab cepat. "Bukan." Daniel hanya menatap. Christian diam sebentar.

"Cuma belum mau dengar komentar mereka."

Daniel tertawa kecil. "Sama aja."

Christian tidak membantah, karena memang benar. Dia belum siap jika Ollan dan Justin tahu bahwa dia yang awalnya hanya penasaran...

Sekarang sudah mulai ikut berjuang mendapatkan tiket. Apalagi jika mereka tahu satu hal lain. Bahwa saat membuka website tadi nama yang paling sering dia cari bukan jadwal konser. Bukan event besar tetapi Kathrina.

dari arah dapur terdengar suara Ollan.

"Eh, ngomong-ngomong..." Christian langsung menoleh. "Kalian lagi ngomongin apa?" Christian dan Daniel saling melihat.

Daniel cepat menjawab. "Nggak ada."

Ollan menyipitkan mata. "Curiga gue."

Justin ikut mendekat sambil membawa Pop Mie. "Ada rahasia?"

Christian kembali duduk di sofa, sambil mengambil yoghurt nya. "Nggak ada."

Jawaban yang sama seperti biasanya namun kali ini. Bahkan Christian sendiri tahu. Ada sesuatu yang dia sembunyikan dan mungkin bukan hanya dari teman-temannya, tapi juga dari dirinya sendiri.

Dan dia juga tidak tahu. Bahwa dua orang di depannya sudah jauh lebih siap karena beberapa jam sebelumnya. Justin dan Ollan sudah menerima email yang sama. Barcode theater. Mereka hanya pura-pura tidak tahu.



Pada keesokan harinya, perjalanan Menuju FX Sudirman hari yang ditunggu akhirnya tiba seitansai Indah. Di perjalanan menuju FX Sudirman Christian melihat keluar jendela mobil.

Di beberapa titik terlihat videotron menampilkan video Indah. Christian memperhatikan. "Itu buat apa?"

Daniel melihat. "Project fans."

Christian mengangguk dia selalu begitu kalau penasaran. Sulit berhenti bertanya, kecuali pada dua nama **Ollan** dan **Justin** "Fans bisa bikin seperti itu?"

Daniel tersenyum. "Makanya dunia ini luas."

Christian kembali melihat layar. Tanpa sadar dia mulai menikmati. Christian menghela nafas lalu kembali menatap kedepan sambil sesekali melihat keluar.

Sementara itu di **FX Sudirman - F4** Justin dan Ollan sudah lebih dulu sampai.

Mereka berdiri di depan lift. Dan tentu saja mereka tidak berdiri biasa. Ollan sengaja bergaya.

"Lo jangan lebay."

"Gue sedang mempersiapkan momen."

Justin tertawa, hingga tidak lama. Pintu lift terbuka. Mereka langsung melihat Daniel dan Christian keluar pada saat itulah  dua manusia itu mulai beraksi. Ollan berdiri tegak. Pose seperti menyambut artis. Christian langsung berhenti.

"..."

Justin tertawa. "Selamat datang di F4."

Christian menghela napas. "Kalian kenapa?"

Ollan tersenyum. "Nggak kenapa-kenapa. Hanya menyambut newbie yang gengsinya segede gaban"

Daniel hanya menggeleng dia sudah tahu ini baru awal. Christian hanya menggeleng kecil dan menghela nafas sambil berjalan mengikuti Daniel menuju penukaran tiket.

Selang beberapa jam mereka kembali keluar. Theater Selesai pengalaman pertama Christian masuk theater meninggalkan kesan berbeda. Sorakan fans, interaksi member, suasana kecil tapi penuh energi. Christian tidak banyak bicara. Namun Daniel tahu...

Dia menikmati.

"Ke F7 yuk."

Christian menoleh. "Buat apa?"

"Project Indah."

Christian mengangguk mereka berempat memasuki lift. Namun saat pintu hampir tertutup, seseorang masuk. Christian langsung diam.

**Kathrina** bersama Marsha dan Christy. Suasana lift berubah. Christian berdiri sedikit kaku, Kathrina juga terlihat sedikit terkejut.

Tidak lama...

Ollan tersenyum, karena dia tetap Ollan. "Eh, halo."

Marsha dan Christy tersenyum.

"Saya Ollan." Dia memperkenalkan diri dengan sopan. "Kalau saya Christy oshi."

Christy tertawa kecil.

"Ini Daniel Indah oshi." Daniel mengangguk.

"Ini... Justin Jessi oshi."

Justin tersenyum. "Karena Jessi bandel, jadi menarik"

Lalu...

Ollan menunjuk Christian. "Nah kalau yang ini..."

Christian langsung melihat Ollan.

"Sok cool."

Christian menutup mata sebentar.

"Namanya Christian." Dia berhenti. "Katanya sih belum punya oshi. Tapi katanya ya.."

Hening, Christian berharap Ollan berhenti. Tapi tidak, Ollan menunjuk Christian, lalu menunjuk Christy.

"Ini Christian." Menunjuk Christy. "Ini Christy." Kembali menunjuk. "Ini Christian, Ini Christy."

Dia memasang wajah berpikir. "Wah... Jangan-jangan kalian kembar."

Daniel langsung memalingkan wajah, tangannya menutup muka. Christian memejamkan mata.

*"Kenapa gue berteman sama orang ini?"*

Sedangkan Justin yang 11 12 dengan Ollan melihat Kathrin. Kemudian melihat Christian. Kemudian kembali melihat Kathrin.

Dia tidak berkata apa-apa. Tapi ekspresinya sangat menyebalkan. Sedangkan, Christian hanya diam dia sesekali melihat Kathrina. Lalu ketika Kathrina menatap balik, dia langsung melihat arah lain. Kakinya mengetuk lantai lift pelan. Berusaha mengurangi gugup sampai...* Ting!*

Lift sudah sampai di F7. Begitu pintu terbuka, Justin langsung menyenggol Christian. "Jaim banget sih."

Ollan langsung menyahut.  "Nggak gentle."

Mereka berdua kompak. "Kaku kayak kanebo kering." Mereka tertawa lalu berjalan lebih dulu sambil merangkul bahu satu sama lain Christian hanya diam.

Di belakang Kathrina, Marsha, dan Christy masih berdiri mereka saling pandang kemudian menahan tawa. Daniel yang berdiri di sebelah Christian langsung merangkulnya. "Teman-teman lo gila."

Christian mendengus. "Bukan teman gue." Namun beberapa detik kemudian. Dia melihat Justin dan Ollan yang berjalan jauh di depan Dan tanpa sadar Christian terkikik kecil. Walau mereka memang menyebalkan, tapi mereka juga alasan perjalanan ini terasa lebih menyenangkan. Sementara Kathrina sesekali melihat ke arah belakang. Ke arah seseorang yang baru beberapa minggu mengenal dunia JKT48. Tapi entah kenapa, selalu berhasil membuat suasana menjadi berbeda.
`
 },
{
title: "KETIKA JARAK MULAI DEKAT",
    text: `
Suasana lantai tujuh FX Sudirman masih ramai. Beberapa fans masih berkumpul di area project. Mereka membawa banner kecil, memfoto beberapa project dan berbagai atribut untuk merayakan Seitansai Indah.

Indah berdiri di tengah beberapa fans yang membuat project untuknya. Senyumnya tidak berhenti sejak tadi. "Makasih banyak ya sudah buat ini semua."

Salah satu fans mengangkat kamera. "Sebelum pulang foto dulu, dong!"

Indah tertawa, fans berkumpul untuk berfoto sama-sama. Sampai akhirnya matanya menangkap seseorang. **Daniel.** Bukan karena orangnya, tapi karena kaos yang dipakainya. "Eh..."

Daniel yang sedang berdiri bersama Christian langsung menoleh. "Kenapa?"

Indah menunjuk kaosnya. "Itu Birthday T-Shirt aku, kan?"

Daniel langsung melihat bajunya sendiri. Kemudian tersenyum dan mengangguk. "Iya."

Indah tertawa kecil. "Berarti benar-benar beli?"

"Iya lah."

Christian yang berdiri di samping hanya memperhatikan. Dia mulai memahami. Bagi fans seperti Daniel, benda kecil seperti kaos bukan sekadar barang, ada rasa bangga di sana.

Indah tersenyum. "Makasih ya."

Daniel terlihat sedikit salah tingkah. "Sama-sama."

Dari kejauhan, Christian melihat interaksi itu dan untuk pertama kalinya dia mengerti.

Kenapa seseorang rela antre berjam-jam. Kenapa seseorang rela mencari barang yang sulit didapat karena ternyata. Dukungan tidak selalu harus besar. Kadang cukup dengan memakai sesuatu yang membuat idola merasa dihargai.

Perlahan suasana FX Sudirman mulai sepi. Hari itu berakhir dengan cerita baru dan tanpa mereka sadari. Ada cerita lain yang sedang bersiap dimulai.



Keesokan harinya dirumah Kathrina pada pagi hari. Cahaya matahari masuk melalui sela tirai kamar. Kathrina sudah berdiri di depan cermin. Rambutnya diikat sederhana. Tidak ada pakaian panggung. Tidak ada makeup tebal dan tidak ada sorotan lampu.

Hari ini...

Dia hanya ingin menjadi Kathrina. Bukan member JKT48 di atas meja sudah ada perlengkapan golf.

"Kamu sudah siap?" Suara kakaknya terdengar dari luar. Kathrina langsung mengambil topi yang ada diatas meja nya.

"Sebentar."

Beberapa menit kemudian dia keluar dari kamar, Stefi langsung melihat adiknya. "Jarang-jarang kamu mau golf."

Kathrina tersenyum. "Karena tempatnya lebih tenang."

Stefi mengerti. Sebagai member JKT48, Kathrina hampir selalu berada di tempat ramai. Latihan, event, panggung, staff, member yang lain dan fans. Kadang dia hanya ingin berada di tempat dimana orang melihatnya sebagai manusia biasa. "Takut ada yang kenal?"

Kathrina tertawa kecil. "Bukan takut." Dia berpikir sebentar. "Cuma nyaman aja kalau bisa istirahat tanpa harus mikirin harus tampil seperti apa."

Stefi mengangguk. "Okay, yaudah yuk berangkat"

Kathrina mengambil perlengkapannya lainnya dan mengangguk. "Iya, ayo.

Akhirnya mereka berdua berangkat.



Disisi lapangan Golf saat menjelang siang, tempat itu cukup tenang. Tidak banyak orang. Angin yang segar dan asri berhembus pelan. Suara pukulan bola golf terdengar sesekali. Kathrina merasa lebih santai.

Sampai seseorang datang ke area sebelah. Seseorang yang sebenarnya tidak dia sangka. 

**Christian.**

Dia datang sendirian, bukan karena ingin mencari siapa pun. Dia memang sering menyukai waktu sendiri. Sebelum bertemu Daniel, Justin, dan Ollan nanti siang.

Kathrina yang melihat keberadaannya. Sedikit terkejut. *"Dia lagi?"*

Bukan karena tidak suka. Justru sebaliknya, ada rasa penasaran. Christian yang sedang melihat area golf merasakan dirinya tengah ditatap seorang dan mulai menyadari keberadaan Kathrina.

Christian berbalik dan melihat Kathrina mata mereka bertemu, beberapa detik. Christian terlihat seperti ingin menyapa. Namun seperti biasanya, dia terlalu lama berpikir sampai akhirnya Kathrina lebih dulu tersenyum.

"Kamu juga main golf?"

Christian sedikit kaget. "Eh..." Dia langsung memasang wajah santai. "Iya."

Padahal kenyataannya, dia baru beberapa kali mencoba.

Kathrina tersenyum. "Jago?"

Christian melihat stick golf di tangannya. Kesempatan untuk terlihat keren muncul. "Lumayan."

Kathrina mengulum bibir untuk menahan senyuman. "Lumayan itu berapa?"

Christian berjalan mengambil posisi. "Nih lihat aja."

Dia mengambil ancang-ancang. Kathrina memperhatikan. Cara berdirinya, cara memegang stick, cara melihat bola. Semuanya terlihat meyakinkan.

Christian bahkan sempat menjelaskan. "Posisi tangan jangan terlalu kaku."

Kathrina mencoba mengikuti.

"Badan sedikit miring."

"Begini?"

Christian mengangguk percaya diri. "Nah. Itu sudah benar."

Kathrina tersenyum. "Berarti kamu memang bisa?"

Christian hanya tersenyum kecil. Kemudian mengambil posisi. Menarik napas. Meregangkan badan. Benar-benar seperti pemain profesional. Christian mengayunkan stick mengambil ancang-ancang lalu pukulan penuh, stick bergerak.

Dan...

*WHOSHHH!!!.*

Bola tidak bergerak, hanya terdengar suara desiran angin, suara dari stick golf terlepas dari tangan Christian yang membelah udara, dan terlempar ke halaman.

Hening.

Kathrina menatap, matanya mengikuti arah stick golf Christian yang terlempar, hal itu juga membuat Christian terdiam, dia mengerjap beberapa kali, melihat stick golf yang akhirnya menyentuh tanah, lalu beralih menatap telapak tangannya.

Lalu perlahan...

Dia tersenyum konyol.

"..."

Christian berdiri, menopang tangan di pinggang, dan melihat sekitar. "Cuacanya jelek."

Kathrina mengangkat alis. "Cuaca?"

Christian mengangguk serius. "Iya." Dia melihat langit. "Anginnya mengganggu."

Kathrina tidak tahan. Dia tertawa. Bukan senyum terpaksa, canggung atau ditahan-tahan. Tapi benar-benar tertawa. Dan Christian hanya bisa tersenyum, sambil menggaruk tengkuknya yang tak gatal.

Karena melihat Kathrina tertawa. Ternyata lebih membuatnya gugup daripada pukulan golf tadi. Beberapa saat kemudian mereka akhirnya duduk beristirahat.

Obrolan yang awalnya kaku mulai mengalir. Tentang golf, tentang latihan dan tentang hal-hal kecil. Sesekali Kathrina kembali mencoba beberapa pukulan lagi dan beberapa kali gagal.

"Kamu bilang tadi gampang."

Christian mengangguk. "Memang gampang."

Kathrina melihat bola yang masih diam. "Tapi?"

Christian berpikir. "Tapi bolanya yang susah diajak kerja sama."




Waktu terus berjalan, kini mereka tengah berjalan santai menuju cafe kecil dekat lapangan. Tidak ada panggung, tidak ada fans, tdak ada kamera, hanya dua orang yang berbicara. Sampai akhirnya Christian berhenti sebentar. Dia melihat Kathrina. "Kathrina."

Kathrina menoleh. "Kalau seandainya kamu bukan seorang idola..."

Langkah Kathrina berhenti.

"Kira-kira kamu bakal jadi seperti apa?"

Hening, angin melewati mereka. Kathrina tidak langsung menjawab.

Christian melanjutkan. *"Cause I know..."* Dia tersenyum kecil. "Kamu nggak akan selamanya jadi seorang idol."

Kathrina menatap Christian.

Untuk pertama kalinya...

Ada seseorang yang bertanya tentang dirinya. Bukan tentang member JKT48. Tetapi tentang Kathrina. Angin sore masih berembus pelan. Suasana lapangan golf yang sebelumnya ramai oleh suara pukulan bola kini terasa lebih tenang.

Pertanyaan Christian masih menggantung.

-"Kalau seandainya kamu bukan seorang idola... Kira-kira kamu bakal jadi seperti apa?"

Kathrina masih menatapnya. Bukan karena tidak tahu jawabannya.

Tapi karena pertanyaan itu terasa berbeda. Biasanya orang bertanya tentang JKT48, tentang panggung, tentang lagu, dan tentang pengalaman menjadi member.

Tapi Christian...

Dia bertanya tentang dirinya.

Kathrina menyipitkan mata. Kemudian tiba-tiba tersenyum jahil. "Kepo."

Christian yang sedang minum langsung menoleh. "Hah?"

Kathrina tertawa kecil. "Kamu kepo."

Christian langsung memasang ekspresi tenang. Ekspresi yang selalu dia gunakan ketika ingin terlihat tidak peduli. "Aku nggak kepo."

Kathrina mengangkat alis. "Nggak?"

Christian menggeleng. "Nggak." Dia mengambil minumnya. "Aku cuma bertanya."

Kathrina tersenyum. "Bedanya?"

Christian terdiam sebentar. Karena dia sendiri tidak tahu jawabannya. "Ya… beda."

Kathrina menahan tawa. Ada sesuatu yang lucu dari Christian. Dia selalu berusaha terlihat santai. Tenang seolah tidak ada yang membuatnya gugup. Padahal Kathrina mulai menyadari. Christian mudah terbaca.

Mereka kembali berjalan menuju cafe kecil dekat lapangan beberapa langkah kemudian, Kathrina tiba-tiba berhenti.

Dia melihat Christian. "Tapi aku baru sadar."

Christian menoleh. "Apa?"

Kathrina menunjuknya. "Kamu."

Christian menunjuk dirinya sendiri. "Aku?"

Kathrina mengangguk. "Kita sering ketemu."

Christian diam, sedangkan Kathrina mulai menghitung dengan jarinya. "Konser, perpustakaan, theater, dan sekarang golf."

Dia menatap Christian dengan wajah curiga. "Kamu ngestalker aku?"

Beberapa detik hening. Christian langsung berhenti berjalan. Ekspresinya berubah. "Dih."

Kathrina mulai tertawa.

Christian menggeleng. "Percaya diri sekali."

Dia berjalan lagi sambil memasukkan tangan ke kantong celana. "Kamu nggak se-wow itu ya buat aku stalking-stalking."

Kathrina semakin tertawa. Namun Christian belum selesai, dia menoleh sebentar.

"Setidaknya..." Dia berhenti. "Belum."

Kathrina langsung menatapnya. "Belum?"

Christian baru sadar kalimatnya sendiri. "Maksudnya bukan begitu."

Kathrina tersenyum lebar. "Berarti ada kemungkinan?"

Christian langsung berjalan lebih cepat. "Nggak ya, nggak ada maksudnya kayak gitu."

"Tadi bilang belum."

"Kamu salah dengar."

Kathrina tertawa untuk pertama kalinya. Dia melihat Christian bukan sebagai seorang fans. Bukan seseorang yang datang membawa dukungan, tapi sebagai seseorang yang bisa membuatnya nyaman.



Setibanya mereka di Cafe dekat lapangan golf, mereka duduk di meja dekat jendela. Suasananya sederhana. Tidak terlalu ramai. Kathrina memperhatikan orang-orang di sekitar. Tidak ada yang mengenalinya, tidak ada yang meminta foto, tidak ada yang memanggil namanya.

Dan anehnya...

Dia menikmati itu.

"Nyaman?"

Kathrina menoleh. "Apa?"

"Di sini."

Kathrina melihat sekitar. Iya." Dia tersenyum. "Kadang aku suka tempat seperti ini."

Christian mendengarkan.

"Tempat dimana orang nggak melihat aku sebagai member."

Christian mengangguk. "Terus kalau bukan member..." Dia berhenti. "Kathrina yang biasa seperti apa?"

Kathrina terlihat berpikir dengan serius, namun yang keluar dari mulutnya justru… "Mungkin lebih banyak tidur."

Christian tertawa. "Serius?"

Kathrina mengangguk. "Serius." Dia memainkan sedotan minumnya. "Aku juga suka hal-hal sederhana."

Christian: "Seperti?"

"Baca buku, jalan-jalan, dan main sama keluarga."

Christian tersenyum kecil. "Berarti nggak jauh beda."

Kathrina menatapnya. "Kamu?"

Christian sedikit terdiam. Jarang ada yang bertanya balik. "Aku?"

Kathrina mengangguk. "Kalau kamu bukan fans yang penasaran sama JKT48..." Dia tersenyum. "Kamu seperti apa?"

Christian berpikir. Biasanya dia punya jawaban untuk semuanya tapi kali ini, dia membutuh kan waktu lebih banyak. "Mungkin tetap sama."

Kathrina menunggu.

"Orang yang suka tempat tenang." Dia melihat keluar jendela. "Suka mengamati."

Kathrina tersenyum. "Pantes."

Christian menoleh. "Pantes apa?"

"Kamu kelihatan seperti orang yang banyak mikir."

Christian tertawa kecil. "Itu pujian atau sindiran?"

Kathrina tersenyum dan menggeleng. "Belum tahu."


Waktu berjalan tanpa mereka sadari. Tidak ada pembicaraan tentang idol dan fans. Tidak ada batas panggung. Tidak ada jarak. Hanya Christian dan Kathrin. Namun keduanya sama-sama tahu.

Ada garis yang tidak boleh dilewati. Karena satu orang berdiri di panggung. Dan satu lagi berada di bawahnya. Hening, untuk beberapa detik. Entah kenapa terasa lebih dalam daripada yang seharusnya. Namun sebelum suasana menjadi terlalu serius.

Hingga akhirnya ponsel Christian berbunyi dan saat dilihat pesan dari Daniel.
Daniel: *"Bro, lo dimana? Justin sama Ollan sudah nunggu."*
Christian melihat layar dan Kathrina ikut memperhatikan.

"Teman kamu?"

Christian mengangguk. "Iya."

Kathrina tersenyum. "Yang dua itu?"

Christian langsung tahu siapa yang dimaksud. "Iya."

Kathrina tertawa kecil. "Mereka lucu."

Christian mendengus. "Mereka menyebalkan."

Namun senyum di wajahnya mengatakan hal berbeda dan tanpa mereka sadari.

Pertanyaan sederhana tentang **Andai kau bukan idola** Mulai menjadi pertanyaan yang lebih besar.

Sebelum pulang, Kathrina berdiri. "Makasih ya."

Christian menatap lalu sedikit mengerutkan keningnya. "Buat?"

Kathrina berpikir sebentar. "Hari ini."

Christian tersenyum kecil. "Sama-sama."

Mereka berjalan berpisah. Kathrina masuk ke mobil bersama Stefi. Sedangkan Christian berjalan menuju tempat Daniel, Justin, dan Ollan menunggu.

Namun sepanjang perjalanan. Ada satu pertanyaan yang terus terulang dalam pikiran Kathrina. **"Kalau aku bukan idola..."**

Dan tanpa sadar...

Christian mulai bertanya hal yang sama.

**Kalau Kathrina bukan idola... Apakah dia akan tetap membuatku tertarik?**

Christian berjalan keluar dari area golf sambil memasukkan kedua tangannya ke dalam saku jaket. Langkahnya santai, terlalu santai. Setidaknya itu yang ingin dia tunjukkan.

Padahal, pikirannya masih tertinggal beberapa menit lalu. Percakapan dengan Kathrin. Cara Kathrina tertawa ketika Christian gagal memukul bola, cara bertanya dan terutama tatapan ketika Kathrina mengatakan terima kasih.

Christian menggeleng kecil. "Kenapa jadi kepikiran..." Dia mengambil ponselnya. Ada beberapa pesan masuk, dari Daniel dan Ollan

Daniel: *"Lo dimana? Kita sudah di cafe dekat mall."*

Ollan: *"Jangan bilang lo nyasar lagi."*
Christian tersenyum kecil lalu dia membalas singkat.
Christian: *"OTW."*
Namun sebelum memasukkan ponselnya kembali. Christian membuka kamera depan, melihat wajahnya sendiri. Kemudian menghela napas. "Normal."

Dia mencoba meyakinkan diri masih menatap kearah kamera lalu mengangguk. Karena Christian tahu satu hal. Da tidak boleh lupa. Kathrina adalah member JKT48. Dan Christian adalah fans. Ada batas yang harus tetap ada.



Di kedai kopi Daniel, Justin, dan Ollan sudah duduk di meja mereka masih menunggu Christian, begitu Christian datang.. Tiga pasang mata langsung melihatnya. Terlalu lama.

Christian berhenti. "Kenapa?"

Justin menyandarkan tubuh. "Nggak."

Ollan tersenyum. "Cuma memastikan."

Christian duduk. "Memastikan apa?"

Daniel menahan senyum. "Memastikan lo masih Christian."

Christian mengerutkan dahi. "Maksudnya?"

Ollan langsung menyahut. "Biasanya lo datang mukanya datar."

Justin ikut. "Sekarang..." Dia menunjuk wajah Christian. "Ada senyum dan terlihat lebih manusiawi"

Christian langsung mengusap wajahnya. "Apaan sih"

Ollan mengangguk sambil mengacungkan jempol. "Yup, biasanya lo kayak robot AI"

Daniel tertawa kecil. "Lo habis ketemu siapa?"

Christian diam sebentar. Kesalahan. Terlalu lama diam dan mereka bertiga langsung sadar.

"Oh..."

Daniel hanya tersenyum. "Kathrina?"

Christian langsung melihat Daniel. "Kenapa langsung kesana?"

Ollan tertawa. "Karena cuma satu nama itu yang bikin lo defensif."

Christian mengambil minumn miliknya lalu mengendikkan bahunya. "Kebetulan aja."

Justin mengangguk pura-pura serius. "Iya." Dia berhenti. "Kebetulan ketemu di konser."

Ollan menyambung. "Kebetulan ketemu di perpustakaan."

Daniel ikut menambahkan. "Kebetulan ketemu di lift."

Mereka bertiga diam lalu secara bersamaan. "Dan sekarang golf."

Christian tidak menjawab. Karena, mereka benar. "Dia juga kebetulan ada di sana."

Ollan langsung menunjuk. "Nah."

Christian menatap.

"Lo sudah mulai ngaku."

Christian: "Bukan."

Daniel tersenyum. "Santai." Nada Daniel berubah sedikit serius. "Yang penting lo tahu batas."

Christian mengangguk. Karena dia tahu Daniel tidak sedang bercanda. Daniel adalah orang yang sejak awal mengajarinya dunia JKT48.

Tentang golden rules. Tentang menghargai member, tentang jangan menganggap idol sebagai milik pribadi.

"Gue tahu." Christian diam sebentar. "Dia tetap member."

Daniel tersenyum kecil dan mengangguk. "Bagus."

Namun Ollan tentu saja tidak bisa diam lama. "Tapi..."

Christian langsung curiga. "Apa?"

Ollan tersenyum. "Kalau suatu hari dia bukan member..."

Christian langsung menatapnya.

"Jangan bilang nggak pernah kepikiran."

Suasana meja langsung berubah. Ollan, Justin, dan Daniel saling menatap, tatapan mereka sama.

Mereka sengaja ingin memancing. Christian.

Christian sadar. "Apa?"

Justin hanya tersenyum. "Nggak."

Daniel menahan tawa Christian mulai curiga. "Kalian kenapa sih aneh banget?"

Ollan menyandarkan badan. "Nggak kenapa-kenapa."

Beberapa detik hening Christian akhirnya menghela napas. "Nggak mungkinlah."

Ketiganya langsung memperhatikan.

"Dia juga pasti milih-milih." Dia berhenti. Lalu menambahkan dengan nada sok biasa. "Emang gue siapa?"

Hening. Satu detik, dua detik...

Justin langsung menunjuk. "Ops..." Dia menahan tawa. "Suara hati Christian bocorkah?"

Ollan langsung tertawa. Daniel sampai menggeleng.

Christian baru sadar. "Bukan begitu maksud gue."

Justin tersenyum. "Tapi lo mikirin kemungkinan."

Christian diam karena, mungkin benar dia tidak pernah benar-benar berpikir sejauh itu. Tapi pertanyaannya pada Kathrina tadi.

Tentang jika dirinya bukan idola. Membuat pikirannya berjalan ke arah yang berbeda. Daniel yang melihat ekspresi Christian akhirnya berbicara lebih serius.

"Chris." Christian menoleh. "Yang penting satu."

Christian mendengarkan.

"Jangan lupa batas." Senyumnya hilang sedikit. "Dia tetap member."

Christian mengangguk. “Lo tenang aja”

Sementara itu, Kathrina masih duduk di kursi belakang mobil. Stefi sedang menyetir. Ponselnya berada di tangan. Namun bukan membuka media sosial. Dia hanya melihat layar kosong. Memikirkan hari ini. Tentang Christian.

"Kamu kenapa dek. Kok kelihatan senang."

Kathrina sedikit terkejut. "Hah?"

Stefi tersenyum melalui kaca spion. "Biasanya habis kegiatan kamu capek."

Kathrina melihat keluar jendela. "Tadi cuma ngobrol."

"Sama siapa?"

Kathrina diam, kemudian dia akhirnya menjawab. "Teman."

Stefi mengangguk dia tidak memperpanjang ataupun tidak bertanya lebih jauh. Namun dia tahu, Adiknya jarang menyebut seseorang seperti itu dan jika adiknya tidak mau memberitahu itu adalah hak nya.

Waktu berganti menjadi malam, kini Kathrina kembali bertemu Marsha dan Christy.

Christy langsung melihat wajah Kathrina. "Kenapa senyum-senyum sendiri?"

Kathrina langsung sadar. "Aku nggak senyum."

Marsha tertawa. "Btw... kita lihat sendiri barusan. Ngeles aja ih."

Kathrina menggeleng. "Kalian aneh."

Christy duduk di sebelahnya. "Tadi ketemu siapa?"

Kathrina diam sebentar lalu menjawab. "Christian."

Marsha dan Christy saling melihat. "Yang di lift?"

Kathrina mengangguk.

"Fans itu?" Kathrina kembali mengangguk.

"Terus?"

Kathrina tersenyum kecil. "Dia lucu."

Christy langsung tersenyum jahil. "Lucu?"

Kathrina langsung sadar. "Maksudnya..." Dia mencari alasan. "Dia kaku."

Marsha tertawa. "Tapi kamu suka orang kaku?"

Kathrina langsung menatap. "Bukan begitu."

Namun wajahnya mengatakan hal lain. Karena yang membuat Christian berbeda bukan karena dia fans, tetapi karena ketika berbicara dengannya...

Kathrina tidak merasa seperti sedang berada di atas panggung dia merasa menjadi Kathrina.

Tidak lama Christy menerima pesan dari Papa nya yang sudah menunggu di parkiran untuk menjemput. "Eh guys, kalian jadi nginep di rumah aku. Papi aku udah sampe nih"

Marsha dan Kathrina saling menoleh dan mengangguk. "Iya jadi, aku juga udah bawa pakaian ganti"

"Aku juga udah izin"

Christy mengangguk. "Yaudah yuk OTW capek nih, pengen rebahan"

Mereka bertiga akhirnya beranjak dan pergi.


Selang sekitar 30 menit mereka bertiga sudah sampai dikediaman Christy dan sudah berada didalam kamar Christy. Marsha dan Kathrina meletakkan tas nya diatas meja.

"Kita live aja nggak sih?"

Christy langsung melihat. "Boleh."

Kathrina tersenyum. "Tapi jangan bahas yang aneh-aneh."

Marsha langsung tertawa. "Justru kalau sama kamu biasanya jadi aneh."

Kathrina menggeleng sambil tersenyum dan menyiapkan ponselnya untuk memulai Live Streamung. 

Beberapa detik kemudian...

Notifikasi masuk. Live Streaming Dimulai, jumlah penonton mulai bertambah, komentar mulai muncul satu per satu.
. *"Halo kak!"*
. *"Semangat ya!"*
. *"Hari ini capek nggak?"*
. *"Kak Kathrina lucu banget hari ini."*
Kathrina melambaikan tangan ke kamera. "Halo semuanya."

Marsha ikut mendekat. "Hari ini kita cukup santai ya."

Christy membaca komentar. "Ada yang tanya...” Dia tersenyum. "Kalau kita bukan member JKT48 mau jadi apa?"

Mereka langsung saling melihat pertanyaan yang sama seperti yang ditanyakan Christian tadi. Kathrina sedikit terdiam, Marsha menoleh pada Kathrina.

"Nah, Atin duku yang jawab."

Kathrina menunjuk dirinya. "Aku?"

Christy mengangguk. "Iya."

Kathrina berpikir. "Hmm..." Dia menyandarkan tubuh. "Mungkin tetap suka hal yang berhubungan dengan seni."

Komentar semakin ramai.
. *"Jadi model?"*
. *"Jadi aktris?"*

Kathrina tertawa. "Nggak tahu." Dia tersenyum kecil. "Mungkin aku bakal jadi orang biasa yang suka baca buku, jalan-jalan, sama cari tempat yang tenang."

Marsha mengangguk. "Aku kayaknya bakal sering tidur."

Semua tertawa. "Kamu sekarang juga sering tidur."

Marsha langsung protes. "Enak aja, nggak ya."

Komentar semakin ramai.
. *"Kak Christy kalau bukan idol?"*
Christy berpikir. "Mungkin..." Dia melihat ke arah kamera. "Aku mau tetap melakukan sesuatu yang bikin orang senang."

Kathrina tersenyum, karena jawaban itu terasa sederhana. Tidak ada yang membicarakan popularitas. Tidak ada yang membicarakan panggung. Mereka hanya berbicara tentang mimpi kecil. Tentang kehidupan yang mungkin terjadi jika suatu hari semuanya berubah.



Sementara itu...

Di tempat lain, suasana kamar Daniel kembali seperti biasanya. Empat orang berkumpul. Christian, Daniel, Justin dan Ollan.

Namun malam ini ada tambahan, snack, minuman, dan berbagai makanan kecil di meja.

"Wah, traktiran siapa ini?" Ollan langsung melihat Christian. "Jangan-jangan."

Christian yang sedang memainkan ponsel hanya menjawab singkat. "Makan aja nggak usah banyak omong."

Justin tersenyum. "Tumben royal."

Christian mengambil minuman. "Biasa."

Daniel tertawa kecil, karena dia tahu. Christian memang tipe yang kalau sudah memutuskan sesuatu, tidak setengah-setengah dia tidak pelit jika orang tersebut dekat dengannya.

Mereka sibuk masing-masing. Daniel membuka laptop, Justin bermain game, Ollan melihat media sosial dan Christian hanya duduk sambil melihat ponselnya.

Sampai tiba-tiba...

*Ting!*

Ponsel Daniel berbunyi, notifikasi muncul dari sebuah aplikasi streaming. "Oh."

Christian yang mendengar langsung melirik. Daniel membuka notifikasi, terlihat beberapa member sedang live.

Marsha, Christy dan Kathrin.

Christian langsung melihat, namun hanya sebentar. Kemudian pura-pura tidak peduli. "Apaan?"

Daniel melihatnya. "Live."

"Oh." Lalu ia kembali melihat ponselnya. Tapi, matanya masih mencuri pandang.

Daniel sebenarnya sadar namun dia memilih diam. Christian mencoba melihat layar Daniel, bukan karena dia melihat wajah Kathrin, setidaknya itu yang dia yakinkan pada dirinya sendiri.

Dia hanya ingin tahu. Aplikasi apa itu, memastikan logonya seperti apa beberapa detik kemudian dia berhasil melihat.

Christian langsung membuka App Store dan mengetik nama yang sempat dia lihat, untuk mencari dan mendownload aplikasi tersebut. Daniel memperhatikan tapi tidak berkata apa-apa. Karena dia tahu, harga diri Christian terlalu tinggi untuk bertanya.

*’Kalau mau tahu, cari sendiri.’*

Itulah Christian, tidak perlu menunggu lama Aplikasi berhasil terinstal. Christian membuka, langsung membuat akun. Belajar sendiri, tanpa bertanya dan tanpa meminta bantuan.

*Gengsi harga mati.*

Beberapa Menit Kemudian Christian akhirnya berhasil masuk, namun masalah berikutnya muncul. Dia bingung. Banyak ikon, banyak tulisan. Sampai akhirnya menemukan satu room. **Live Kathrina.**

Christian berhenti beberapa detik kemudian dia memakai headset hanya satu sisi telinga saja seolah-olah dia tidak ingin terlihat terlalu tertarik.Padahal, matanya sudah fokus pada layar.

Kathrina masih bersama Marsha dan Christy. Mereka tertawa, membahas hal-hal kecil.

Tentang makanan favorit, tentang kebiasaan saat libur dan tentang kehidupan sebelum menjadi member. Christian hanya mendengarkan. Berbeda dengan melihat panggung. Tidak ada lampu, tidak ada sorakan. Hanya Kathrina yang sedang bercerita dan berbicara.

Dan entah kenapa...

Itu terasa lebih dekat, namun beberapa detik kemudian muncul notifikasi seseorang mengirim gift. Christian mengernyit. Sebuah animasi muncul. Ada tulisan. Gold. Christian mendekatkan layar. *"Apaan ini?"*

Dia melihat berbagai ikon. Bunga, hati, karakter lucu. Semuanya memiliki harga berbeda dia membaca informasi dan baru memahami.

Bagi beberapa orang. Mungkin itu bukan sekadar animasi itu bentuk dukungan. Seperti Daniel membeli *Birthday T-Shirt.* Seperti fans membuat *project.*  Bentuknya dan wujudnya berbedap tapi tujuannya sama.

Christian kembali melihat layar. Kathrina tertawa dan tanpa sadar sudut bibir Christian ikut naik. Namun ketika dia sadar dia langsung menghapus ekspresi itu. *"Fokus nonton."*

Padahal, tidak ada yang melihat, tidak ada yang mengejek hanya dirinya sendiri.

Malam itu untuk pertama kalinya Christian tidak hanya melihat panggung JKT48 dia mulai melihat dunia kecil yang ada di balik panggung tersebut.

Beberapa puluh menit berlalu suasana kamar Daniel masih sama. Tenang. Hanya ada suara *keyboard* dari laptop Daniel, suara game dari ponsel Justin, dan sesekali suara Ollan yang tertawa sendiri melihat sesuatu di media sosial.

Sementara itu...

Christian masih duduk di ujung kasur Daniel. Satu earphone terpasang di telinga, matanya terpaku pada layar. *Live streaming* Kathrina masih berjalan di layar...

Kathrina masih bersama Marsha dan Christy. Christian hanya diam mendengarkan. Namun kemudian, sebuah animasi kembali muncul salah satu penonton Kembali mengirim gift.

Kathrina langsung melihat. "Makasih ya untuk gift-nya."

Christian memperhatikan. Bukan karena gift-nya. Tapi karena, Kathrina menyebut nama orang tersebut. Christian mengernyit. "Oh..."

Dia baru sadar setiap kali seseorang mengirim sesuatu nama mereka bisa terlihat dan member bisa memberikan respon sebagai rasa terima kasih. Rasa penasaran mulai muncul.

Christian membuka menu gift. Berbagai pilihan muncul.

Dia kembali melihat beberapa ikon lucu, animasi dengan jumlah Gold yang berbeda.

Christian mengernyit. *"Gold?"*

Dia mengklik muncul berbagai pilihan. Dan tombol *Top Up Gold* Christian membaca, kemudian diam. Dia melihat layar. Lalu melihat sekitar. Kanan dan kiri dengan ujung matanya.

Daniel masih fokus pada laptop. Justin masih sibuk dengan gamenya dan Ollan masih tertawa melihat ponsel.

Aman, Christian kembali melihat layar. *"Cuma coba."*

Dia membatin. Bukan karena ingin terlihat. Bukan karena ingin bersaing dengan fans lain. Dia hanya penasaran.

Kalau dia mengirim gift, apakah Kathrina akan menyebut namanya? Apakah dia akan sadar?

Christian menghela napas kecil. *"Cuma coba."* Kalimat yang sama dia ulangi lagi, seolah sedang meyakinkan dirinya sendiri. Dia melakukan *top up.*

Beberapa langkah, dan Berhasil. Christian menatap layar beberapa detik Tangannya berhenti di tombol kirim.

Untuk seseorang yang biasanya percaya diri, aneh rasanya hanya menekan satu tombol. Padahal itu hanya sebuah gift. Namun entah kenapa, tangannya terasa ragu Christian menarik napas, lalu menekan di layar live Sebuah animasi muncul. Nama pengirim muncul perlahan. *Christian*

Di waktu Bersamaan, Daniel yang sejak tadi terlihat fokus pada laptop sebenarnya tidak sedang mengerjakan sesuatu dia juga sedang menonton live Kathrina lewat laptop.

Dan ketika animasi gift muncul...

Daniel langsung melihat nama pengirimnya, matanya berpindah, dari layar laptop ke arah Christian. Christian masih tidak sadar. Dia bahkan tidak melihat sekitar. Tatapannya hanya tertuju pada layar ponsel. Seolah menahan napas. Menunggu. *"Kathrina bakal nyebut nama gue?"*

Daniel hampir tertawa. Bukan mengejek, tapi karena melihat sisi Christian yang selama ini tidak pernah terlihat. Orang yang biasanya tenang, dingin dan Sulit ditebak sekarang

Hanya menunggu satu kalimat dari seseorang di layar, sedangakan dilayar ponsel Kathrina yang masih melakukan Live streaming. *Gift* Christian muncul.

Kathrina sedang membaca komentar. Kemudian matanya berhenti. Sebuah nama muncul.

**Christian.**

Kathrina sedikit terdiam. Bukan karena namanya spesial. Tapi karena dia mengenal nama itu. Orang yang tadi siang bersamanya. Orang yang bertanya hal sederhana.

*"Kalau kamu bukan seorang idola..."*

Kathrina tersenyum kecil. "Makasih ya, Christian."

Dan di tempat lain, waktu seolah berhenti Christian mendengar Namanya disebut, benar-benar mendengar untuk beberapa detik...

Dia hanya diam matanya tetap melihat layar. Seolah memastikan dia tidak salah dengar. Lalu, tanpa sadar sudut bibirnya naik. Sebuah senyum kecil muncul. Namun hanya bertahan beberapa detik. Karena Christian langsung sadar.

Dia menggigit bibir. Menahan senyum. *"Santai."* Dia berbisik pelan. *"Biasa aja."*

Tapi masalahnya, tubuhnya tidak mengikuti pikirannya. Jantungnya terasa lebih cepat. Dan dia tidak tahu kenapa hal sederhana seperti itu bisa membuatnya gugup.

Akhirnya...

Christian memilih bergerak. Dia menjatuhkan tubuhnya ke kasur Daniel berbaring. Punggungnya tetap menghadap tiga temannya bukan karena malu.

Setidaknya itu alasan yang ingin dia percaya. Daniel, Justin dan Ollan yang melihat hal itu, ketiganya lansung saling pandang. Tidak ada yang berkata apa-apa. Karena mereka tahu. Christian yang biasanya tenang. Christian yang selalu terlihat rasional.

Christian yang selalu bilang tidak peduli Baru saja kalah hanya karena namanya disebut seseorang di layar.

Ollan menahan tawa. "Gila..."

Justin menutup mulut. "Ssttt... jangan ganggu."

Daniel tersenyum. "Iya biarin aja."

Karena untuk pertama kalinya, Christian merasakan sendiri apa yang selama ini dirasakan banyak fans. Satu perhatian kecil dari idola bisa membuat hari terasa berbeda.

Sementara itu, Kathrina masih melanjutkan live seperti biasa. Tidak tahu, bahwa satu kalimat sederhana darinya berhasil membuat seseorang yang selalu berpura-pura tenang padahal malam itu kehilangan ketenangannya.



Sedangkan disisi lain, diwaktu yang bersamaan. Suasana kamar Gito cukup tenang. Lampu kamar hanya menyala sebagian. Laptop terbuka di meja. Namun bukan pekerjaan atau hal lain yang sedang dia lihat.

Sebuah *live streaming.* Sudah menjadi kebiasaan Gito. Ketika ada waktu luang, dia selalu mengikuti perkembangan JKT48. Bukan hanya karena dia seorang fans lama. Tapi karena bagi Gito JKT48 adalah sesuatu yang sudah menemani perjalanan hidupnya cukup lama.

Dulu, dia mengenal JKT48 hanya dari rasa penasaran. Kemudian mulai mengikuti lagu. Melihat pertunjukan. Mengikuti event, dan sampai akhirnya dia memahami dunia yang jauh lebih luas dari sekadar **menonton idol**.

Ada perjuangan member, ada hubungan member dengan fans, ada batas yang harus dihormati. Dan salah satu nama yang paling sering dia perhatikan sekarang...

**Kathrina.**

Gito menyandarkan tubuh di kursi. Melihat layar. Kathrina sedang live bersama Marsha dan Christy.

Gito tersenyum kecil. "Masih muda..." Dia bergumam pelan.

Ada rasa bangga melihat perkembangan Kathrina. Bagaimana seorang member muda bisa tetap bertahan di tengah tekanan. Namun pikirannya tiba-tiba berhenti. Karena sebuah notifikasi muncul. Seseorang mengirim gift.

Awalnya Gito tidak terlalu memperhatikan. Banyak fans mengirim gift saat live. Hal biasa. Sampai nama pengirim muncul. **Christian.**

Gito langsung diam. Tangannya berhenti bergerak di atas meja. Beberapa detik dia hanya melihat layar. Seolah ingin memastikan. "Christian?"

Dia membuka mata sedikit lebih lebar. Bukan karena nama itu muncul. Tapi karena orang yang mengirimnya. Adiknya.

Orang yang beberapa waktu lalu bahkan tidak tahu apa itu theater. Orang yang awalnya menganggap JKT48 hanya sekadar idol.

Orang yang dulu berkata...

*"Gue nggak ngerti kenapa orang bisa segitunya sama idol."*

Dan sekarang, dia sedang berada di live seorang member bahkan sampai mengirim gift. Gito bersandar kembali. Ada perasaan aneh muncul. Bukan marah, bukan sepenuhnya kesal.

Lebih seperti...

Terkejut, karena dia baru sadar. Christian benar-benar mulai masuk ke dunia yang selama ini Gito kenal. Gito Kembali memperhatikan layar. Beberapa detik kemudian.

Kathrina membaca nama tersebut. Gito melihat ekspresi Kathrina, disana ada senyum kecil kemudian terdengar suara dari laptop.

"Makasih ya, Christian."

Gito terdiam. Kalimat sederhana. Tapi entah kenapa membuat dadanya terasa sedikit tidak nyaman. Karena dia tahu bagi seorang fans. Nama disebut oleh idol yang disukai adalah sesuatu yang membekas. Dia pernah merasakannya namun ada hal lain yang mengganggu pikirannya.

Gito mengenal adiknya. Dan justru itu yang membuat Gito sedikit gelisah. Karena kalau Christian sudah merasa nyaman dengan sesuatu dia tidak pernah setengah-setengah.

Gito melihat layar lagi. Christian bukan lagi sekadar orang yang penasaran. Dia mulai mencari tahu, mulai memahami, dan mulai mengikuti.

"Christian..." Dia menghela napas.

Dulu dia yang mengenalkan banyak hal tentang JKT48 kepada Christian. Tentang *golden rules*, tentang event dan tentang batas antara fans dan member.

Tapi sekarang, adiknya mulai menemukan alasannya sendiri. Dan itu membuat Gito berada dalam posisi yang aneh. Sebagai kakak dia seharusnya senang. Adiknya menemukan hobi baru. Bisa menikmati sesuatu yang positif.

Tapi sebagai seorang fans, ada bagian kecil dalam dirinya yang merasa terusik. Karena ada sesuatu yang tidak bisa dia miliki perhatian Kathrina Gito mengingat kembali.

Saat pertama kali dia melihat Kathrina, saat dia mengikuti perkembangannya, saat dia merasa menjadi salah satu orang yang mendukung dari awal.

Gito mengepalkan tangannya karena ada rasa iri yang perlahan muncul. Perasaan yang tidak ingin dia akui. "Kenapa dia?"

Pertanyaan itu muncul sebentar. Lalu Gito langsung menghapusnya karena dia tahu, Christian tidak melakukan kesalahan apa pun. Adiknya hanya menjadi dirinya sendiri dan mungkin itulah yang membuatnya berbeda.

Gito kembali melihat layer, Gito merasa bukan dirinya yang mengajari Christian tentang JKT48. Melainkan Christian yang mulai menemukan cerita sendiri di dalamnya.

Namun di balik rasa bangga itu ada satu hal yang tidak bisa Gito hilangkan. **Rasa takut.** Takut kalau suatu hari bukan hanya sekadar menjadi fans, takut kalau batas yang selama ini dia pahami...

Mulai terasa samar bagi adiknya, karena Gito tahu satu hal. Masuk ke dunia JKT48 itu mudah. Tapi menjaga hati agar tetap berada di tempat yang benar itu yang sulit.

Gito menutup laptop sebentar namun sebelum benar-benar berhenti melihat live.

Gito kembali membuka laptop, matanya kembali menangkap wajah Kathrina yang tersenyum dan untuk pertama kalinya, dia tidak hanya melihat Kathrina sebagai oshinya, dia melihat seseorang yang mungkin tanpa sadar sudah menjadi alasan baru bagi adiknya untuk tersenyum.

Malam itu untuk pertama kalinya, Gito melihat sesuatu yang tidak pernah dia bayangkan adiknya. Christian sedang menonton live streaming JKT48. Gito yang awalnya hanya membuka laptop untuk mengikuti live Kathrina seperti biasa, berhenti ketika melihat nama yang muncul di layar.

Bukan nama member, bukan nama fans lain tapi… Christian.

Beberapa detik Gito hanya diam, karena dia masih ingat. Beberapa waktu lalu Christian bahkan tidak mengerti kenapa orang bisa begitu menyukai idol. Bagi Christian, JKT48 hanya sekumpulan orang yang bernyanyi dan tampil di panggung.

Dia tidak pernah mengerti kenapa fans rela datang jauh-jauh Kenapa orang bisa bahagia hanya karena disapa, Kenapa satu kalimat sederhana dari seorang member bisa membuat seseorang tersenyum seharian.

Tapi malam ini...

Adiknya sedang merasakan hal yang sama Gito masih mengingat kejadian saat live Kathrina barusan.

Kathrina yang sedang membaca komentar, kemudian sebuah gift muncul nama pengirimnya muncul, beberapa detik kemudian Kathrina tersenyum.

"Makasih ya, Christian."

Kalimat sederhana, Sangat sederhana. Namun entah kenapa Malam ini rasanya berbeda Karena orang yang mendapatkan momen itu...

Adalah Christian.

Gito menyandarkan tubuhnya ke kursi, ada rasa bangga tapi bercampur sesuatu yang lain. sesuatu yang tidak ingin dia akui.


Sementara itu, di rumah Daniel suasana kamar masih seperti biasanya Justin sibuk dengan game, Ollan sibuk melihat media sosial, Daniel duduk sambil membuka laptop.

Sedangkan Christian...

Masih melihat layar ponselnya Ollan yang menyadari langsung menyeringai. "Lo masih buka?"

Christian langsung mengunci layar. "Buka apaan?"

Justin langsung tertawa. "Buset." Dia menunjuk ponsel Christian. "Belum lima detik, langsung disembunyiin."

"Ngaco, ini privasi"

Ollan mendekat sedikit. "Live tadi seru?"

Christian mengambil minumnya. "Biasa."

Justin langsung menatap Daniel. "Dengar tuh."

Daniel tersenyum kecil. "Apa?"

"Dia bilang biasa."

Ollan mengangguk serius. "Padahal tadi mukanya kayak orang baru menemukan agama baru."

Christian langsung melihat mereka. "Apaan sih?"

Justin tertawa. "Ya gimana." Dia menunjuk Christian. "Orang yang biasanya bilang idol cuma orang biasa, sekarang install aplikasi live sendiri."

Ollan ikut menyambung. "Tanpa nanya lagi."

Daniel ikut tersenyum. "Itu memang pencapaian."

Christian menghela napas. "Gue cuma penasaran."

Tiga orang di depannya langsung diam lalu, Justin dan Ollan saling melihat. "Penasaran?"

"Iya."

"Terus kenapa sampai top up dan kirim gift segala?"

Christian langsung menatap. "Lo tahu dari mana?"

Ruangan langsung hening. Lalu...

Justin tertawa paling keras. "HAHAHA, NAHKAN KETAHUAN."

Ollan menunjuk. "Dia sendiri yang ngaku."

Christian baru sadar. "Bukan begitu maksud gue."

Daniel sampai menggeleng sambil tersenyum. "Chris."

Christian melihat.

"Lo sadar nggak kalau lo sekarang lebih gampang dibaca?"

Christian diam Karena Sayangnya Daniel benar.



Beberapa hari setelah kejadian itu...
Sesuatu mulai muncul di media sosial awalnya hanya satu postingan. Seseorang membahas kembali story Kathrina beberapa waktu lalu. Story yang sebelumnya memang sempat ramai karena terlihat ada bayangan seseorang di belakangnya.

Masih sama tdak jelas siapa, tidak ada nama tidak ada wajah tapi internet selalu punya cara sendiri. Apalagi ketika orang mulai menghubungkan sesuatu.

Kemudian muncul postingan lain potongan ketika Kathrina menyebut nama Christian saat live komentar Kembali mulai bermunculan.
. *"Eh tunggu."*
Timeline kembali mulai ramai

. *"Ini orang yang sama bukan?"*
. *"Yang waktu perpustakaan?"*
. *"Kenapa akhir-akhir ini sering banget dapat notice?"*
. *"Fans baru tapi langsung sering disebut?"*
Awalnya hanya beberapa orang tapi semakin lama semakin banyak yang membahas dan semakin besar, sampai akhirnya nama Christian mulai muncul di beberapa percakapan fandom dan tentu saja Christian mengetahuinya.



Malam itu, Christian kembali berada di kamar Daniel namun berbeda dari biasanya dia lebih diam. Dia memang pendiam, namun malam ini diamnya lebih banyak. Justin yang sedang bermain game akhirnya melirik.

"Lo kenapa?"

"Nggak kenapa-kenapa."

Ollan langsung tertawa.

"Jawaban orang yang punya masalah." "Serius."

Daniel yang melihat ekspresi Christian akhirnya bertanya. "Karena rumor?"

Christian tidak menjawab dan diamnya sudah cukup menjawab semua. Justin berhenti bermain. "Lo baca komentar?"

"Iya."

"Terus?"

Christian melihat ponselnya. "Gue nggak suka."

Mereka mengira Christian tidak suka karena dirinya dihujat, tapi ternyata...

"Kalau sampai Kathrina yang kena. Gue nggak suka kalua dia harus beraada dalam masalah Cuma karena gue."

Suasana langsung berubah, Daniel memperhatikan karena itu yang membedakan Christian. Dia bukan takut namanya jelek, dia takut kehadirannya membuat masalah untuk orang lain. "Chris."

Christian menoleh.

"Lo tahu kan, lo nggak melakukan apa-apa?"

"Gue tahu." Dia berhenti. "Tapi orang lain yang nggak tahu."



Di sisi lain Gito juga melihat semuanya postingan demi postingan, komentar demi komentar dan semakin lama. Semakin sulit baginya untuk bersikap biasa. Karena ada satu hal yang membuatnya tidak nyaman.

Bukan rumor itu, Tapi fakta bahwa nama Christian mulai dikenal di dunia yang selama ini menjadi tempat Gito dunia yang dulu dia kenalkan kepada Christian.

Gito membuka chat nama Christian ada di sana, jarinya berhenti. Awalnya dia ingin bertanya hanya ingin memastikan adiknya baik-baik saja. Namun pikirannya berubah, karena muncul satu pertanyaan.

*"Kalau Christian mundur..."*

*"Mungkin semuanya kembali normal."*

Gito menatap layar cukup lama, laalu jarinya bergerak mulai mengetik.
Gito: *"Chris."*
Tidak lama, balasan muncul dari Christian.
Christian: *"Apa?"*

Gito diam beberapa saat lalu Kembali mengetik balasan dan langsung mengirimnya.
Gito: *"Lo harus mulai hati-hati."*
Christian membaca pesan itu. Dia kembali menghela napas karena sudah tahu arah pembicaraan ini, namun dia tetap memastikan.
Christian: *"Maksudnya?"*
Beberapa detik pesan Gito Kembali masuk.
Gito: *"Kadang nggak semua perhatian itu baik."*
Christian menatap layar, kalimat itu terasa berbeda. Bukan seperti nasihat lebih seperti peringatan dan untuk pertama kalinya...

Christian merasa...

Ada seseorang yang bukan takut dia terluka, tapi takut dia semakin dekat.


Sejak rumor itu mulai muncul Christian mulai berubah memang tiidak banyak bahkan mungkin, orang lain tidak akan sadar. Tapi bagi Daniel, Justin, dan Ollan perubahan kecil itu terlalu terlihat.

Christian yang biasanya selalu ikut ketika mereka membahas JKT48 sekarang lebih sering diam. Christian yang biasanya langsung membuka update terbaru sekarang berpikir dua kali.

Dan yang paling aneh Christian mulai berhenti mencari tahu tentang Kathrina atau setidaknya berusaha terlihat seperti berhenti.

"Lo yakin?"

Suara Ollan membuat Christian menoleh. Mereka sedang berada di cafe yang biasa mereka datangi. Justin duduk sambil memainkan sedotan minumannya. Daniel hanya memperhatikan sedangkan Ollan seperti biasa. Menjadi orang yang paling tidak bisa diam.

"Lo beneran mau pura-pura nggak peduli?"

Christian mengernyit. "Gue nggak pura-pura."

Justin langsung tertawa. "Lucu."

"Apanya yang lucu?"

"Orang kalau nggak peduli biasanya nggak perlu bilang nggak peduli."

Christian langsung diam sedangkan Ollan menunjuk Justin. "Nah itu."

Christian mengambil minumnya. "Kalian berdua kebanyakan nonton drama."

Ollan tertawa. "Padahal yang dramatis lo."

Christian melihatnya.

"Dulu pertama kali ketemu Kathrina aja lo sok biasa."

Justin ikut. "Padahal pulang-pulang pasti langsung stalking tuh."

Christian langsung menatap. "Nggak usah sotoy"

"Siapa yang sotoy?."

"Heh lo tuh gengsi tapi mudah kebaca."

Christian menghela napas, Daniel yang dari tadi diam akhirnya tersenyum kecil. "Kalian jangan terlalu gangguin kulkas kita ini."

Tidak lama Daniel memambahkan "Tapi seru sih."

Christian langsung melihat Daniel. "Lo juga?"

Daniel tertawa kecil. "Gue cuma bilang." Dia berhenti. "Lo berubah."

Christian tidak menjawab karena dia tahu. Dia memang berubah.

Sore itu...
Sebuah notifikasi kembali muncul bukan dari X yang biasanya membuat postingan tapi langsung dari akun fanbase-fanbase lain.

Ada postingan baru tentang rumor yang sama dan kali ini lebih banyak yang membahas. Komentar, repost dan quote semakin lama semakin banyak bermunculan.
. *"Semoga member nggak kena imbas."*
. *"Jangan sampai ada fans yang merasa spesial."*
. *"Kalau memang cuma fans biasa, harusnya tahu batas."*
Christian membaca kalimat terakhir dan entah kenapa, itu yang paling mengganggunya.

Karena dia tahu, dia selalu berusaha tahu batas tapi ternyata bagi sebagian orang usaha itu tidak terlihat Christian mengunci layar.

"Gue harus mundur."

Kalimat itu keluar begitu saja Daniel langsung melihat. "Chris."

"Apa?"

"Jangan buat keputusan karena orang lain."

Christian diam.

"Kalau lo berhenti karena memang lo mau..." Dia berhenti. "Itu pilihan lo. Tapi kalau karena takut komentar..." Daniel menggelengkan kepalanya, Christian tidak menjawab dia hanya mengalihkan pandangannya.

Pada malam harinya Gito yang memang dekat dengan Daniel entah kebetulan atau memang sengaja datang ke rumah Daniel.

Begitu masuk, dia melihat Christian tidak seperti biasanya. Christian Lebih pendiam Gito tersenyum kecil. "Kelihatannya lo sudah baca semuanya."

Christian melihatnya. "Iya."

Gito duduk. "Bagus."

Daniel yang mendengar langsung menoleh ada sesuatu dari nada Gito. Bukan khawatir lebih seperti dia sedang menunggu sesuatu. "Bagus?"

"Iya."Dia mengambil minum. "Setidaknya lo sadar dunia itu nggak sesederhana yang lo kira."

Justin dan Ollan yang ada di sana saling melihat. Mereka biasanya bercanda, tapi kali ini mereka diam karena suasananya berbeda.

"Gue tahu."

"Benarkah?" Christian menatap. "Lo baru masuk beberapa minggu.” Dia tersenyum tipis. "Lo baru pertama kali theater."

Christian diam.

"Belum pernah ikut banyak event." Dia berhenti. "Tapi tiba-tiba nama lo muncul di mana-mana."

Kalimat itu terdengar biasa tapi ada nada lain didalam pembicaraan tersebut. Christian menyadarinya dia hanya melihat Gito. "Lo nyalahin gue karena masalah itu?"

Gito langsung melihat. "Gue cuma realistis."

Daniel akhirnya ikut bicara. "Git, jangan terlalu jauh."

Gito tersenyum kecil. "Gue cuma bilang fakta." Dia kembali melihat Christian. "Lo tahu nggak? Banyak fans yang sudah lama dukung Kathrin."

Hening.

"Mereka nggak dapat apa yang lo dapat. Terus lo dan mereka semua berhak menghakimi gue dan Kathrina hanya karena kalian tidak mendapatkan apa yang kalian inginkan?”

Gito langsung diam dan untuk pertama kalinya kalimat itu terasa seperti serangan balik dari Christian.

Beberapa hari kemudian Kathrina mulai menyadari sesuatu. Christian berubah basanya ketika bertemu event Christian akan tetap santai masih tersenyum, masih berbicara seperlunya tapi sekarang dia seperti sengaja menjaga jarak.

Tidak dingin, tidak kasar hanya berbeda saat mereka bertemu Kathrina lebih dulu menyapa Christian. "Kamu datang?"

Christian tersenyum. "Iya."

"Semoga seru ya."

"Iya."

Hanya itu tidak lebih dan anehnya, Kathrina merasa ada sesuatu yang hilang padahal hubungan mereka tidak pernah lebih dari idol dan fans.

Tapi tetap saja ada ruang kecil yang sebelumnya terasa nyaman sekarang menjadi kosong.

Pada malam harinya, Kathrina melihat kembali story lamanya yang berada di arsip Story perpustakaan yang akhirnya menjadi awal semua ini. Dia melihat bayangan Christian yang waktu itu bahkan tidak dia pikirkan.

Tidak ada niat apa pun hanya kebetulan tapi sekarang kebetulan itu berubah menjadi sesuatu yang besar Kathrina menghela napas.

"Christian..." Dia berhenti karena dia sendiri tidak tahu harus berkata apa sebagai member da harus menjaga jarak, namun sebagai seseorang yang merasa nyaman berbicara dengannya dia ingin tahu kenapa dia menjauh?

Sementara itu di tempat lain Gito kembali membuka X. Melihat rumor yang masih berjalan jarinya berhenti ketika melihat satu komentar.

. *"Kasihan juga sih Christian. Kayaknya dia nggak salah."*

Gito membaca itu lama kemudian menutup aplikasi. Karena jauh di dalam dirinya, dia tahu masalah sebenarnya bukan Christian, bukan Kathrin, bukan rumor.

Tapi dirinya sendiri.

Karena untuk pertama kalinya dia merasa adiknya bukan hanya mengikuti hobinya tapi mengambil tempat yang selama ini dia anggap miliknya, dan perasaan itu membuatnya melakukan hal yang seharusnya tidak dia lakukan.
`
 },
{
title: "KEBETULAN YANG TIDAK DIRENCAKAN",
    text: `
Beberapa hari setelah segala keributan yang terjadi Christian memilih melakukan sesuatu yang sangat sederhana. Dia memilih pergi sendiri bukan ke event, bukan ke theatre bukan juga berkumpul bersama Daniel, Justin, dan Ollan.

Terutama dua nama terakhir Christian bahkan sudah bisa membayangkan kalau mereka ikut. Ollan mungkin akan menyentuh semua benda sambil bertanya pertanyaan tidak penting sedangkan Justin kemungkinan besar akan membuat sesuatu yang bentuknya aneh lalu mengklaimnya sebagai karya seni modern.

Daniel?

Entahlah, kadang dia menjadi manusia paling normal di antara mereka kadang juga menjadi orang pertama yang ikut menertawakan Christian. Jadi memutuskan untuk pergi sendiri adalah keputusan terbaik.

Setidaknya begitu menurut Christian.

Tempat yang dia pilih pun cukup jauh dari keramaian sebuah tempat rekreasi kecil dengan berbagai aktivitas kerajinan tangan. Melukis, membuat keramik dan salah satunya **Clay.**

Christian sendiri tidak punya alasan khusus memilihnya. Dia hanya ingin melakukan sesuatu yang membuat pikirannya berhenti bekerja terlalu banyak dan ternyata tempat itu benar-benar sepi.

Hanya ada beberapa pengunjung musik pelan terdengar dari speaker, rak-rak kecil dipenuhi berbagai contoh hasil kerajinan. Tidak ada kerumunan, tidak ada suara orang berteriak dan tidak ada yang mengenalnya.

Christian mengangguk kecil.

"Bagus aman, nyaman, damai dan tentram"

Dia memilih salah satu meja di sudut, setelah mendapat penjelasan singkat dari pegawai, Christian mulai mencoba. Awalnya, terlihat mudah ambil clay, bentuk dan selesai setidaknya. begitulah teorinya namun lima menit kemudian Christian menatap benda di tangannya. Dia diam sejenak lalu memiringkan kepala. "Kenapa jadi begini?"

Dia mencoba memperbaikinya hasilnya malah semakin aneh. "Harusnya gampang."

Tangannya kembali bekerja sampai akhirnya terdengar suara dari arah pintu Christian tidak memperhatikan. Dia terlalu sibuk berdebat dengan benda kecil di tangannya sendiri.

Sampai...

"Christian?"

Tangannya berhenti Christian mengangkat kepala dan ekspresi wajahnya langsung berubah.

Beberapa meter dari mejanya Kathrina berdiri dengan ekspresi yang sama terkejutnya. "...Kathrina?"

Kathrina tersenyum. "Kok kamu di sini?"

Christian melihat meja, kemudian melihat clay di tangannya lalu kembali menatap Kathrin. "Kalau aku bilang lagi berenang kayaknya nggak meyakinkan."

Kathrin tertawa kecil. "Nggak lucu."

Christian "Tapi kamu ketawa."

Kathrin langsung menahan senyumnya. "Refleks."

Christian hanya mengangguk. "Oh oke." Jawaban pendek tapi wajahnya seolah berkata ‘Iya, iya refleks’.

Kathrina akhirnya berjalan mendekat ternyata tujuan mereka sama.

Membuat clay dan karena tempat itu tidak terlalu ramai mereka akhirnya memilih duduk di meja yang sama. Awalnya sedikit canggung.

Christian masih teringat semua pembicaraan beberapa hari terakhir rumor, komentar orang-orang dan terutama ucapan Gito.

-"Kadang nggak semua perhatian itu baik."

Karena itu Christian mencoba bersikap sewajarnya tidak terlalu banyak bicara, tidak terlalu dekat, tidak melakukan sesuatu yang bisa disalahartikan. Masalahnya Kathrina justru tidak terlihat memikirkan semua itu.

Dia sedang berusaha membentuk clay dengan sangat serius terlalu serius Christian sesekali melirik. Sekali, dua kali, tiga kali.

Sampai akhirnya... "Kamu bikin apa?"

Kathrin tidak mengangkat kepala. "Kelinci."

Christian kembali melihat clay tersebut dia diam Kathrina akhirnya sadar.

"Kenapa?"

"Nggak."

"Kamu mau ngomong sesuatu."

"Nggak ada."

Kathrina menyipitkan mata. "Christian."

Christian mencoba Menahan, benar-benar mencoba. Tapi akhirnya... "Kalau kamu nggak bilang itu kelinci..." Dia berhenti, Kathrina menunggu. "Aku kira itu roti sobek."

Kathrin langsung menatapnya. "Christian!"

Christian tertawa.

"Ini telinganya kelihatan!"

Christian menunjuk bagian atas clay. "Itu telinga?"

"Iya!"

"Aku kira topping."

Kathrina langsung mengambil sedikit clay Christian melihat gerakannya langsung waspada. "Eh."

Kathrina mengangkat clay kecil itu seperti ancaman.

"Jangan."

"Makanya jangan ngejek."

"Aku cuma jujur."

"Itu namanya ngejek."

*"Constructive criticism."*

"Nggak ada *constructive*-nya."

Christian tersenyum kecil dan tanpa sadar suasana canggung yang tadi ada perlahan Kembali menghilang. Hingga beberapa waktu kemudian Kathrina mulai kesulitan membuat bagian kecil pada clay miliknya. "Ini gimana sih?"

Christian melirik. "Mana?"

Kathrina menunjukkan.

"Jangan langsung ditekan."

"Terus?"

Christian mengambil clay miliknya sendiri untuk memberi contoh. "Pelan-pelan dulu. Dibulatkan."

Kathrina mengikuti.

"Terus bagian bawahnya sedikit ditekan."

Kathrina mencoba lagi dan tetap gagal. "Nggak bisa."

"Bisa."

"Punyaku miring."

"Karena kamu pencetnya terlalu keras."

"Enggak."

"Itu meja sampai ikut bergerak."

Kathrina langsung melihatnya Christian menahan senyum. "Kamu ngajarin atau ngejek?"

"Dua-duanya bisa."

"Ih."

Christian akhirnya menunjukkan lagi kali ini lebih pelan. Kathrina memperhatikan tangannya. Christian sendiri tidak sadar bahwa beberapa menit lalu dia masih sibuk memikirkan batas.

Sekarang dia hanya sibuk memastikan clay Kathrina tidak berubah menjadi roti sobek kedua. "Nah, kayak gitu."

Kathrina mencoba lagi dan kali ini berhasil matanya langsung sedikit membesar. "Eh!"

"Tuhkan, bisa."

Kathrina tersenyum puas. "Bisa."

"Kan udah aku bilang."

"Berarti gurunya lumayan."

Christian mengangguk. "Memang."

Kathrina langsung melihatnya. "Pede banget."

"Lah emang fakta kok."

Padahal beberapa sentimeter dari tangannya Clay buatan Christian sendiri masih berbentuk seperti sesuatu yang mengalami krisis identitas.

Kathrina menunjuk. "Terus itu apa?"

Christian langsung menutup clay miliknya dengan tangan. "Jangan bahas."

Kathrina tertawa.

Semakin lama tangan mereka semakin kotor. Sisa clay menempel di jari dan telapak tangan, saat Christian sedang serius membentuk bagian kecil ketika tiba-tiba hidungnya terasa gatal.

Awalnya dia mencoba mengabaikan namun satu detik, dua detik, tiga detik kemudian tidak bisa. Tangan Christian berhenti bekerja dia melihat kedua tangannya.

Kotor, Dia tidak mungkin menggaruk hidung menggunakan jari.

Christian mengerutkan hidung beberapa kali berharap rasa gatalnya hilang sendiri namun tetap saja tidak berhasil.

Kathrina yang sedang fokus dengan clay miliknya belum menyadari apa-apa. Christian akhirnya memiringkan kepala mencoba menggesek hidungnya ke bahu.

Gerakannya mulai terlihat semakin aneh. Kathrina akhirnya melirik. "Kamu ngapain?"

Christian langsung berhenti. "Nggak ngapa-ngapain."

"Tadi kamu..." Dia memperagakan sedikit gerakan Christian yang mencoba menggaruk hidung menggunakan bahu. "Begini."

"Hidungku gatal."

Kathrina melihat kedua tangan Christian dan dia baru mengerti Kathrina mulai menahan senyum. "Terus digaruk pakai bahu?"

"Tanganku kotor."

"Itu ada tisu."

Christian langsung melihat dan benar ada kotak tisu yang berada tepat di sampingnya.

Hening, Christian masih menatap kotak tisu tersebut, sedangkan Kathrina sudah menutup mulut menahan tawa. "...Aku tahu."

"Kelihatannya nggak."

"Aku tadi belum lihat."

"Oh." Nada suaranya jelas tidak percaya.

Christian yang gengsinya sudah terlanjur tersentil memilih tidak mengambil tisu. "Nggak perlu."

"Terus?"

"Udah nggak gatel."

Padahal yang sebenarnya hidungnya masih terasa gatal. Beberapa detik kemudian, Christian menyerah dengan hati-hati dia menggunakan punggung tangannya untuk menggaruk ujung hidung.

"Nah, akhirnya."

Selesai dia kembali melanjutkan clay seolah tidak terjadi apa-apa. Kathrina menatapnya cukup lama dia hanya diam. Christian akhirnya sadar karena merasa diperhatikan.

"Kenapa?"

Kathrina tidak menjawab. Matanya tertuju pada hidung Christian ada sedikit bekas clay yang tertinggal tepat di sana.

Kathrina menggigit bibirnya berusaha Menahan agar tidak tertawa. Sementara Christian sendiri masih kebingungan.

"Kenapa?"

Kathrin menggeleng. "Nggak."

Christian semakin curiga. "Kalo nggak, kenapa ketawa?"

"Aku nggak ketawa."

"Jelas-jelas itu nahan senyum."

Kathrin akhirnya tidak kuat dia akhirnya tertawa lepas sambil menepuk-nepuk meja dengan pelan

"Apaan?"

Kathrin menunjuk hidung Christian. "Hidung kamu."

Christian langsung diam dia mengambil ponselnya, lalu membuka kamera depan.

Dan...

Terlihat sebuah noda kecil Christian menatap layer lalu menatap Kathrina. Kathrina masih tertawa. "Kenapa nggak bilang dari tadi?"

"Kamu tadi pede banget."

"Kamu sengaja?"

Kathrina mengangguk kecil sambil masih tertawa.

"Jahat."

"Katanya *constructive criticism.*"

Christian langsung terdiam Kathrina berhasil menggunakan kalimatnya sendiri Christian akhirnya mengambil tisu dia membersihkan hidungnya. "Udah?"

Kathrina memperhatikan. "Masih sedikit."

Christian membersihkan lagi. "Sekarang?"

Kathrina mengangguk. "Udah."

Christian kembali membuat clay, namun beberapa detik kemudian dia bergumam pelan. "Roti sobek."

Kathrina langsung menoleh. "Apa?"

"Nggak ada."

"Christian!"

Dan sekali lagi, suara tawa memenuhi meja kecil itu.



Waktu berjalan lebih cepat dari yang mereka sadari, hasil clay mereka akhirnya selesai. Kathrina meletakkan hasilnya di tengah meja. "Nah cantikkan?"

Christian memperhatikan. "Lumayan."

"Lumayan?"

"Sudah lebih mirip kelinci."

"Dari tadi juga kelinci."

"Kalau kamu bilang begitu."

Kathrina mendengus, kemudian melihat hasil Christian. "Kalau punyamu..."

Christian langsung waspada. "Kenapa?"

Kathrina mengambil clay milik Chriatian dan mulai memperhatikan dari beberapa sisi. "Ini kucing?"

Christian sedikit terkejut. "Kok tahu?"

"Karena tadi kamu bilang."

"Oh." Kathrina langsung tertawa lagi. "Kirain akhirnya kelihatan."

"Nggak."

"Sini, balikin."

Kathrina menjauhkan tangannya. "Nggak."

"Itu punyaku."

Kathrina memperhatikan clay kecil tersebut lagi entuknya memang aneh. Tidak sempurna, telinganya tidak sama besar dan badannya sedikit miring tapi entah kenapa terlihat  lucu. "Christian."

"Hm?"

"Kita tukeran, yuk."

Christian yang tadinya sedang membereskan sisa clay langsung berhenti. "Tukeran?"

Kathrina mengangguk.

"Iya." Dia mengangkat clay kelincinya. "Kamu ambil ini." Kemudian menunjuk clay Christian. "Aku ambil yang ini."

Christian melihat kedua benda itu lalu melihat Kathrin. "Kenapa?"

Kathrina mengangkat bahu. "Buat kenang-kenangan aja."

Christian terdiam. Ada banyak jawaban yang sebenarnya bisa dia berikan banyak hal yang tiba-tiba muncul di kepalanya. Tapi Christian tetap Christian. "Yakin?"

"Kenapa?"

Christian menunjuk clay buatannya. "Yang itu jelek."

"Nggak apa-apa."

"Nanti nyesel."

"Nggak."

"Nggak bisa *refund*."

Kathrina tertawa kecil. "Emangnya beli?"

Christian akhirnya tersenyum. "Yaudah, kita tukeran"

Dia mengambil clay kelinci buatan Kathrina, Kathrina mengambil clay kucing miliknya. Mereka  saling melihat clay hasil pertukaran tersebut.

"Berarti..." Dia mengangkat kelinci itu. "Roti sobek ini punya aku."

Kathrin langsung menatap tajam Christian. "Balikin."

Christian langsung menjauhkan tangannya. "Katanya sudah ditukar."

"Nggak jadi."

"Nggak bisa."

"Christian!"

Christian tertawa dan sore itu Kembali berakhir dengan cerita sedrhana bukan dengan sesuatu yang besar. Tidak ada janji, tidak ada pengakuan, tidak ada kalimat yang mengubah hubungan mereka.

Christian pulang membawa seekor kelinci kecil yang menurutnya masih terlihat seperti roti.

Kathrina pulang membawa seekor kucing kecil yang bentuknya bahkan tidak terlalu menyerupai kucing.

Dua benda sederhana dibuat dengan tangan yang berantakan, bentuk yang tidak sempurna dan mungkin justru karena itulah keduanya terasa istimewa.

Karena di tempat kecil yang jauh dari keramaian itu. Kathrina tidak perlu menjadi seorang idol dan Christian tidak perlu menjadi seorang fans.

Untuk beberapa jam, mereka hanya menjadi Kathrin dan Christian. Dua orang yang sama-sama tidak terlalu pandai membuat clay dan entah bagaimana tetap memilih membawa pulang hasil buatan satu sama lain.

Christian seharusnya pulang, ssetelah berpisah dengan Kathrin, tidak ada lagi alasan untuk mampir ke mana-mana karena hari sudah mulai sore.

Clay pemberian Kathrin juga sudah dibungkus dengan aman. Tinggal pulang, taruh di kamar. Selesai.

Sesederhana itu, namun sekitar dua puluh menit kemudian Christian justru berdiri di depan sebuah toko khusus yang menjual rak pajangan. Rak kayu, display mini, kotak kaca, kotak akrilik, serta berbagai tempat untuk menyimpan barang koleksi. Christian menatap papan toko tersebut. Lalu menatap kantong kecil di tangannya. Seolah baru sadar apa yang sedang dia lakukan. "Gue ngapain ke sini?"

Tidak ada yang menjawab. Tentu saja. Christian melihat clay yang masih terbungkus lalu kembali melihat toko. "Cuma biar nggak berdebu."

Pembelaan pertama dan akhirnya Christian memutuskan masuk kedalam toko. Saat dia sudah berada didalam pegawai toko langsung menghampirinya. "Cari display untuk koleksi, Kak?"

"Kurang lebih."

"Untuk figure?"

"Bukan."

"Diecast?"

"Bukan."

Pegawai itu mulai bingung. "Untuk apa, Kak?"

Christian terdiam, entah kenapa menjawab pertanyaan itu terasa lebih sulit daripada seharusnya. Christian akhirnya mengangkat sedikit kantong yang dibawanya. "Clay."

"Ohh, handmade?"

"Iya."

Pegawai itu langsung mengarahkannya ke bagian lain. "Kalau handmade ukuran kecil, mungkin yang ini cocok."

Christian mengikuti ada beberapa kotak akrilik dengan ukuran berbeda Christian mengambil satu. Terlalu besar. Mengambil satu lagi, terlalu tinggi. Satu lagi, terlalu kecil. "..."

"Boleh dikeluarin barangnya, Kak. Biar dicocokkan"

Christian langsung menggeleng. "Nggak usah."

"Takut rusak?"

"Iya.” Jawabannya terlalu cepat. Christian langsung memperbaiki. "Maksudnya... masih baru takut kesenggol."

Pegawai itu mengangguk dan Christian kembali memilih, sampai akhirnya menemukan satu kotak akrilik sederhana. Tidak terlalu besar, tidak terlalu kecil. Pas untuk akrilik Kathrina.

Christian membayangkan clay Kathrina berada di dalamnya kemudian mengangguk kecil. "Yang ini."

"Mau satu?"

Christian berhenti, matanya melihat rak di sebelah. Ada model lain sedikit lebih bagus. Christian mengambilnya lalu membandingkan.

"Kalau yang itu bahannya lebih tebal. Lebih bagus buat barang yang mau dipajang lama."

Christian kembali diam. "Dipajang lama..." Christian berpikir sejenak. "Yaudah, yang agak tebal ini aja deh."

"Baik kak"

Christian berjalan menuju kasir tidak merasa ada sesuatu yang aneh sama sekali karena menurut Christian. Ini logis, Clay bisa kena debu, bisa jatuh, bisa rusak.

Jadi membeli kotak akrilik adalah tindakan pencegahan. Bukan karena clay itu pemberian Kathrin.

Setelahnya Christian keluar dari toko sambil membawa dua kantong satu berisi clay, dan satu lagi berisi kotak akrilik.

Dia baru berjalan beberapa langkah ketika ponselnya berbunyi.

*TING!*

Christian langsung merogoh saku celana untuk mengambil ponselnya. Sebuah notifikasi chat grup muncul di layar.

b|💬 4 SEHAT 0 WARAS|

Christian membuka.

Ollan: *"Basecamp Daniel. Sekarang."*
Beberapa detik kemudian.
Justin: *"Agenda negara."*
Christian: *"Apaan?"*
Justin: *"Dateng aja dulu."*
Christian: *"Kalau nggak penting gue pulang."*
Ollan: *"Penting."*
Christian: *"Seberapa penting?"*

Christian masih menunggu balasan dari Ollan ataupun Justin.
Ollan: *"Daniel punya makanan."*
Christian: *"Itu mah lo yang lapar."*
Daniel: *"Dateng aja kalau mau. Mereka berdua udah berisik dari tadi."*
Justin: *"Fitnah."*
Ollan: *"Pencemaran nama baik."*
Daniel: *"Kalian lagi makan makanan gue yah"*

Tidak ada balasan selama beberapa detik.

Kemudian...
Justin: *"Kami membantu menghabiskan."*
Ollan: *"Biar nggak mubazir."*
Christian menahan senyum. Dia memasukkan ponselnya Kembali awalnya Christian berniat pulang terlebih dahulu sampai dia melihat jalan di depannya.

Namun pergerakkannya kembali terhenti.

Dia baru teringat akan sesuatu,rumah Daniel tidak jauh dari sana bahkan kalau dia pulang sekarang dia harus melewati daerah rumah Daniel terlebih dahulu.

Christian berhenti sejenak kemudian melihat dua kantong yang dibawanya. Ada masalah, kalau langsung ke rumah Daniel dan barang ini ikut. Christian melihat kantong clay, ;alu kotak akrilik. Kemudian membayangkan wajah Justin, wajah Ollan danan Daniel.

Terutama...

Dua manusia pertama Christian langsung tahu. Tidak. Sangat tidak aman, dia membuka maps melihat rute pulang kemudian rute menuju rumah Daniel. Christian menghela napas.

Kalau pulang dulu tanggung sudah melewati rumah Daniel harus muter lagi nanti, buang-buang waktu, buang uang bensin tidak efisien Christian kembali melihat bawaannya.

"...bisa ditaruh mobil."

Selesai, solusi ditemukan. Dia akan datang dan barang-barang nya tetap tinggal di mobil. Tidak ada yang tahu. tidak ada yang bertanya, tidak ada yang mengejek. Rencana sempurna setidaknya itu menurut Christian.

Beberapa puluh menit kemudian, Christian sampai di rumah Daniel mobilnya berhenti di depan rumah Sebelum turun dia melihat kantong clay kemudian kotak akrilik.

Christian berpikir sebentar.

Clay tidak boleh ditinggal sembarangan kalau kotak akrilik tidak masalah. Christian akhirnya mengambil kantong clay lalu berhenti. Kalau dibawa masuk bahaya.

Dia meletakkannya Kembali berhenti lagi kalau mobil panas Clay mungkin akan meleleh karena baru. Christian mengernyit. "Ribet banget."

Akhirnya dia mengambil keduanya. "Oke, gue bakal taruh pojokan."

Sesederhana itu masuk, taruh dan jangan dibahas. Christian turun dari mobil berjalan menuju rumah Daniel. Begitu pintu dibuka Ollan sudah berdiri di sana. "Selamat datang Tuan muda"

"Kenapa lo yang buka?"

"Gue sekarang tuan rumah."

Dari dalam terdengar suara Daniel. "Jangan ngaku-ngaku rumah orang."

Christian masuk Justin sedang duduk di sofa sambil makan Daniel berada tidak jauh darinya Christian langsung berjalan menuju salah satu sudut ruangan. Meletakkan dua kantong bawaannya. Pelan sangat pelan lalu duduk. "Jadi?"

"Jadi apa?"

"Katanya suruh datang."

"Kan sudah datang."

"..."

Justin tertawa. "Dia kena bait."

"Gue pulang."

"Baru juga duduk."

"Temen-temen gue nggak ada gunanya."

"Jahat."

"Tapi sayangnya itu fakta."

Daniel tertawa kecil Christian mengambil minum lalu duduk berusaha santai, berusaha terlihat normal dan untuk beberapa menit.

Semuanya berjalan sesuai rencana sampai Justin berdiri Christian tidak memperhatikan.

Justin berjalan menuju meja masih aman, mengambil makanan masih aman kemudian matanya menangkap sesuatu di sudut ruangan. Sebuah kantong yang membuat Justin berhenti. Christian sendiri masih belum sadar.

Ollan melihat Justin. "Kenapa?"

Justin tidak menjawab dia hanya menunjuk Ollan mengikuti arah jarinya. Lalu, keduanya saling melihat.

Daniel yang sudah hafal ekspresi mereka langsung curiga. "Jangan."

Tapi sudah terlambat, dua orang itu sudah bersiap mencari masalah. "Chris."

"Hm?"

"Abis belanja?"

Christian masih melihat ponsel. "Iya."

"Beli apa?"

"Barang."

"Oh."

Christian langsung mengangkat kepala karena nada Ollan mencurigakan dan benar saja.

Dua orang itu sudah berdiri di dekat kantongnya. Christian langsung bangun. "Jangan pegang."

Justin dan Ollan langsung membeku Kemudian perlahan menoleh. "Oh? Jangan pegang?"

Christian sadar, Kesalahan besar melarang dua orang yang ada didepannya ini. "Maksud gue bukan barang kalian."

"Tadinya gue nggak penasaran."

"Sama."

"Sekarang gue sangat penasaran."

Christian berjalan cepat. "Lan."

Ollan sudah mengambil salah satu kantong.

"OLL—"

Ollan mengintip, dia diam Justin ikut melihat Christian berhenti ditempat Daniel memperhatikan dari sofa. Beberapa detik tidak ada suara. Kemudian Ollan mengangkat sebuah kotak.

**Kotak akrilik.**

Ollan menatap Christian lalu kotak itu, kemudian melihat Christian lagi. "Lo..." Dia menahan tawa. "Beli display case?"

Christian langsung mengambilnya. "Iya."

"Buat apa?"

"Buat barang."

"Barang apa?"

"Barang gue."

"Barang apa, Christian?"

"Kenapa sih?"

Justin mulai tersenyum. "Karena setahu gue lo bukan kolektor."

"Sekarang pengen."

"Mendadak?"

"Iya."

"Hari ini?"

"Iya."

Justin melihat kantong satunya Christian langsung berdiri di depannya, karena hal itu Justin berhenti namun senyumnya semakin lebar. "Oalah."

"Apaan oalah?"

"Ini menarik."

"Nggak ada yang menarik."

Ollan menunjuk kantong di belakang Christian. "Berarti boleh lihat?"

"Nggak."

"Kenapa?"

"Karena punya gue."

"Semakin menarik."

"Kalian berdua kurang kerjaan."

Daniel yang sejak tadi hanya memperhatikan akhirnya bicara. "Chris."

Christian menoleh.

"Lo sadar nggak..." Dia menunjuk kotak akrilik. "Semakin lo bersikap defensif, semakin mereka penasaran dan semakin mereka bertingkah."

Christian diam kemudian melihat Justin dan Ollan. Keduanya sudah tersenyum seperti menemukan hiburan malam ini. Christian menghela napas. "Clay."

Hening.

"Apa?"

"Isinya clay."

"Clay?"

"Iya."

"Lo beli clay?"

"Nggak."

"Terus?"

"Dikasih."

Dan... Christian langsung sadar kesalahan kedua. Ollan dan Justin saling melihat Daniel perlahan menurunkan gelasnya.

"Dikasih?"

"Sama siapa?"

"Temen."

"Iya."

"Temen siapa?"

"Temen gue."

"Namanya?"

"Kenapa harus tahu?"

Justin langsung menunjuk Christian. "NAH."

"Apaan?!"

"Ini dia."

"Gejala."

"Gejala apaan?"

"Lo kalau bohong jawabannya makin pendek."

"Gue nggak bohong."

"Siapa yang ngasih?"

"Orang."

Ollan langsung tertawa. "ORANG. Informasi yang sangat luar biasa."

"Berisik."

Daniel menahan senyum lalu matanya jatuh pada kantong tersebut. Clay, kotak akrilik. Christian yang terlalu defensive dan pertemuan Christian beberapa hari terakhir Daniel seperti mulai menyusun sesuatu. "Chris."

"Apa lagi?"

"Lo tadi dari mana?"

Christian diam hanya sebentar. Tapi itu cukup untuk membuat Ollan langsung menangkapnya maksudnya.

"WOI."

"KENAPA DIAM?"

"Gue lagi mikir."

"Biasanya juga nggak selama itu."

"Justin!"

"Iya, sayang."

"Najis."

Ollan sudah hampir terbahak sedangkan Daniel hanya menggeleng sambil tersenyum. "Udah, jangan dikeroyok."

Christian menunjuk Daniel. "Noh dengerin!."

"Tapi gue juga penasaran."

"..."

Ollan langsung menepuk tangan. "EMPAT SEHAT NOL WARAS BERSATU."

"Gue keluar grup."

"Nggak boleh."

"Kenapa?"

"Pendiri nggak boleh kabur."

"Siapa yang bikin aturan?"

"Gue barusan."

Christian mengambil bantal sofa lalu melemparkannya. Ollan langsung menghindar sambil tertawa.

Untuk beberapa menit rumah Daniel kembali penuh suara dan untuk pertama kalinya sejak rumor kemarin. Christian bisa tertawa tanpa memikirkan apa pun sampai Hp nya Daniel berbunyi.

*TING!*

Daniel awalnya tidak peduli, kemudian notifikasi Hp nya kembali berbunyi.

*TING!* dan terus berbunyi *TING!* Daniel akhirnya mengambil Hp nya. Ada beberapa pesan masuk salah satunya dari temannya sesama fans.

. *"Dan, ini bukan temen lo?"*

Di bawahnya ada sebuah tautan postingan X. Daniel membukanya senyumnya perlahan hilang Justin yang pertama menyadari. "Kenapa?"

Daniel tidak menjawab dia masih terus membaca kemudian melihat foto yang terpasang.

Dua orang yang duduk di sebuah tempat clay. Tidak jelas, dan tidak sedang duduk berdekatan hanya berhadapan.

Tapi Daniel mengenali salah satunya Bukan dari wajah, melainkan pakaian. Daniel perlahan mengangkat kepala.

Melihat Christian, pakaian yang sama persis lalu, melihat kantong clay di sudut ruangan kotak akrilik, clay dan Kembali pada Christian Semuanya langsung tersambung. "Chris."

Nada suaranya berubah Christian yang tadi masih berdebat dengan Ollan langsung menoleh. "Kenapa, serius banget kelihatannya?"

"Lo tadi..." Dia menunjukkan layar ponselnya. "...ketemu Kathrin?"

Ruangan langsung sunyi. Justin berhenti tertawa Ollan menoleh cepat ke Christian. Christian sendiri tidak menjawab, bukan karena tidak mau tapi karena dia sendiri belum tahu. Bagaimana Daniel bisa tahu. Christian mengambil Hp tersebut melihat layar yang masih menyala

Untuk pertama kalinya sore itu ekspresinya benar-benar berubah.  Sebuah foto diambil dari jauh dirinya dan Kathrina duduk di meja yang sama. Postingannya sudah mulai mendapat balasan. Salah satu akun bahkan memasang perbandingan dengan story perpustakaan beberapa waktu lalu.

Bayangan yang dulu dianggap kebetulan. Kemunculan nama Christian di live. Sekarang, foto baru tidak ada bukti mereka memiliki hubungan apa pun tidak ada konteks tapi satu akun yang sejak awal suka memancing rumor kembali muncul di antara balasan.
. *"Perpustakaan kebetulan."*
. *"Notice live kebetulan."*
. *"Sekarang ketemu lagi juga kebetulan?"*

Christian yang membaca hal itu rahangnya sedikit mengeras.

Ollan mendekat. "Anjir... lagi?"

Justin tidak bercanda lagi. "Itu kalian?"

Christian masih melihat layer beberapa detik kemudian Christian mengangguk. "Iya."

"Janjian?"

Christian langsung menjawab. "Nggak." Dia menyerahkan kembali Hp Daniel. "Gue datang sendiri, dia juga datang sendiri."

Daniel mengangguk dia percaya pada Christian, tapi dunia maya tidak mengenal mereka dan tidak peduli apa yang sebenarnya terjadi.

Dunia maya hanya melihat potongan-potongan kejadian dan mulai menyusunnya sesuka hati. Jika rumor itu benar mereka tinggal **Hujat** tapi jika salah mereka akan **Diam** seolah-olah tidak terjadi apa-apa dan seolah-olah tidak melukai ataupun menyakiti siapapun juga.

Ollan tiba-tiba melihat kantong clay. Kemudian Christian lalu matanya sedikit membesar. "Bentar."

Christian sudah tahu. "Mending lo diem."

"Clay itu—"

"Lan."

Justin ikut menyadari. "Jangan bilang-"

"Gue bilang diem."

Ollan menutup mulut tapi ekspresinya sudah menjawab semuanya Daniel melihat Christian. "Dia yang kasih?"

Christian diam beberapa detik kemudian Christian Kembali mengangguk. "Kita tukeran."

Justin menatap kotak akrilik lalu Christian. "Dan lo langsung beli—"

"JUSTIN!"

Justin langsung mengangkat kedua tangan. "Oke-oke, sorry"

Anehnya... Tidak ada yang tertawa karena kali ini mereka sadar situasinya berbeda. Daniel kembali melihat postingan tersebut. Jumlah balasannya terus bertambah tidak banyak tapi cukup cepat.

"Chris."

"Hm?"

"Untuk sekarang jangan balas apa pun."

"Gue nggak akan balas apa-apa."

"Jangan quote."

"Gue tahu."

"Jangan bikin klarifikasi sendiri."

Christian mulai kesal. "Gue tahu, Corniello."

Daniel akhirnya diam Christian menarik napas kemudian duduk. Dia mengambil Hp nya sendiri. Membuka X dan benar saja. Postingan itu mulai muncul di berandanya. Christian membaca beberapa komentar.

. *"Bukannya cowok ini yang waktu itu?"*
. *"Kalau emang orang yang sama berarti udah beberapa kali dong?"*
Christian terus menggeser dan membaca komentar-komentar yang mulai bermunculan.
. *"Fans baru bukan sih?"*
Lalu, satu komentar membuat Christian berhenti.
. *"Yang perlu ditanya bukan cowoknya doang sih. Membernya udah kenal sedekat apa?"*
Christian langsung mengunci layer Daniel melihat reaksinya. "Ada apa?"

"Nggak ada."

"Chris."

"Gue bilang nggak ada."

Gengsi, seperti biasa namun kali ini bercampur rasa kesal. Tangannya menggenggam ponsel sedikit lebih erat bukan karena namanya dibicarakan, bukan karena orang-orang mulai mengenalinya.

Tapi karena...

Seperti yang dia takutkan sebelumnya. Pembicaraan itu mulai beralih dari dirinya lalu mengarah ke Kathrina.

Dan kali ini Christian tidak tahu harus melakukan apa di sudut ruangan. Kotak akrilik yang baru saja dia beli masih berada di dalam kantong beberapa menit lalu. Benda itu adalah sesuatu yang paling ingin Christian sembunyikan dari teman-temannya.

Sekarang...

Tidak ada satu pun dari mereka yang peduli untuk mengejeknya karena tanpa Christian dan Kathrina sadari pertemuan sederhana sore tadi sudah sampai ke tempat yang seharusnya tidak pernah ikut campur. **Dunia maya.**
`
 },
{
title: "SI PALING SEPUH",
    text: `
Malam terus berlanjut, setelah meninggalkan rumah Daniel, Christian akhirnya sampai di rumah dengan kepala yang jauh lebih berisik dibanding ketika dia berangkat sore tadi.

Foto di tempat clay, postingan X, komentar orang, spekulasi. Semuanya masih berjalan tapi setidaknya setelah mandi, Christian merasa sedikit lebih segar. Sedikit.

Christian keluar dari kamar mandi sambil mengeringkan rambutnya dengan handuk. Kaos hitam sederhana sudah menggantikan pakaian yang dia gunakan sore tadi.

*TING!*

Ponselnya berbunyi, Christian mengabaikannya dan memeilih untuk tidak melihat dia memasukkan pakaian kotornya ke keranjang.

*TING!*, *TING!* Christian mengambil kantong belanja yang tadi dibawanya pulang. *TING!* Christian berhenti dan melihat ponselnya. "Berisik banget."

Layar ponselnya penuh notifikasi, mention, balasan, pesan grup dan bahkan beberapa akun yang sama sekali tidak dia kenal mulai masuk ke notifikasinya. Christian menggeleng. "Untung gue nggak doyan pansos."

Dia mengambil ponselnya sebentar dan mulai melihat jumlah notifikasi. "Kalau iya..." Sudut bibirnya terangkat. "Beh. Udah berasa seleb dadakan gue."

Dia meletakkan kembali ponselnya tidak tertarik. Setidaknya, belum. Karena sekarang ada urusan yang menurut Christian jauh lebih penting. Dia melihat kotak akrilik yang baru dibelinya, lalu melihat salah satu rak dinding di kamarnya. Christian menyipitkan mata. "Kurang satu."

Dia melihat dinding kosong di bawahnya kemudian mengangguk sendiri. Beberapa menit kemudian, Christian keluar kamar menuju gudang kecil di bagian belakang rumah untuk mencari palu, beberapa paku, penggaris dan alat-alat lain yang mungkin diperlukan. Tidak ada yang aneh. Dia hanya ingin memasang satu rak kecil untuk kotak akrilik yang dibeli khusus, untuk melindungi clay pemberian seseorang. Yang menurutnya tidak spesial. Sama sekali tidak spesial.

Di lantai yang sama, Gito baru hendak masuk ke kamarnya ketika langkahnya melambat, saat melihat pintu kamar Christian terbuka. Tidak lebar. Tapi cukup untuk memperlihatkan bagian dalam.

Gito awalnya berniat melewati, namun sesuatu di dekat meja belajar membuatnya berhenti. Sebuah kantong di sampingnya terdapat kotak akrilik baru. Gito mengernyit, dia mengetuk pintu sekali. Tidak ada jawaban. "Chris?"

Sepi, Gito akhirnya melangkah masuk. Matanya langsung tertuju pada kantong tersebut dia tidak membongkarnya. Hanya melihat bagian atas yang sedikit terbuka.

Dan dari sana...

Terlihat sebuah benda kecil dari clay. Gito mengernyit. *Clay? Christian?*

Dua kata yang rasanya tidak pernah cocok berada dalam satu kalimat. Apalagi ada kotak akrilik baru di sebelahnya. Gito mengambil kotak tersebut melihat ukurannya kemudian kembali melihat clay.

Sebelum dia sempat berpikir lebih jauh...

Suara langkah terdengar Christian muncul di pintu membawa palu dan beberapa perlengkapan langkahnya berhenti Christian melihat Gito kemudian kotak akrilik di tangannya. "Ngapain?"

Gito meletakkannya kembali. "Pintu lo kebuka."

Christian masuk. "Terus?"

"Gue kira lo ada."

"Tadi gue lagi kegudang." Christian tidak memperpanjang, dia meletakkan alat-alat di kasur, lalu mengambil penggaris. Gito masih berdiri di sana. Christian mengukur bagian dinding yang ingin digunakan.

"Lo udah lihat yang di X?"

"Udah." Jawabannya datar. Christian membuat tanda kecil pada dinding.

"Terus?"

"Terus apaan?"

"Lo masih santai?"

Christian berhenti sebentar lalu menoleh kearah Gito. "Harus salto?"

"Gue serius."

"Gue juga." Dia kembali mengukur, Gito menghela napas.

"Gue udah bilang sebelumnya. Lo harus mulai jaga jarak."

Tangan Christian berhenti untuk beberapa detik. Lalu dia tertawa pendek bukan karena lucu. "Emang ngaruh?"

"Setidaknya-"

"Makin gue mundur, makin enak tuh akun tubir bikin cerita."

Gito diam, kali ini Christian berbalik benar-benar menatap Gito.

"Gue ketemu dia, salah."  Dia mengangkat satu jari. "Gue nggak ketemu dia, nanti dibilang sengaja menghindar gara-gara ketahuan."

Jari kedua. "Gue diem, mereka bebas bikin narasi." Jari ketiga. "Gue jawab, dibilang cari panggung."

Dia menurunkan tangannya. "Jadi gue harus ngapain?"

"Minimal jangan kasih mereka alasan."

Christian langsung tertawa kecil. "Kak." Dia menggeleng. "Orang yang dari awal niatnya nyari masalah nggak butuh gue kasih alasan."

Hening.

"Tujuan akun itu juga udah kelihatan."

Gito menatapnya.

"Yang mau dijatuhin bukan gue." Nada Christian berubah sedikit lebih serius. "Gue cuma dipakai buat jadi bahan."

Dia menunjuk ponselnya. "Yang mereka tuju Kathrina."

"Makanya lo harus sadar posisi."

"Gue sadar."

"Lo cuma fans, Chris."

Christian berhenti kali ini dia benar-benar menoleh. "Cuma fans?"

"Iya."

Christian meletakkan penggarisnya. "Pertama..." Dia menunjuk dirinya sendiri. "Gue sendiri sampai sekarang masih bingung, gue udah bisa disebut fans atau belum."

Gito mengernyit. "Serius."

Christian bersandar sedikit pada meja. "Gue baru mulai kenal JKT48." Dia menghitung dengan jarinya. "Theater? Gue cuma duduk nonton."

"Itu tetap-"

"Live streaming?" Christian melanjutkan sebelum Gito selesai. "Gue juga cuma nonton."

Dia mengangkat bahu.

"Gift? Gue nyoba fitur karena baru pertama kali pakai aplikasinya."

"Terus dia notice lo."

"Nah." Christian menunjuk Gito. "Ini yang gue nggak ngerti."

Dia mulai benar-benar masuk ke argumennya.

"Dia Cuma bilang makasih karena gue ngasih gift. Normal. Dan bukan gue doang yang di-notice. Banyak. Orang kirim sesuatu, dia baca nama, dia bilang makasih."

Christian mengangkat kedua tangannya. "Terus kenapa giliran nama gue yang disebut, mendadak jadi boomerang?"

"Karena bukan cuma sekali."

"Terus?"

"Perpustakaan. Live. Sekarang foto kalian."

"Perpustakaan gue kebetulan ada di sana,  live gue salah satu penonton. Tempat clay tadi gue datang sendiri, dia juga datang sendiri."

Dia berhenti.

"Gue harus ngapain? Punya kemampuan lihat masa depan biar tahu dia bakal datang?"

Gito tidak menjawab. Christian mengambil kembali penggarisnya. "Dan waktu di sana..." Dia membuat tanda kecil di dinding. "Dia bukan 'Kathrina JKT48' buat gue."

Gito langsung menatap.

"Dia orang biasa yang kebetulan lagi bikin clay."

Christian mengangkat bahu. "Gue perlakukan kayak manusia biasa. Sesimpel itu."

"Masalahnya orang lain nggak akan lihat sesimpel itu."

"Berarti masalahnya di orang lain."

"Lo naif."

Christian tersenyum miring. "Atau orang-orangnya aja yang terlalu baper."

"Fans bisa mikir lo dapat perlakuan spesial."

Christian diam sesaat lalu, Christian terkekeh. "Nah, kalau ada orang sampai mikir begitu, pilihannya paling dua."

Christian mengangkat dua jari. "Kalau nggak iri..." Satu jarinya turun. "...ya dia sendiri yang dari awal menganggap kejadian yang gue alami itu spesial."

Gito langsung diam namun Christian belum selesai. "Atau bonus kemungkinan yang ketiga."

"Apa?"

"Emang orangnya baperan."

"Lo gampang ngomong karena lo baru masuk."

Christian mengangguk. *"Exactly."* Dia menatap Gito. *"That's the point."*

Hening.

*"I'm not the type who catches feelings over every little thing."*

Nada suaranya tenang. "Orang nyebut nama gue sekali, gue nggak langsung mikir gue spesial. Orang ramah ke gue, gue nggak langsung bikin cerita sendiri. Orang ngobrol sama gue, gue juga nggak otomatis mikir ada sesuatu."

Christian mengangkat bahu. *"Maybe I'm just not that sentimental."*

"Lo ngomong sekarang."

"Dan lo ngomong seolah-olah semua fans harus punya pola pikir yang sama kayak lo."

**Telak.**

Ekspresi Gito berubah dan Christian tetap melihatnya entah karena sudah Lelah atau karena sejak tadi Gito terus menggunakan kata *fans* seperti sebuah pagar. Christian akhirnya mengatakan sesuatu yang selama ini hanya ada di kepalanya.

"Menurut gue..." Dia berhenti sebentar. "Fans yang benar-benar mendukung itu bukan orang yang sibuk menentukan sejauh mana idolnya boleh hidup."

Gito diam.

"Kalau dukungan berubah jadi keinginan buat ngatur siapa yang boleh dia temui, siapa yang boleh dia ajak bicara, atau kapan dia harus jaga jarak..."

Christian menatap lurus ke arah kakaknya. "...itu masih dukungan, atau cuma rasa memiliki yang dibungkus dalam balutan nama fandom?"

Sunyi, tidak ada jawaban untuk pertama kalinya Christian melihat rahang Gito sedikit mengeras. "Lo belum ngerti."

"Mungkin." Christian mengambil palunya. "Tapi gue juga nggak harus jadi sepuh dulu buat ngerti kalau idol tetap manusia."

Gito menatap Christian beberapa detik kemudian tanpa kata dia berbalik. "Terserah lo."

Gito berjalan keluar, Christian menunggu. Satu Langkah, dua langkah. Kemudian *Klik.*

Pintu benar-benar tertutup. Christian tetap diam tiga detik, empat detik, lalu wajahnya langsung berubah. Dia memiringkan kepala, meniru nada bicara Gito. *"Lo cuma fans, Chris. Lo harus sadar posisi."*

Tangannya bergerak seperti mulut yang sedang berbicara. "Nyenyenyenye." Dia mengambil paku. "Si paling sepuh."

Christian memasang paku pada titik yang sudah ditandai. Lalu menoleh sekali lagi ke pintu. "Untung gue masih inget lo kakak gue." Dia mengangkat palu. "Kalau nggak, udah gue getok pake nih palu."

Dia kembali ke pekerjaannya mengetuk paku dengan palu sambil menggerutu.

Beberapa menit kemudian akhirnya rak kecil itu terpasang. Christian mundur satu Langkah lalu dia memiringkan kepala. "Kayaknya miring."

Mundur lagi. "Atau Cuma mata gue aja?" Satu langkah lagi dan dia merasakan kakinya menginjak sesuatu. "Eh—"

Tubuhnya kehilangan keseimbangan untungnya tepat di belakangnya ada kasur.

*BRUUKHH!*

Christian terduduk, kejadian itu membuatnya membeku. Kemudian melihat ke bawah. terdapat selimut yang menjuntai disana dia menatap selimut itu seperti baru saja dikhianati. "Anjir..."

Christian mengambil selimut tersebut. "Siapa yang naro selimut di sini?!"

Hening, tentu saja. Itu kamarnya sendiri. tapi Christian tidak peduli, dia mengambil selimut itu mencengkeramnya. Lalu Christian mendekatkannya ke wajah, menatap penuh intimidasi "Pokoknya salah lo."

Selimut itu dilempar ke ujung Kasur, akhirnya Christian bangkit. Kemudian dia melihat kanan lalu kiri.

Kosong.

Tidak ada siapa-siapa, Christian langsung merapikan bajunya. "Bikin malu."

*TING!*

Christian memejamkan matanya sejenak lalu menoleh tajam ke arah Hp nya. "Lo lagi."

*TING!*

Christian mengambilnya, kesabarannya mulai habis. Gito, selimut, sekarang notifikasi. Lengkap sudah. Christian membuka X. Akun yang sejak awal gemar mengurus hidup orang lain itu masih aktif.

Postingan baru muncul, masih membahas foto clay, masih menghubungkan semuanya dan masih melempar pertanyaan seolah-olah pertanyaan tidak bisa membentuk tuduhan.

Christian menatap layar biasanya dia akan diam tapi malam ini? **'Saya akan lawan!'**

Christian akhirnya mengetik lalu menghapus, mengetik lagi, kemudian Christian tersenyum kecil. Kemudian menekan tombol, posting balasan akhirnya terkirim.

Balasan Christian langsung muncul.
@akun_tubir: *"Perpustakaan kebetulan, Live kebetulan. Sekarang tempat clay juga kebetulan? Kadang yang bikin penasaran bukan cuma orangnya, tapi kenapa selalu orang yang sama yang muncul."*
↳ @Christian: *"UU No. 1 Tahun 2023 KUHP Pasal 433 jo. Pasal 441. Punya banyak waktu luang? Nih bahan bacaan yang mungkin lebih berfaedah. Gue nggak pinter hukum, tapi bukan berarti buta juga. Kalo memang mau meet up buat bahas soal ini, ayo atur jadwal, tenang gue chill orangnya."*

Christian meletakkan Hp. Lima menit. Hanya butuh lima menit beberapa postingan lama mulai hilang. Satu unggahan dihapus, kemudian satu lagi. Beberapa balasan yang tadinya agresif mendadak berubah menjadi lebih hati-hati. Christian melihatnya.

"Kan." Dia menggeleng. "Kalau cuma spekulasi paling berani.Pas dikasih bahan konkret mulai bersih-bersih."

Tiba-tiba dua akun yang sangat dia kenal muncul di bawah balasannya.
↳ @Justin: *"Baru buka X langsung unlock fitur debat public, selamat bro."*
Christian memejamkan mata dan menghela nafasnya. Dua orang ini lagi.

↳ @Ollan: *"Internet memang tempat unik, orang lain sibuk hidup, sebagian orang sibuk nyusun teori hidup orang lain."*
↳ @Christian: *"Kalian berdua diem."*
↳ @Justin: *"Nggak bisa ini sejarah."*
↳ @Ollan: *"Rare moment: Christian marah tapi tetap sopan."*
Christian menutup wajah. "Dua monyet."

Tapi sudut bibirnya naik. Christian kembali scrolling, Kemudian jarinya berhenti. Salah satu akun yang ikut berkomentar menggunakan foto profil seorang anak berseragam sekolah dasar.

Christian memperbesar. Lalu menyipitkan matanya seolah sedang meyakinkan dirinya sendiri bahwa apa yang dia lihat tidak salah.

Kemudian Christian mengecilkannya lagi. "...Oh, Jesus." Dia bersandar dan menghela nafas. "Jadi bocah-bocah begini yang gue hadepin?"

Christian scroll lagi. Satu akun, dua akun, tiga akun kemudian berhenti pada akun lain. Foto seorang pria yang jelas jauh lebih tua.

"Nggak deng." Dia membaca komentarnya. "Ada juga om-om bangkotan yang nggak ada kerjaan."

Scroll. Christian mengernyit.

"Cowok." Scroll sedikit. "Udah tua." Dia membaca satu komentar lagi. "Kok mulutnya lemes amat, yak?"

Christian menggeleng pelan. Semakin lama membaca dia justru semakin dibuat bingung.

"Buset..." Dia menjatuhkan tubuh ke sandaran kursi. "Apa kagak stres, ya member JKT48 ngadepin orang-orang kayak gini?"

Dan untuk pertama kalinya malam itu, Christian membayangkan posisi Kathrina. Bukan dirinya kalau baru beberapa jam namanya dibahas saja sudah sebising ini...

Bagaimana rasanya menjalani itu bertahun-tahun?

Pada malam yang sama Kathrina sedang berada di rumah Christy dia tidak sendirian. Marsha ada di sana serta dua wajah yang sudah tidak lagi menjadi member aktif, tetapi tetap saja sulit benar-benar dipisahkan dari lingkaran pertemanan mereka Adel dan Zee.

Awalnya malam itu berjalan biasa. Makanan, obrolan, cerita random sampai Christy yang sedang memainkan ponsel tiba-tiba bersuara. "Eh guys..."

"Kenapa?"

"Yang tadi dibahas orang..."

Kathrina langsung tahu tidak perlu menyebut nama Marsha langsung mendekat. "Masih lanjut?"

"Kayaknya..." Dia berhenti dan membaca beberapa komentar. "Christian bales."

Kathrina menoleh tidak terlalu cepat, tidak terlalu lambat. Biasa saja setidaknya dia mencoba terlihat begitu.

"Bales apa?"

Christy menunjukkan layer mereka mulai kompak mendekat dan membaca. Beberapa detik hening, kemudian Adel tertawa. "Buset pakai pasal."

Marsha ikut melihat dan menambahkan "Dia kesel kayaknya."

Christy kembali merebut Hp-nya "Tapi masih sempet bilang chill."

"Orang chill nggak perlu bilang dirinya chill." Zee langsung tertawa.

Kathrina hanya tersenyum kecil. "Memang begitu orangnya."

Semua mata langsung beralih menatap kearahnya.

"...kenapa?"

Adel dan Zee reflek bersamaan. "Nggak."

Marsha mengangguk-anggukkan kepala "Yup, nggak ada."

"Kalian aneh."

Adel kemudian mengambil ponselnya sendiri. "Akun Christian yang mana? coba lihat"

"Ini ussername nya."

Adel mencarinya saat suda ketemu dia masuk ke profil. Scroll sedikit. Kemudian... "Wow!"

"Kenapa?"

Adel memperhatikan salah satu foto Christian lalu nyeletuk dengaan santai. "Cakep juga."

Zee langsung ikut melihat. "Mana lihat?"

Adel menunjukkan.

"Oh."

Kathrina ikut melihat sekilas terlihat biasa saja, tidak ada reaksi berlebihan. Christian memang Christian. Teman? Mungkin Fans? Christian sendiri mungkin belum tahu.

Tapi sejauh ini...

Kathrina tidak pernah merasa terganggu olehnya ketika bertemu di sekitar theater, Christian tidak pernah berusaha mencari perhatian berlebihan. Tidak memaksa percakapan, tidak bertingkah seolah-olah mereka lebih dekat daripada kenyataannya.

Dan ketika mereka bertemu di luar...

Entah perpustakaan, golf atau tempat clay sore tadi. Christian melakukan hal yang jauh lebih sederhana. Dia memperlakukannya sebagai manusia bukan sebagai seseorang yang harus terus tampil sempurna.

Adel masih lanjut scrolling. "Postingannya dikit."

"Kayaknya emang bukan anak sosmed."

Marsha melirik Kathrina. "Tin."

"Hm?"

"Kamu nggak mau cerita sesuatu?"

Kathrina mengernyit. "Cerita apa?"

"Clay."

Kathrina langsung diam hanya sepersekian detik. "Kenapa clay?"

"Kalian tadi bikin clay, kan?"

"Iya."

"Terus?"

"Terus bikin clay."

"Terus?"

"Pulang."

Christy menyipitkan mata. "Masa gitu doang."

"Kalian apaan sih"

Adel tertawa kecil. "Udah, jangan dikeroyok."

Kathrina mengangguk. "Tuh dengerin, jadi orang jangan kepo"

"Nanti juga cerita sendiri."

"Adel!"

Ruangan langsung dipenuhi tawa dan tidak satu pun dari mereka tahu. Bahwa sekarang ada sebuah clay kecil milik Kathrina yang berada di kamar Christian. Begitu pula sebaliknya.

*TOK!*

Christian masih sibuk, dia masih mengetuk paku kemudian menggoyangkan raknya. "Hm."

Sudah kokoh sebenarnya sudah dari tadi. Tapi Christian masih merasa belum puas.

*TOK!*

Dari kamar sebelah terdengar suara. "Berisik!"

Christian berhenti, menatap kearah sumber suara lalu kembali menatap dinding. Kemudian senyum jail muncul. Christian mengangkat palu lagi. "I want you..." *TOK!* "Jeng... jeng... jeng..." *TOK!* "I need you..." *TOK!* "Jeng... jeng... jeng..." *TOK!*

Christian menahan tawa lalu Kembali menggerakkan jari tangannya seolah berbicara "Nyenyenyek."

Dari luar kamar, akhirnya terdengar suara yang jauh lebih berbahaya daripada Gito. "Adek!"

Palu Christian langsung berhenti di udara matanya membesar.

"Berisik! Ngapain sih?!"

Christian mengerjap, sekali, dua kali dia kemudian melihat palu lalu berpindah melihat dinding.

Kemudian, *Tik... tik... tik...* Sangat pelan. Christian menjulurkan lidah sedikit sambil mengetuk. *Tik...* Seperti seorang kriminal yang berusaha tidak tertangkap. *Tik... tik...*

"...dikit lagi." Dia menggoyangkan rak tidak bergerak. *"Nice."*

Akhirnya, Christian mengambil kotak akrilik. Meletakkannya di atas rak tersebut. Kemudian memasukkan clay Kathrin. Dia mundur sedikit. Memperhatikan. "Nanti gue beli Lego kecil buat nemenin..."

Dia berhenti sejenak lalu melihat bentuk clay tersebut. Memiringkan kepala ke kiri lalu ke kanan. "...kelinci?" Diam. "Katanya."

Dia tertawa kecil Christian hampir berjalan menuju kasur ketika langkahnya berhenti. Ada sesuatu yang tiba-tiba dia ingat matanya berpindah dari clay ke meja belajar.

Christian akhirnya berjalan mendekat. Membuka salah satu laci. Menggeser beberapa benda.

Akhirnya dia menemukan sebuah surat kecil. Surat yang sudah disimpan cukup lama, surat yang dia dapatkan saat pertama kali menonton konser JKT48.

Hari pertama dia benar-benar mengenal grup itu. Hari pertama dia melihat wajah Kathrina. Saat itu para member membagikan cookie kepada para fans. Dan dari sekian banyak kemungkinan Kathrina yang memberikannya kepada Christian.

Kebetulan pertama, kemudian Christian baru mengetahui tulisan kecil di dalamnya juga dibuat oleh Kathrina.

Christian membuka surat tersebut. Tulisan sederhana itu masih ada.

*"Jangan lupa tersenyum. Karena mungkin, senyummu juga bisa membuat seseorang bahagia."*

Christian terdiam. Tidak ada komentar sarkastik. Tidak ada "biasa aja". Tidak ada pembelaan.

Hanya...

Sudut bibir yang perlahan terangkat dia melihat clay yang sudah berada didalam akrilik. Kemudian surat di tangannya. Sebuah ide muncul.

Christian mengambil lidi kecil dari perlengkapan kerajinan yang dia punya. Sedikit lem untuk membuat penyangga sederhana. Setelah memastikan kering, Christian memasukkan surat itu ke dalam kotak akrilik dan menyandarkannya pada penyangga kecil di belakang clay.

Dia mundur, Clay kecil, surat pertama yang menjadi awal pertemuan dan banyak kebetulan yang terjadi diantara mereka. Dua benda dari dua hari yang berbeda. Dua kebetulan yang sama-sama berhubungan dengan orang yang sama.

Christian mengangguk puas.

*"Perfect."* Dia berkacak pinggang. "Wow..."

Christian membayangkan akun-akun yang sejak tadi ribut. "Kalau orang-orang gila itu tahu begini, apa nggak gosong mereka?"

Dia terkekeh Tanpa Christian sadari Seseorang hampir melewati kamarnya. Langkah itu berhenti Dari celah pintu yang belum sepenuhnya tertutup Orang tersebut bisa melihat Christian.

Rak baru, Kotak akrilik, Clay dan sebuah surat kecil yang sengaja dipajang di belakangnya tidak perlu mendengar penjelasan, tidak perlu bertanya. Setelah semua yang terjadi hari ini...

Tidak sulit menyimpulkan bahwa setidaknya salah satu benda di dalam kotak itu memiliki hubungan dengan Kathrina. Christian sama sekali tidak menyadari keberadaan orang tersebut.

Dia sudah terlalu Lelah Christian berjalan menuju Kasur menjatuhkan tubuhnya, lalu menghela napas Panjang. Kemudian menarik selimut. Selimut yang beberapa menit lalu dia salahkan atas seluruh kesialannya. Matanya perlahan terpejam. "Harusnya gue beli yang pake LED tadi..."

Beberapa menit berlalu, napas Christian mulai teratur. Perlahan dia tertidur.

Pintu kamarnya perlahan bergerak, seseorang masuk tidak ada suara hanya siluet yang berhenti di depan rak. Menatap kotak akrilik tersebut cukup lama. Clay, surat semua tertata rapi.

Terlalu rapi untuk sesuatu yang katanya tidak berarti apa-apa, tangan orang itu yang berada di samping tubuhnya. Perlahan mengepal dan malam itu Christian tidur tanpa mengetahui satu hal.

Rumor di luar rumah mungkin mulai menghapus jejaknya. Namun di dalam rumahnya sendiri. Seseorang baru saja menemukan alasan baru untuk merasa terganggu.
`
 },
{
title: "BUKAN LAGI SEKEDAR KEBETULAN",
    text: `
Malam itu...

Siluet seseorang masih berdiri di depan rak kecil kamar Christian. Tatapannya tidak berpindah dari kotak akrilik yang ada di sana di dalamnya. Sebuah clay kecil dan sebuah surat.

Awalnya mungkin hanya terlihat seperti benda biasa tapi semakin lama dilihat, semakin jelas. Surat itu, tulisan tangan itu, nama yang tertulis di bagian bawah.

**Kathrina.**

Orang itu sudah mengetahui jawabannya. Clay tersebut bukan sekadar pajangan ada alasan kenapa Christian menyimpannya, ada alasan kenapa dia membeli kotak akrilik dan ada alasan kenapa sebuah surat kecil ikut diletakkan di dalamnya.

Tangannya perlahan terangkat. Hampir menyentuh kotak akrilik itu, namun berhenti. Beberapa detik, jari-jarinya mengepal kecil, kemudian tangannya kembali turun dia mengurungkan niatnya.

Tanpa mengatakan apa pun...

Orang itu berbalik melihat kearah Christian yang masih tertidur pulas lalu perlahan berjalan meninggalkan kamar Christian.

Sementara pemilik kamar tersebut masih tertidur lelap. Tidak tahu bahwa malam itu seseorang melihat sisi dirinya yang bahkan tidak pernah dia ceritakan kepada siapa pun.

**╔════════════════════════╗**
** .................3 MONTHS LATER**......................
**╚════════════════════════╝**

Waktu berlalu tanpa menunggu siapa pun. Tiga bulan terakhir membawa banyak perubahan, ada hubungan yang semakin dekat, ada perasaan yang semakin sulit dijelaskan ada batas yang masih harus tetap dijaga dan pagi itu sebuah notifikasi kecil menjadi awal dari cerita berikutnya.

*BZZT...*

Suara getaran ponsel terdengar di atas meja Christian yang masih setengah sadar mengambil ponselnya, matanya masih berat namun ketika melihat layar. Dia langsung membuka mata. Bukan karena pesan pribadi tapi karena grup yang sangat dia kenal.
b|4 SEHAT 0 WARAS|

Nama grup yang entah kenapa masih bertahan mungkin karena memang isinya lebih sering membuat masalah daripada solusi.
Ollan: *"Bangun. Event."*
Christian membaca sekilas lalu meletakkan Hp-nya dan menenggelamkan wajahnya kedalam bantal

Namun notifikasi pesan kembali masuk
Christian: *"Jam segini?"*
Balasan muncul cepat.
Justin: *"Pagi adalah waktu terbaik untuk mengambil keputusan."*
Christian: *"Kalian jangan bilang..."*
Ollan: *"JKT48."*
Christian langsung menutup mata lagi. “Ah..." Dia sudah bisa menebak.
Daniel: *"Personal meet and greet, 2-shot, sama theater sementara di Surabaya."*

Christian membaca pesan Daniel tiga bulan terakhir banyak hal berubah, namun dia masih sama.

Masih Christian masih orang yang awalnya bahkan tidak mengerti kenapa fans bisa begitu menikmati dunia idol.

Tapi sekarang...

Dia sudah tidak merasa aneh lagi, dia tahu kenapa orang datang, kenapa orang menunggu, kenapa satu momen kecil bisa berarti. Namun tetap saja pergi ke event?

Christian mengetik.
Christian: *"Kayaknya gue nggak ikut."*

Tidak sampai sepuluh detik.
Ollan: *"Nggak menerima penolakan."*
Christian: *"Gue belum bilang apa alesan gue nggak ikut ya."*
Ollan: *"Justru karena gue kenal lo."*
Ollan: *"Lo pasti mikir lima puluh alasan buat nolak."*
Lalu tidak lama sebuah file masuk. Ollan mengirim foto tiket. Tiket tersebut adalah tiket Personal Meet and Greet, 2-shot dan theater sementara. Christian langsung melihat.
Christian: *"Ini apaan?"*

Ollan: *"Gue punya prinsip kalau soal lo, beli dulu baru minta persetujuan."*
Christian: *"Itu bukan prinsip. Itu maksa."*
Ollan: *"Karena gue tahu selagi barangnya masih ada, lo ikut atau nggak, ujung-ujungnya lo tetap bayarin tiket ini."*
Christian terdiam sialnya, itu benar.
Ollan: *"Kalau nggak gue bakal teriak depan rumah lo."*
Ollan: *"Tapi kalau Justin… Nah, baru gue takut."*
Beberapa detik kemudian.
Justin: *"P, maksud?"*

Ollan: *"Lo pelit anjir."*
Ollan: *"Bisa rugi gue. Tiket lenyap duit juga ikut lenyap. In this economy bro"*
Balasan Justin datang dengan cepat.
Justin: *"Yuyur... Kit my heart."*
Christian langsung mengernyit, dan disaat dia mengirimkan pesan.
Daniel, Ollan & Christian: *"Alay."*
Tiga pesan masuk hampir bersamaan.
Justin: *"Kompak banget nyerang gue."*

Christian akhirnya tertawa kecil dan tanpa sadar dia sudah menyimpan file tiket yang tadi Ollan kirimkan untuk nanti dikomfirmasi dan ditukarkan.



Beberapa jam kemudian Christian berdiri di kamarnya sebelum pergi. Ada satu hal yang ingin dia lakukan dia melihat rak dinding yang sudah berbeda dari tiga bulan lalu.

Sekarang kotak akriliknya memiliki tambahan. Lampu LED kecil di bagian atas yang tertempel pada penutup akrilik tersebut cahaya lembut-nya membuat clay kecil itu terlihat lebih jelas.

Christian tersenyum tipis.

Bukan hanya itu di samping clay tersebut ada sebuah figure mini. Christian mengambil Hp nya, kemudian mengarahkannya ke rak. *Klik, cekrek...*

Satu foto tersimpan. Dia melihat hasilnya. Clay, surat dan figure kecil **Momonga.**

Karakter Chiikawa yang entah bagaimana ikut masuk ke dalam hidupnya.

Padahal awalnya...

Christian bahkan tidak tahu apa itu tapi karena satu orang menyukainya dia jadi tahu.

"Kenapa gue ikut-ikutan?"

Dia menggeleng. Namun tetap menyimpan foto itu. Karena satu hal nanti, dia ingin menunjukkan ini ke Kathrina. Bukan untuk pamer, bukan mencari perhatian. Dia hanya ingin memberitahu bahwa Clay milik Kathrina aman bersamanya.

Tiga bulan terakhir membuat semuanya berubah. Christian dan Kathrina memang semakin dekat. Tapi bukan dalam arti yang sering dibicarakan orang. Tidak ada hubungan rahasia. Tidak ada sesuatu yang melewati batas.

Kathrina masih seseorang yang dulu hanya dia lihat di panggung sekarang menjadi seseorang yang bisa dia ajak bercanda dan Christian akhirnya tidak malu lagi mengakui bahwa sekarang oshinya adalah **Kathrina.**

Beberapa hari sebelumnya Christian membuka website JKT48. Halaman member, namanya sudah tersimpan, member favorit. **Kathrina.** Dan tentu saja dua orang yang ada di belakangnya langsung bereaksi.

-"Masih nggak percaya."

Christian menoleh sedangkan Justin menunjuk layar. -"Dulu orang yang bilang 'ngapain hafal nama idol'."

Ollan menyambung. -"Sekarang buka website resmi buat lihat oshi."

-"Terus?"

Daniel tersenyum. -"Nggak apa-apa."

-"Kenapa lihat-lihat?"

-"Lucu aja."

-"Lucu apanya?"

-"Perkembangan karakter."

-"Game kali."

-"Emang."

-"Diam."

Namun kali ini, dia tidak menutup halaman tersebut, tidak menyembunyikannya. Karena dia sudah tidak merasa perlu.



Saat hendak keluar rumah Christian berhenti dia melihat Gito berada di ruang Tengah, tatapan mereka bertemu tidak seperti dulu. Ada sesuatu yang berubah.

Gito melihat Christian yang sudah rapi membawa tas, barang bawaan dan ekspresi yang jauh lebih santai. "Masih lanjut?"

Christian tahu maksudnya namun dia hanya mengambil kunci mobil. "Iya."

"Lo nggak takut?"

Mendengar itu pergerakan Christian terhenti. "Takut apa?"

"Komentar orang."

Christian mengangkat bahu. "Kalau orang lain boleh melakukan sesuatu yang mereka suka..." Dia memakai sepatu. "Kenapa gue nggak?"

Gito diam.

"Gue nggak ngerasa merugikan siapa-siapa." Dia berdiri. "Gue ngeluangin waktu gue sendiri, gue keluarin uang gue sendiri, dan gue Cuma nikmatin hobi gue." Dia melihat Gito. "Gue juga nggak berhutang apa pun ke siapa pun. Lagian, kenapa gue harus peduli omongan orang?"

Tidak ada nada marah, tidak ada tantangan, hanya pernyataan. Christian kemudian berjalan menuju pintu. Gito tetap diam sampai tangan Christian menyentuh knop pintu.

"Lo berubah."

Mendengar itu langkah Christian terhenti tangannya masih berada di knop pintu. Beberapa detik Christian menghela nafas pelan lalu hanya kepalanya yang menoleh. "Gue nggak digigit apa pun."

Gito diam.

"Jadi gue masih manusia." Dia membuka pintu sedikit. "Gue nggak berubah jadi Spiderman." Sedikit jeda. "Atau Batman."

Dia kembali menghela napas kecil.

"Atau Hero yang lainnya. Gue Christian dan gue masih manusia." Christian tersenyum tipis. "Udah ya." Dia kembali membuka pintu. "Gue berangkat."

Kemudian menambahkan. "Kalau lo juga mau pergi, hati-hati di jalan. Btw... tenang, gue masih inget batas"

Christian akhirnya pergi Gito sendiri hanya melihat pintu yang tertutup karena benar dia juga akan pergi hari ini, tapi bukan dengan Christian, Daniel, Justin, atau Ollan ada circle nya sendiri dan mungkin itulah masalahnya.


Beberapa menit kemudian tepat saat Christian akan membuka pintu mobil, ponselnya kembali berbunyi.
Ollan: *"P."*
Christian: *"Apa?"*
Ollan: *"Jemput rumah Daniel, kita satu mobil aja biar nggak ribet."*
Christian langsung membalas.
Christian: *"Kenapa harus mobil gue?"*
Ollan: *"Mobil lo enak kagak ada Stella jeruk."*
Christian berhenti.

Ollan: *"Kalau mobil Justin... Gue bisa mati."*
Balasan datang cepat.
Justin: *"Gue lagi nih?"*
Ollan: *"Mobil lo bau, anjir..."*
Justin: *"Heh mulut, gue lakban ya"*
Ollan: *"Awokawokawok... Kidding brou."*
Christian hanya menggeleng tiga bulan berlalu tapi satu hal tidak berubah. Teman-temannya tetap menyebalkan dan mungkin itulah kenapa dia masih nyaman bersama mereka.

Bagaimanapun tidak dapat dipungkiri jika kedua manusia itu tidak ada mungkin pertemanan mereka akan sedikit lebih sepi.

Sementara itu di tempat lain Kathrina juga sedang bersiap bersama Marsha, Christy, dan Indah. Hari ini bukan hanya tentang panggung. Bukan hanya tentang perform. Tapi tentang bertemu orang-orang yang selama ini mendukung mereka.

Dan tanpa mereka sadari salah satu nama yang beberapa bulan terakhir cukup sering muncul akan kembali datang. Bukan sebagai rumor, bukan sebagai bahan pembicaraan. Tapi sebagai seorang fans. Seseorang yang perlahan mulai memahami dunia mereka. Seseorang yang mulai mengerti apa itu JKT48.
`
 },
{
title: "MENGAMATI DALAM DIAM",
    text: `
Christian sudah berada di balik kemudi ketika ponselnya kembali berbunyi.

*BZZT...*

Nama grup itu muncul lagi.
b|4 SEHAT 0 WARAS|
Ollan: *"Posisi?"*
Christian melirik layar yang terpasang di holder.
Christian: *"Jalan."*

Ollan: *"Berapa menit?"*
Christian kembali membalas.
Christian: *"Maps ada."*
Ollan: *"Gue nanya lo."*
Christian: *"Gue bukan Google Maps."*
Beberapa detik kemudian.
Justin: *"Titip minum."*
Christian:
"..."
Christian: *"Gue bukan supir ataupun GoFood"*

Justin: *"Sahabat."*
Ollan: *"Sahabat yang punya mobil."*
Christian menghela napas panjang, namun mobilnya tetap berbelok menuju minimarket terdekat, karena seberapa pun menyebalkannya mereka Christian tetap membelikan minum. Gengsi boleh tapi kebiasaan tetap menjadi kebiasaan. "Kenapa gue temenan sama mereka..."

Sementara itu di rumah Daniel. Situasinya tidak jauh berbeda dari biasanya Ollan berdiri di depan cermin sambil memperbaiki rambutnya untuk kesekian kali. Justin duduk tidak jauh darinya sambil sibuk memilih sesuatu di ponsel.

"Menurut lo ini bagus?"

Justin bahkan tidak melihat. "Nggak."

"Lo belum lihat."

"Gue tahu muka lo."

Ollan menoleh. "Anjing."

"Terima kasih."

"Ini rambut gue, bagus kagak. Woi lihat dulu sini"

Justin akhirnya melihat dia diam dua detik. "Nggak ngaruh."

Ollan mengambil bantal, Justin langsung berdiri. "WOI."

Dan seperti biasa dua manusia itu mulai sibuk dengan dunia mereka sendiri. **Daniel?**

Dia duduk di sofa dan hanya diam Hp nya berada di tangan. Tapi sejak tadi tidak ada satu pun yang benar-benar dia baca. Pikirannya berada di tempat lain. Tentang seseorang yang sebentar lagi datang menjemput mereka.

**Christian.**

Lebih tepatnya Christian dan Kathrina.  Daniel tidak pernah mengatakan ini kepada Justin begitupun juga dengan Ollan apalagi Christian. Tapi selama tiga bulan terakhir Daniel memperhatikan bukan karena ingin ikut campur. Justru karena dia mengenal Christian cukup lama untuk tahu ketika ada sesuatu yang berbeda.

Dan yang membuat Daniel khawatir bukan rumor, bukan akun X bukan pula omongan fans. Itu semua bisa hilang yang lebih sulit hilang adalah perasaan kalau suatu hari benar-benar tumbuh. Daniel tahu hubungan Christian dan Kathrina sejauh ini tidak melewati apa pun.

Teman, fans dan idol. Dua orang yang kebetulan beberapa kali bertemu sesederhana itu. Namun justru karena sederhana keduanya terlihat semakin nyaman. Dan kenyamanan bisa menjadi sesuatu yang rumit jika dibiarkan tumbuh tanpa disadari.

Daniel menghela napas pelan.

Dia takut Christian suatu hari jatuh terlalu dalam tapi kalau hanya Christian mungkin masih lebih mudah. Yang membuatnya lebih khawatir adalah kemungkinan sebaliknya. Bagaimana kalau Kathrina juga mulai terlalu nyaman?

Pada akhirnya salah satu bisa terluka atau keduanya. Dan Kathrin berada pada posisi yang jauh lebih rumit. Ada banyak orang yang mendukungnya, ada ekspektasi, ada batas, dan ada dunia yang tidak sesederhana dua orang yang kebetulan nyaman ketika berbicara.

Daniel menatap layar ponselnya yang gelap. Selama mengenal Christian dia belum pernah melihat sahabatnya memandang perempuan lain seperti Christian memandang Kathrina.

Bukan tatapan berlebihan, bukan pula seperti orang jatuh cinta dalam satu malam, melainkan tatapan seseorang merasa sangat kagum.

Justru itu masalahnya Christian terlihat terlalu nyaman dan Daniel tahu satu fakta lain. Fakta yang bahkan mungkin belum Christian sadari.

**Kathrina adalah tipe Christian.**

Pikiran Daniel mundur jauh. Jauh sebelum theater, jauh sebelum konser bahkan sebelum Christian tahu apa itu JKT48. Saat itu hanya mereka berdua. Obrolan random yang seharusnya sudah dilupakan.

-"Chris, gue kepo deh."

Christian yang sedang memainkan ponselnya bahkan tidak melihat. -"Apaan?"

-"Tipe lo yang kayak gimana?"

Christian akhirnya menoleh. -"Tipe apaan?"

-"Cewek lah, goblok."

-"Oh."

-"Kenapa 'oh'?"

Christian berpikir sebentar tidak serius, tidak pula malu. Hanya pertanyaan biasa dari seorang teman. -"Gue suka yang apa adanya."

-"Cuma itu?"

Christian menyandarkan tubuhnya. -"Nggak tahu kenapa, gue lebih suka orang yang bawel."

-"Bawel?"

-"Iya, sama cerewet juga."

-"Lo mau punya pacar apa alarm?"

Christian tertawa. -"Galak juga nggak masalah."

-"Masokis."

-"Najis."

Christian tersenyum tipis. -"Berkesan aja"

Christian berpikir sejenak lalu kembali melanjutkan kalimatnya. -"Daripada orang yang dari awal sibuk jaga image. Gue lebih suka yang ngomong tinggal ngomong, kesel ya kesel, seneng ya seneng."

-"Yang apa adanya."

-"Yup, that's right."

Percakapan itu berhenti sampai di sana tidak penting, setidaknya dulu. Tapi sekarang? Daniel memejamkan mata sebentar.

Bawel, cerewet, kadang galak dan apa adanya.

"...anjir."

Ollan langsung menoleh. "Kenapa?"

Daniel tersadar. "Nggak."

"Kesurupan?"

"Lo yang kesurupan."

Ollan menyipitkan mata. "Daritadi lo bengong."

"Gue lagi mikir."

"Oh my God, Bahaya."

"Kenapa?"

"Jarang."

Daniel langsung mengambil bantal dan melemparkannya Justin dan Ollan langsung menghindar. "WOI!"

Daniel tertawa pikirannya kembali tertutup dan untuk sekarang dia memilih diam. Karena mungkin Daniel terlalu jauh berpikir. Mungkin semua ini memang sesederhana Christian punya oshi. Kathrina punya seorang fans yang kebetulan menyenangkan diajak bicara.

Tidak lebih dan selama keduanya masih tahu batas Daniel tidak punya alasan untuk ikut campur. *Belum.*

*TIN! TIN!*

Klakson terdengar dari luar Ollan langsung berdiri. "Supir datang."

"Jangan bilang begitu depan Christian."

Justin mengambil tas. "Kenapa?"

"Nanti ditinggal."

"...masuk akal."


Perjalanan mereka tidak pernah benar-benar tenang. Justin menguasai playlist, yang membuat Ollan protes. Daniel beberapa kali menyuruh keduanya diam. Christian hanya menyetir sambil sesekali menyesali keputusan membawa tiga manusia tersebut dalam satu kendaraan.

"Chris."

"Hm?"

"Nanti 2-shot sama siapa?"

"Nggak tahu."

Justin langsung menoleh dari kursi belakang. "HAHAHAHA."

"Kenapa?"

"Masih gengsi."

"Gengsi apaan?"

"Tiket Kathrina udah di tangan."

"Terus?"

"Masih 'nggak tahu'."

"Kan bisa berubah."

"Ke siapa?"

Christian diam.

"Nah."

"Berisik.”

"Website favorit member siapa?"

"Kathrina."

"Anjay, sekarang udah berani."

"Emang kenapa?"

"Perkembangan karakter."

"Gue turunin kalian di tol."

"Oke maaf." Dua detik. "Fans Kathrin."

"OLLAN."

Mobil kembali penuh tawa Daniel ikut tertawa namun sesekali tatapannya berpindah pada Christian dan pikirannya kembali pada percakapan lama tadi.


Beberapa waktu kemudian Surabaya akhirnya menyambut mereka. Begitu mobil berhenti dan keempatnya turun, suasana event sudah terasa bahkan sebelum mereka benar-benar masuk. Fans berlalu-lalang.

Beberapa membawa merchandise. Ada yang sibuk mengobrol, ada yang mengambil foto. Ada pula yang sudah membahas jadwal theater sementara nanti.

Christian menutup pintu mobil. Ollan tiba-tiba menyikut Justin. Keduanya saling melihat. Tatapan yang sangat tidak Christian sukai.

"Apaan?"

Ollan menunjuk ke depan. "Chris."

"Hm?"

"Tuh Kathrina."

Christian refleks menoleh. Cepat terlalu cepat. Justin langsung menutup mulut menahan tawa.

Christian melihat ke arah yang ditunjuk dan disana hanya ada sebuah poster besar Kathrina berdiri di area event. "..."

Justin langsung tertawa. "Ketipu."

"Lah bener itu Kathrina, cok."

Christian perlahan menoleh dan Ollan sudah memasang wajah polos seperti tanpa dosa. "Gue nggak bohong."

"Itu poster."

"Iya posternya, tapi itu Kathrina kan?"

"Secara teknis benar."

Christian mengangguk pelan. "Oke suka-suka kalian aja. Tapi nanti kalian pulang sendiri"

Christian mengambil kunci mobil. *BIP!* Mobil terkunci.

"WOI."

"CHRIS."

Daniel langsung tertawa. "Makanya jangan dikerjain terus."

"Dia sensitif sekarang."

"Gue tinggal."

Ollan langsung merangkul bahunya. "Bercanda, fans Kathrina."

"Jangan sentuh gue."

"Oshi ada di poster aja refleks."

"Gue kira kalian serius."

"Berarti kalau Kathrina beneran ada—"

"Mulut lo bisa diem nggak?"

"Nggak."

Daniel tersenyum sambil menggeleng. "Itu pertanyaan yang jawabannya udah kita tahu."

Mereka akhirnya berjalan masuk untuk Christian. Ini masih terasa baru, tiga bulan memang cukup untuk membuatnya lebih mengenal JKT48. Tapi belum cukup untuk membuat semua hal terasa biasa. Personal meet and greet, 2-shot, theater sementara, dan format theater kali ini berbeda.

Member yang biasanya berada di atas stage nantinya bisa turun mendekati area fans, menyapa, bahkan mengobrol singkat sebelum kembali melanjutkan perform.

Ollan sudah antusias sejak tadi. Justin pura-pura santai. Daniel seperti biasa, dia terlihat normal. Christian? Dia melihat sekitar, tidak ada ekspresi berlebihan. Tapi Ollan tahu. "Senengkan lo."

"Biasa aja."

"Kalimat favorit."

"Emang biasa."

"Nanti kalau ketemu Kathrina jangan kaku lagi kayak kanebo kering."

"Gue nggak kaku."

Ketiganya langsung melihat Christian. "Chris."

"Apa?"

"Lo kaku."

"Banget."

"Kayak triplek."

"Kalian temen gue apa haters?"

"Multifungsi."

Christian menggeleng, namun sebelum mereka berjalan lebih jauh. Daniel tiba-tiba melambat ada beberapa orang di depan.

Sekelompok fans, awalnya Daniel tidak terlalu memperhatikan sampai salah satunya menoleh, Daniel mengenal wajah itu. **Gito.**

Christian juga melihatnya langkahnya tidak berhenti hanya sedikit melambat, di samping Gito ada tiga orang. Circle yang berbeda.

Orang-orang yang sudah jauh lebih lama berada di fandom dibanding Christian. Dan dari cara salah satu dari mereka melihat Christian, sepertinya nama Christian bukan sesuatu yang asing. "Chris."

"Kak."

Sederhana, tidak ada masalah, sampai salah satu teman Gito bernama Raka melihat Christian dari atas sampai bawah. "Ini adik lo?"

"Iya."

"Yang kemarin rame?"

Hening kecil muncul Ollan langsung melirik Justin, Justin melirik balik Daniel hanya memperhatikan.

Sedangkan Christian?

Dia masih tetap biasa saja. "Kalau yang dimaksud Christian, iya."

Raka tersenyum tipis. "Baru beberapa bulan, kan?"

"Iya."

"Cepat juga dikenal orang."

"Bukan target gue." Jawabannya ringan.

"Tapi lumayan."

"Apanya?"

"Baru masuk fandom, nama udah dibahas."

Christian mengangkat bahu. "Kalau ukuran pencapaian fandom itu dibahas akun X, kayaknya gue salah masuk."

Daniel menundukkan kepala menahan senyum. Justin langsung membuang muka. Ollan menggigit bibir bagian dalam. Gito akhirnya bersuara. "Chris."

"Apa?"

"Nggak usah."

"Gue cuma jawab."

Raka tertawa kecil. "Santai. Gue juga cuma ngobrol."

"Gue juga santai."

Dan itulah masalahnya Christian benar-benar terlihat santai tidak defensive atau kesal, tidak terpancing. Dia masih berbicara dengan tenang. Sampai seorang teman Gito yang lain ikut bicara. "Datang buat meet and greet juga?"

"Iya."

"Kathrina?"

"Iya." Jawaban itu keluar tanpa ragu Gito langsung menoleh, Daniel menyadarinya.

Tiga bulan lalu, Christian mungkin akan segera menghindar mengganti topik atau menjawab *"lihat nanti".* Sekarang? Christian bahkan tidak berkedip.

"Udah resmi jadi oshi berarti?"

"Dari beberapa waktu lalu."

"Wah."

"Kenapa?"

"Nggak. Cuma cepat aja."

Christian tersenyum tipis. "Emang ada minimal masa percobaan?"

Hening, Justin hampir tersedak ludah sendiri. Daniel langsung menyentuh lengan Justin. Sebuah kode agar Justin diam.

"Nggak ada."

"Yaudah." Christian memasukkan tangan ke saku. "Berarti aman."

Sederhana tidak kasar, tapi cukup Gito masih diam tatapannya berpindah dari Christian ke teman-temannya. Christian akhirnya melihat jam.

"Gue duluan ya, kak." Dia mengangguk sopan kepada yang lain. "Mari mas."

Daniel ikut mengangguk. "Duluan."

Justin dan Ollan? Ajaibnya mereka juga diam. Keempatnya berjalan meninggalkan circle Gito. Sepuluh langkah, dua belas, lima belas.

Christian dan Daniel masih berjalan santai. Justin menoleh ke belakang sekali. Ollan menoleh dua kali. Begitu jaraknya dirasa aman Ollan langsung merubah ekspresinya. "Apaan sih itu orang?"

Christian menoleh.

"Sok banget, daritadi nadanya." Ollan berhenti berjalan lalu mengangkat kepalan tangan. "Untung dia nggak nyenggol gue. Kalau iya—"

"Kenapa?"

Ollan diam sedangkan Christian masih menunggu jawaban. Ollan sendiri perlahan menurunkan kepalannya. "...gue laporin security."

"HAHAHAHAHA." Daniel langsung tertawa. "Gue kira mau ngapain."

"Gue cinta damai."

"Padahal tadi depan orangnya diem."

"Sorry gue cuma menghargai abang temen gue."

Justin menoyor pelan kepala Ollan. "Alasan."

Ollan langsung membalas dengan mendorong bahu Justin. "Anjir, itu strategi."

"Takut."

"Strategi, goblok bukan takut"

"Takut."

"JUSTIN."

Christian akhirnya tertawa, Daniel hanya menggeleng. Namun ketika tawanya mereda. Daniel, dia menoleh ke belakang. Circle Gito masih berada di sana. Dan sekarang mereka sedang berbicara.

Tentang apa?

Daniel tidak tahu, tapi dari tatapan Gito yang masih sesekali mengarah kepada Christian. Daniel punya firasat pertemuan barusan bukan akhir justru itu baru pembuka.



Tepat di belakang mereka Raka menyilangkan tangan. "Adik lo lumayan juga."

"Maksud lo?"

"Berani."

"Lebih ke santai sih."

"Makanya." Dia melihat Christian yang semakin jauh. "Fans baru biasanya masih kagok."

"Ini malah udah berani terang-terangan oshi Kathrina."

Gito hanya diam.

"Padahal kemarin namanya sempat rame."

Gitp akhirnya bersuara. "Udah selesai."

"Internet nggak pernah benar-benar selesai."

Gito langsung menatap Raka, dan Raka hanya tersenyum. "Gue cuma bilang yang sebenarnya."

Teman mereka Farel yang sejak tadi diam akhirnya ikut bicara. "Udah, jangan dipanasin."

"Siapa yang manasin?"

"Lo, lagian siapapun juga berhak nge-oshiin Kathrina. Justru malah bagus dong, Berarti selain member, fans juga masih terus beregenerasi"

"Gue cuma ngobrol dan lo nggak usah sok ngajarin gue"

"Dan gue juga cuma ngasih tahu lo."

Dimas tertawa kecil dan Farel menggeleng. Tapi satu kalimat sudah terlanjur masuk Internet nggak pernah benar-benar selesai, dan Gito Tidak bisa mengatakan bahwa kalimat itu sepenuhnya salah.

Sementara itu, jauh dari percakapan tersebut Empat member sedang mempersiapkan diri untuk rangkaian kegiatan hari itu. Marsha sedang bercermin, Christy sibuk mencari sesuatu, Indah memperhatikan keduanya, Kathrina duduk sambil melihat ponselnya.

"Mana sih..."

"Apa yang hilang?"

"Tadi aku taruh sini."

"Kamu kalau naruh barang jangan random."

"Aku nggak naro barang secara random."

"Kemarin charger kamu di kulkas."

"...itu kecelakaan."

Marsha langsung menoleh. "Gimana ceritanya charger masuk kulkas?"

Kathrina tertawa kecil.

"Jangan dibahas."

"Harus dibahas."

Kathrina kembali melihat ponselnya, sebuah pesan dari staf berisi informasi rangkaian event hari itu. Personal meet and greet, 2-shot, lalu theater sementara. Kathrina membaca nama-nama para fans sesuai sesi. Tidak mencari siapa pun, tidak menunggu siapa pun. Setidaknya itulah yang dia katakan pada dirinya sendiri.

Marsha tiba-tiba melirik Kathrina. "Tin."

"Hm?"

"Hari ini rame."

"Iya."

"Kayaknya banyak yang datang."

"Iya."

Christy ikut menoleh. "Termasuk..."

Kathrina langsung melihatnya Christy langsung diam dan tersenyum. "...fans."

"Ya memang event fans."

"Kok defensif?"

"Aku nggak defensive kak Indah."

"Mang eak?."

Tiga orang itu saling melihat, membuat Kathrina bingung. "Kalian kenapa sih?"

"Nggak kenapa-kenapa."

"Kita belum nyebutin nama loh."

"Tapi kamu udah curiga."

Kathrina memandang mereka satu per satu, kemudian dia berdiri. "Aku pergi."

"Mau ke mana?"

"Jauh dari kalian."

Tawa langsung pecah, Kathrina berjalan menjauh sambil menggeleng. Namun sudut bibirnya tetap sedikit terangkat.

Hari ini seharusnya hanya menjadi event biasa. Fans datang, member menyambut. Foto, obrolan singkat, perform.

Lalu selesai.

Sesederhana itu, tapi di tempat yang sama ada Christian, ada Gito, ada dua circle dengan cara pandang yang sangat berbeda dan Ada Daniel, yang mungkin menjadi satu-satunya orang yang mulai melihat sesuatu yang bahkan Christian dan Kathrina sendiri belum berani pertanyakan.

Dan di tengah keramaian itu batas antara sesuatu yang sederhana dan sesuatu yang jauh lebih rumit. Perlahan mulai menjadi semakin tipis.
`
 },
{
title: "ANDAI KAU BUKAN IDOLA",
    text: `
Ollan masih belum selesai dia berjalan sambil menggerutu. Tangannya menghantam telapak tangan satunya. "Gue bilang juga apa."

*Bughh...* Ollan kembali menghantam tangannya sendiri. "Orang kayak begitu tuh-"

Justin ikut mengangguk. "Iya, iya."

"Kan?"

"Betul."

Christian yang berjalan di samping Daniel hanya melihat mereka berdua. Daniel juga melihat Christian.

Tatapan mereka bertemu dan dalam satu detik mereka sudah paham. Dua manusia itu sedang terlalu menikmati dramanya sendiri. Christian menghela napas. "Capek nggak sih kalian?"

Ollan langsung menjawab. "Nggak."

Justin mengangguk. "Belum."

"Jujur?"

"Jujur."

"Yaudah."

Dia berjalan beberapa Langkah, kemudian tiba-tiba Christian berhenti matanya sedikit membesar, wajahnya berubah serius. Terlalu serius sampai Daniel langsung sadar. Christian melihat ke belakang.

"Kak Gito..." Dia berhenti. "Sejak kapan kalian di sini?"

Efeknya langsung terasa. Mulut Ollan yang tadi sudah siap mengeluarkan kalimat berikutnya langsung terhenti terbuka lalu perlahan menutup. Justin sendiri membeku tidak bergerak. Daniel bahkan ikut menoleh. Ollan dan Justin perlahan berbalik.

“...”

Kosong. Tidak ada siapa-siapa beberapa detik hening, lalu Christian menoleh ke Daniel. Daniel menatap balik dan tanpa berkata apa pun mereka melakukan tos.

*Plakkk...*

"Masih kena."

"Masih."

"..."

Ollan menatap Christian dengan pandangan tidak percaya. "Anjing."

Christian langsung berjalan, Daniel mengikuti dan berjalan disamping Christian.

"Gue benci kalian."

"Ditipu orang muka datar."

"Makanya jangan gampang percaya."

"Masalahnya muka lo nggak pernah jelas."

"Bagus."

"Itu bukan pujian."

"Gue anggap pujian."

Beberapa menit kemudian mereka mulai berpisah sesuai sesi masing-masing. Barisan perlahan bergerak, satu per satu fans maju. Christian berdiri di tempatnya. Dia terlihat tenang, setidaknya dari luar namun di dalam pikirannya. Tidak.

Daniel yang berada di barisan lain beberapa kali memperhatikan dia tahu ada sesuatu yang berbeda.

Christian biasanya bisa mengendalikan ekspresi. Tapi hari ini tatapan matanya terlalu sering kosong, sering melamun dan Daniel tahu penyebabnya yang Daniel tidak tahu sebenarnya.

Christian sudah tahu. Bukan baru hari ini, bukan ketika foto clay muncul, bukan ketika Kathrina menyebut namanya dan bukan ketika mereka semakin sering bertemu. Christian sudah tahu sejak beberapa bulan lalu. **Dia jatuh cinta.**

Bukan sekadar kagum atau hanya merasa nyaman karena Kathrina berbeda dari bayangannya tentang seorang idol. Tapi karena untuk pertama kalinya ada seseorang yang berhasil melewati sesuatu yang selama ini sangat sulit ditembus oleh beberapa orang. Pintu hati Christian.

Pintu yang selama ini dia bangun tinggi. Bukan karena dia tidak punya perasaan, tapi karena dia tidak pernah menemukan alasan untuk membukanya. Sampai Kathrina datang. Dengan sifat yang bahkan mungkin bagi orang lain terlihat biasa. Bawel, kadang cerewet, galak dan kadang membuat kesal.

Tapi justru itu.

Kathrina tidak berusaha menjadi seseorang yang sempurna dan entah bagaimana itu yang membuat Christian melihatnya. Christian menunduk menghela napas kecil.

*"Gue nggak tahu harus senang atau nyesel ketemu lo, Kath."*

Karena kalau Kathrina bukan seorang idol. Mungkin semuanya akan jauh lebih sederhana. Mungkin dia bisa mengatakan apa yang dia rasakan tanpa memikirkan banyak hal.

Tapi kenyataannya...

Kathrina adalah Kathrina. Seseorang yang berdiri di atas panggung, seseorang yang punya banyak orang yang mendukungnya dan Christian tidak mau menjadi orang yang membuat hidupnya lebih sulit.

**"Andai kau bukan idola..."**

Kalimat itu hanya berhenti di dalam kepala dan tidak pernah keluar dari mulutnya langsung. Barisan maju beberapa Langkah, satu orang, dua orang, tiga orang.

Christian masih diam dan pikirannya kembali pergi ke beberapa bulan sebelumnya. Tempat clay. Hari yang awalnya tidak berarti apa-apa. Kathrina duduk serius dengan clay miliknya. Wajahnya fokus, tangannya bergerak pelan membentuk sesuatu. Terkadang keningnya berkerut dan mulutnya bergerak menggurutu kecil.

Christian masih ingat bagaimana saat itu dia hanya memperhatikan. Bukan sebagai fans, bukan sebagai seseorang yang melihat idol. Tapi sebagai seseorang yang melihat orang lain. Hanya seorang manusia biasa. Angin kecil berhembus, membuat beberapa helai rambut Kathrina bergerak Christian tidak sadar bahwa tatapannya terhenti terlalu lama, dan terlalu dalam.

Seolah...

Untuk beberapa detik, dunia hanya menyisakan satu orang di depannya. **Kathrina.** Christian bahkan tidak sadar ketika dia tersenyum kecil.

Sampai...

"Bang."

Suara seseorang menariknya kembali.

"Bang, maju."

Christian berkedip dan realita menariknya kembali ke tempatnya. "Oh." 

Christian melangkah maju smabil berdehem pelan. Sementara orang di belakangnya tertawa kecil.

"Bang, jangan bengong."

Christian hanya tersenyum tipis sambil mengangguk pelan. "Sorry, bang" Christian memejamkan matanya sambil menghela nafas pelan. *"Astaga Tuhan..."*


Antrean terus bergerak perlahan namun pasti, hingga akhirnya giliran Christian tiba, dia masuk ke dalam booth. Dan seperti biasa beberapa detik pertama terasa sedikit canggung. Bukan karena mereka tidak kenal, justru karena mereka kenal.

"Halo."

"Halo." Senyum kecil muncul. "Datang juga, kirain nggak"

"Iya." Dia mengambil ponselnya. "Oh iya gue mau kasih lihat sesuatu."

Kathrin sedikit mencondong dan mendekat karena rasa penasaran. Christian mulai membuka hp miliknya dan mencari foto yang sebelumnya dia ambil.

Clay kecil didalam kotak akrilik, dan sebua figure mini disampingnya sesuatu yang membuat Kathrina langsung sadar.

Itu clay miliknya dan Momonga?

"..."

"Nih lihat rot—"

Kalimat Christian langsung terhenti, tapi mata Kathrina langsung menyipit. Christian sadar namun terlambat. "Eh, maksud gue..." Dia melihat foto. “Kelinci lo."

Namun Kathrina sudah  menyilangkan tangan. "Rot apa? Roti sobek lagi?"

"Nggak."

"Tadi bilangnya roti."

"Lidah gue keserimpet."

"Lidah keserimpet atau sengaja buat ngejek?"

Christian mendesis "Debatable."

Kathrina tersenyum. "Yaudah, mana coba lihat."

"See?" Dia menunjukkan foto itu lagi. "Gue rawat dengan sepenuh hati."

"Lebay."

"Nggak." Dia menunjuk clay tersebut. "Ini bahkan gue kasih tempat."

"Bagus dong."

"Seperti Malika."

"..."

"Kedelai hitam yang dirawat sampai jadi kecap Bango."

Hening, Kathrina menatapnya dan Christian menatap balik. Lalu, Kathrina tertawa. "Christian..."

"Hm?"

"Kenapa perumpamaannya selalu aneh?"

"Yang penting berhasil."

"Nggak."

"Tapi lo ketawa."

"..."

Dan Christian menang setidaknya untuk beberapa detik. Dari luar booth Daniel masih memperhatikan sampai tiba-tiba. Sebuah tangan menyentuh dan menepuk bahunya membuat Daniel langsung tersentak.

"Anjir!"

Dia menoleh dan ternyata Justin pelakunya, Justin hanya tersenyum tanpa dosa sambil merangkul bahu Daniel. "Niel."

"Lo ngapain anjir?"

"Ngagetin."

"Gue hampir lempar lo."

"Tapi nggak jadi."

"Kenapa lo kesini sih?"

"Karena gue mau ngomong."

"Apa?"

Justin melihat ke arah booth dan menunjuk dengan dagunya. "Tuh lihat, Christian kalau lagi natap Kathrina..."

Daniel ikut melihat.

"Dalam banget ya, gue nggak pernah lihat dia natap cewek kayak begitu. Kalau kata orang TikTok..." Dia berpikir. "Kayak lagi natap dunianya."

Daniel terdiam, karena kalimat itu, mungkin terdengar bercanda tapi ada sedikit kebenaran di dalamnya.

Waktu hampir habis. Christian dan Kathrina sama-sama sadar. Ada banyak hal yang ingin mereka katakan. Tapi mereka juga tahu tidak semua hal harus dikatakan atau justru mereka tidak tahu harus mengatakannya mulai darimana. Mereka hanya saling menatap dalam diam. Satu detik, dua detik. Sampai suara staff terdengar. "Terima kasih ya, waktunya selesai."

Keduanya tersadar.

"Oh."

Kathrina tersenyum. "Makasih sudah datang."

"Iya." Dia berdiri. "Sampai ketemu lagi."

"Sampai ketemu."

Christian keluar dan saat jaraknya sudah cukup jauh, Kathrina masih melihat ke arah punggungnya. Ada sesuatu yang berbeda tapi dia sendiri belum tahu apa.

Setelah beberapa saat Christian kembali berkumpul bersama Daniel, Justin dan Ollan. Daniel melihat Christian sebentar. Lalu mengalihkan pandangan. Christian menyadari. Tapi tidak berkata apa-apa.

Saat mereka berjalan mencari tempat makan. Hp Christian berbunyi.

Pesan pribadi dari Daniel.
Daniel: *"Chris, nanti kita ngobrol face to face."*

Christian membaca lalu menoleh ke Daniel. Tatapannya seperti berkata: *"Why? Gue punya masalah?"* Daniel hanya berjalan, tidak menjawab hanya terus melangkah, sampai beberapa langkah kemudian Daniel tiba-tiba bertanya. "Chris."

"Hm?"

"Dari sekian banyak fans cewek yang lo temuin di sini...” Dia berhenti. "Ada yang lo lirik nggak?"

Christian menoleh belum sempat menjawab Ollan langsung masuk dalam pembicaraan.

"Lah iya juga." Dia menunjuk sekitar. "Sambil menyelam minum air."

Justin langsung tertawa. "Gas."

"Biar nanti pas dimasa depan bisa bilang ke anak." Dia memasang suara serius. "'Dek, papa sama mama dulu ketemu karena JKT48.'"

"Romantis."

"Banget."

"..."

Daniel menutup wajah. "Kalian bisa nggak serius lima menit?"

"Nggak."

"Tidak tersedia."

Christian menggeleng, namun untuk pertama kalinya hari itu. Dia tidak merasa terganggu karena jauh di dalam dirinya dia sudah tahu jawabannya, tidak perlu mencari, tidak perlu mencoba, karena dia tahu siapa orang yang dia cari.

Dan masalahnya...

Orang itu bukan salah satu dari kalangan fans juga, justru dia adalah orang yang seharusnya tidak boleh dia miliki, orang yang justru berdiri diatas panggung yang sering dia lihat.
`
 },
{
title: "MEMANGNYA GUE PUNYA PILIHAN?",
    text: `
Dari sisi lain area event Gito berdiri di dalam antrean. Matanya tidak lagi fokus pada layar ponsel tidak juga pada suasana sekitar. Tatapannya hanya mengikuti satu orang yang baru saja keluar dari booth.

**Christian.**

Adiknya berjalan kembali menuju teman-temannya. Tidak ada yang aneh, tidak ada sikap berlebihan, tidak ada sesuatu yang melanggar batas dan justru itu yang membuat Gito semakin sulit menerima. Karena yang dia lihat bukan seorang fans yang kehilangan kendali.

Yang dia lihat adalah Christian, versi yang selama ini dia kenal tenang, rasional, sulit ditebak. Tapi sekarang ada satu nama yang berhasil membuat sisi lain dirinya muncul. **Kathrina.** Tangan Gito yang berada di dalam saku perlahan mengepal.

*"Apapun itu... Gue harus buat jarak itu ada di antara mereka."*

Bukan karena dia membenci Christian, justru karena dia mengenal Christian dan karena dia tahu. Kalau Christian sudah benar-benar memasukkan sesuatu ke dalam hidupnya dia tidak pernah setengah-setengah.


Beberapa waktu kemudian, giliran Gito masuk ke booth. Kathrina tersenyum seperti biasa. "Halo."

"Halo, Tin."

Awalnya pembicaraan mereka berjalan normal sampai beberapa detik kemudian Gito menatap Kathrina sedikit lebih serius. Kathrina sendiri menyadari hal itu. "Kenapa?"

Gito menarik napas kecil. "Tin."

"Hm?"

"Mungkin..." Dia berhenti sebentar untuk memilih kata. "Lo bisa jaga jarak sama Christian."

Senyum Kathrina perlahan menghilang. Bukan karena marah. tapi lebih kearah terkejut. "Kenapa?"

"Karena dampaknya bukan cuma ke lo." Dia berhenti. "Tapi ke Christian juga."

Kathrina diam dan Gito melanjutkan. "Lo tahu sendiri kan kemarin-kemarin sempat ada rumor. Orang-orang gampang bikin asumsi." Dia menatap Kathrina. "Dan gue nggak mau nanti gara-gara interaksi kalian..." Dia berhenti. "...yang kena bukan cuma lo."

Ada sesuatu dalam cara Gito berbicara dia tidak terdengar seperti sedang menyerang. Justru terdengar seperti seseorang yang khawatir dan itu membuat Kathrina sulit langsung membantah.

"Christian mungkin kelihatan santai tapi dia tetap manusia. Gue cuma nggak mau dia masuk terlalu jauh ke sesuatu yang akhirnya bikin dia sakit."

Kathrina masih  terdiam. Gito berharap kalimat itu cukup untuk membuat Kathrina perlahan menjauhi Christian.

Berharap Kathrina mulai merasa bersalah yang membuat Kathrina mulai menjaga jarak. Namun yang dia dapatkan bukan ekspresi takut melainkan ekspresi berpikir.

"Tin?"

"Iya." Kathrina tersenyum kecil. "Gue ngerti maksud lo."

Gito sedikit lega namun dia tidak tahu bahwa setelah percakapan itu selesai. Yang tertinggal di pikiran Kathrin bukan rasa bersalah tapi pertanyaan.

*"Apa benar gue bikin Christian ada di posisi yang sulit?"*



Sementara itu Christian, Daniel, Justin, dan Ollan sudah berkumpul Kembali seperti biasa. Dua orang pertama yang membuat suasana kembali tidak serius Ollan melihat sekitar, Justin mengikuti arah pandangannya. Beberapa detik kemudian Ollan menepuk tangan.

"Justin."

"Hm?"

"Gas?"

"Gas apaan?"

"Sambil menyelam minum air?"

Justin diam sejenak lalu kemudian matanya berbinar. "Gas." Dia berhenti seolah tersadar masih ada dua orang lainnya. Dia melihat Christian dan Daniel. "Kalian ikut kagak?"

Christian dan Daniel saling melihat lalu hampir bersamaan mereka kompak menggelengkan kepala.

"Yah, kalian kagak seru"

"Padahal kesempatan."

Daniel mendorong mereka berdua dengan pelan. "Udah sana kalian pergi."

Ollan langsung membenarkan kaos nya. "Doain."

Christian mengangguk sambil memasukkan tangan kedalam saku celana. "Gue doain kalian cepet sadar."

Daniel ikut menambahkan. "Gue doain Ollan nggak ditolak."

"Anjir."

Mereka akhirnya berpisah sebentar. Justin dan Ollan pergi dengan misi mereka sendiri, sedangkan Daniel dan Christian melanjutkan apa yang sebelumnya mereka janjikan.

Beberapa menit berjalan Ollan dan Justin berdiri tidak jauh dari area lain. Ollan memperhatikan seseorang lalu berbisik pada Justin "Justin, lihat yang itu sok cakep."

Mata Justin langsung mencari sosok yang disebut Ollan. "Siapa?"

"Itu."

Justin akhirnya melihat orang itu "Terus?"

*"Not my type."*

"Emang tipe lo kayak gimana?"

"Gue suka yang biasa aja, nggak ada kata sok didalam hidupnya."

"Kayak lo nggak sok aja. Lo harus tau jodoh itu mencermikan diri sendiri"

"Yeu... nih orang pake ngatain segala."

Justin menggeleng, sedangkan Ollan kembali melihat orang lain. "Nah kalau yang sebelahnya..." Dia memperhatikan. "Kayaknya orang *have.*"

Justin menoleh Ollan lalu mengerutkan keningnya. *"Have?"*

"Ah elah kampung lo, orang *have*... orang berada."

"Oh, terus?"

Ollan menghela napas. "Dompet mungil gue nggak sanggup nampung kebutuhan dia."

"Dompet lo isinya apa?"

"Harapan."

"Kasihan."

Mereka kembali sibuk dengan kegiatan mereka sendiri dan tidak tahu bahwa beberapa meter dari sana. Ada percakapan lain yang jauh lebih berat.



Tepat berada di backstage Kathrina duduk diam tidak seperti biasanya. Marsha yang pertama kali menyadarinya. "Tin?"

"Hm?"

"Lo kenapa?"

Kathrina menggeleng. "Nggak."

Christy melihat. "Jangan bohong."

Indah yang sejak tadi diam ikut melihat, namun Kathrin masih diam hingga beberapa saat kemudian akhirnya bertanya. "Guys..."

Tiga orang itu langsung fokus menatap dan mendengarkan Kathrina.

"Gue bikin orang dalam masalah ya?"

Tidak perlu penjelasan panjang mereka tahu, Marsha dan Christy saling melihat berbedad dengan Indah langsung menjawab.

"Sejak kapan bokem kayak lo mikirin omongan orang?"

Kathrin menoleh sambil mengernyit dia sudah ingin protes karena perkataan Indah. Namun belum sempat membuka suara Indah kembali berbicara. "Serius, lo sadar nggak?"

Dia menunjuk Kathrina. "Lo sekarang lagi mengkhawatirkan seseorang yang..." Dia berhenti. "...sejauh gue lihat, bodo amat sama omongan orang."

Kathrin diam melihat itu Indah Kembali melanjutkan.

"Christian itu tipe orang yang kalau dia merasa dia nggak salah, ya dia bodo amat. Dia nggak akan hidup berdasarkan pendapat orang."

Marsha dan Christy kompak mengangguk. "Benar."

"Dan lucunya..." Dia tersenyum kecil. "Lo malah mikirin dia." Kathrina tidak menjawab sedangkan Indah terus mengomel. "Lo sadar nggak?"

"Apa?"

"Lo lagi khawatir sama orang yang sifatnya mirip lo." Kathrina terdiam sedangkan Marsha tersenyum. "Dia memang keras kepala."

Indah mengetuk dagu dengan jari telunjuknya terlihat berpikir. "Tapi kayaknya lo lebih keras kepala sih."

"Kak Indah... jangan gitu"

Ketiganya tertawa kecil, namun setelah tawa itu berhenti Kathrina kembali diam. Karena satu hal yang dikatakan Indah benar.

Christian memang seperti itu. Orang yang tidak mudah berubah hanya karena pendapat orang. Tapi kenapa justru dia yang merasa tidak nyaman?

Sore mulai turun, langit perlahan berubah warna si sisi lain Gedung Christian dan Daniel berdiri di rooftop. Angin sore berhembus pelan. Tidak ada Justin, tidak ada Ollan, tidak ada suara ramai. Hanya mereka berdua.

"Chris."

"Hm?"

"Sejak kapan?"

Christian tahu maksudnya tanpa mharus dan dia juga tidak pura-pura tidak mengerti apa yang dimaksud Daniel. Christian melihat langit lalu menghela napas. "Udah lama."

"Lo sadar?"

Christian tersenyum kecil. "Iya."

"Dan lo nggak bilang?"

"Ngapain?" Daniel diam. "Gue juga baru ngerti." Dia memasukkan tangan ke saku. "Awalnya gue kira cuma kagum."

Angin kembali berhembus.

"Terus gue kira cuma nyaman." Dia tertawa kecil. "Ternyata bukan."

Daniel memperhatikan Christian yang masih menatap kearah langit sambil menghela nafas pelan kini menurunkan pandangannya kearah kendaraan yang berlalu lalang dijalanan.

"Gue bisa ngatur sikap gue ke dia." Dia menjeda kalimatnya. "Tapi gue nggak bisa ngatur perasaan gue ke dia."

Daniel terdiam, karena jawaban itu sangat Christian tidak dramatis, tidak berlebihan tapi jujur. Christian masih fokus melihat jalanan lalu Kembali mengangkat pandangannya melihat matahari yang perlahan mulai turun.

"Lucu ya..."

"Hm?"

"Ketika akhirnya gue tahu rasanya jatuh cinta untuk pertama kalinya." Dia tersenyum tipis. "Tapi di detik yang sama gue langsung sadar..." Dia berhenti. "...rasa ini mungkin nggak akan pernah bisa gue ucapin."

Sunyi hanya hembusan angin yang mengiri mereka. Daniel tidak memotong karena kali ini. Christian tidak sedang bercanda.

Christian menoleh ke Daniel. "Gue nggak tahu harus nyesel..." Dia tersenyum kecil. "...atau berterima kasih sama lo."

"Maksudnya?"

"Tiket pertama." Daniel terdiam. "Kalau waktu itu lo nggak beli tiket kebanyakan..." Daniel tertawa kecil. "Kalau waktu itu lo nggak maksa gue sama Justin dan Ollan ikut konser..." Dia melihat langit. "Gue nggak akan pernah tahu dunia ini dan mungkin nggak akan pernah mengenal wanita bernama Kathrina"

Daniel mengingat, hari itu tiket yang awalnya dia beli dengan niat dijual lagi rencana jadi calo. Tapi tidak ada yang membeli akhirnya tiga temannya yang tidak tahu apa-apa tentang JKT48 justru dipaksa ikut. Dan salah satunya...

**Christian.** Ironis.

"Terus langkah lo selanjutnya apa?"

Christian tidak langsung menjawab. Dia masih menatap matahari yang sekarang tepat di depan mereka, memancarkan warna jingga yang Indah dan dengan bentuk yang bulat penuh dikelilingi awan.

"Memangnya gue punya pilihan?"

Daniel diam, karena mungkin... Itulah jawaban paling jujur yang pernah Christian berikan. Dia tidak ingin mengambil sesuatu yang bukan miliknya, dia tidak ingin merusak sesuatu yang dia kagumi. Dia hanya ingin tetap berada di tempatnya. Meski tempat itu mungkin semakin sulit ditinggali.

Di dua tempat yang berbeda, pada waktu yang sama, dua netra menatap hamparan langit yang serupa.

Kathrina masih memikirkan satu percakapan, sementara Christian masih terpaku pada satu nama.

Hanya ada dua jiwa, dua riuh pikiran, dan satu garis terlarang yang terbentang nyata di antara mereka. Namun, seperti yang pernah Christian bisikkan pada semesta—raga mungkin sanggup dipaksa menjaga jarak dan sikap, tetapi perasaan? Ia adalah tamu tak diundang yang selalu tahu cara menyusup tanpa permisi.
`
 },
{
title: "ANDAI KAU BUKAN IDOLA",
    text: `
Sore perlahan berubah menjadi malam langit yang sebelumnya berwarna jingga mulai kehilangan cahayanya. Namun di rooftop itu, Christian dan Daniel masih belum beranjak. Tidak banyak kata keluar.

Hanya dua orang yang berdiri menikmati angin sambil memikirkan hal masing-masing. Daniel masih memikirkan percakapan mereka. Tentang perasaan Christian, Kathrin dan tentang batas sementara Christian untuk pertama kalinya dalam waktu lama tidak mencoba mencari jawaban dia hanya menerima.

Bahwa ada seseorang yang berhasil membuat dirinya merasakan sesuatu yang selama ini tidak pernah dia rasakan dan orang itu adalah seseorang yang tidak bisa dia dekati seperti orang biasa.

"Lucu ya."

"Hm?"

Christian tersenyum kecil. "Gue kira jatuh cinta itu bikin orang bahagia terus." Daniel menoleh. "Ternyata bikin mikir juga."

Daniel tidak menjawab, karena dia tahu. Tidak semua perasaan harus memiliki akhir yang jelas. Kadang cukup dirasakan.

Sementara itu di backstage suasana jauh berbeda dan cukup chaos. Benar-benar chaos. Christy berdiri sambil melihat meja. "Barang aku dimana?"

Kathrina langsung menoleh Christy. "Barang apa?"

"Ini." Dia menunjuk sesuatu. "Tadi di sini." Dia melihat kanan kiri. "Aku masih inget."

Kathrina ikut membantu melihat dan mencari. "Yang mana?"

"Pokoknya tadi di sini."

Kathrina masih ikut mencari "Disini itu apa Anggelina Christy? Kalau aku nggak tau bentukannya gimana mau cari"

Indah yang sejak tadi memperhatikan langsung menghela napas. "Ini punya siapa?" Dia mengangkat sebuah benda dan semua melihat tidak ada yang menjawab.

"Oke." Dia menarik napas. "Coba aku mau dengar lagi." Dia melihat Christy. "Tadi ditaruh dimana?"

"Di sini."

"Di mana?"

"Ya... di sini."

"Sini itu tempat atau perasaan?"

Mendengar itu Marsha langsung tertawa. "Christy kamu salah lawan."

"Aku serius kak Indah, tadi aku taruh disini" Christy terus menunjuk tempat yang diyakininya.

"Aku juga serius, kalo kamu taruh disana kenapa bisa ada disini?" Dia meletakkan barang tersebut. "Makanya yuk, sabarnya dipakai."

Kathrina menahan senyum. "Tuh dengerin kak Indah, sabarnya dipake"

"Kok kalian kompak?"

Marsha langsung menambahkan. "Karena kamu memang sering begitu."

"Gitu banget sih."

Backstage kembali ramai dengan kesibukan mereka yang mulai bersiap-siap untuk pulang.

Beberapa waktu berlalu disisi Daniel dan Christian sudah kembali turun bertemu lagi dengan Justin dan Ollan. Empat sekawan itu sedang berada di toilet. Bukan karena sesuatu yang penting. Hanya ritual sebelum masuk theater. Cuci muka, merapikan rambut, semprot parfum.

Setidaknya...

Mereka sadar bahwa yang berada disana nanti bukan hanya mereka. dan tentu mereka tidak mau menyiksa penonton yang lainnya karena bau badan, atau hal lainnya. Ollan berdiri di depan kaca fokus melihat dirinya sendiri.

Justin yang sedang mencuci tangan melihat dengan tatapan penasaran pada Ollan. "Lo kenapa?"

Ollan masih menatap pantulan dirinya didalam cermin. "Jujur."

"Apa?"

"Gue cakep banget ya."

Hening, Christian yang sedang merapikan jam tangannya langsung berhenti, Daniel menoleh. "Lo nanya begitu, serius?"

"Iya."

"Jawaban gue..." Dia berpikir. "Percaya diri itu penting."

Justin langsung menyela "Tapi kadang harus ada yang mengingatkan kalau terlalu percaya diri itu juga nggak bagus."

"..."

Ollan langsung menoleh Justin dengan ekspresi seolah tengah dikhianati Christian menyahut sambil melanjutkan memasang jam tangan. "Iyalagi."

Daniel menangguk. "Jujur... gue juga setuju sama Justin."

"Kalian iri."

Christian yang tengah memasukkan parfum kedalam tas langsung menyahut. "Iyalagi, kita iri. Iri banget."

Ollan tersenyum puas. "Tuhkan."

Justin langsung menyenggol pelan bahu Christian. "Dia nggak ngerti sarkas."

"Sudah biasa, yuk keluar udah beres semua sebelum Ollan makin bertingkah"

Mereka kompak mengangguk lalu melangkah keluar untuk menuju venue theater sementara.



Malam itu teater sementara akan segera dimulai. Suasana berbeda lebih dekat, lebih intim. Member tidak hanya berdiri jauh di atas panggung.

Akan ada momen dimana mereka mendekat ke area penonton, untuk menyapa, berinteraksi. dan bagi banyak fans itu menjadi pengalaman yang berbeda. Christian duduk bersama Daniel, Justin, dan Ollan.

Namun tetap seperti biasanya Dia tidak berteriak paling keras, tidak berusaha terlihat menonjol Dia hanya menikmati pertunjukkan demi pertunjukan sampai sesi MC tiba.

Beberapa member mulai bercanda, suasana menjadi lebih santai. Salah satu member mendekat kearah penonton dan mulai membuat tantangan dia adalah Muthe.

"Oke guys." Dia melihat penonton. "Aku mau nantang salah satu dari kalian."

Fans mulai ramai hal itu membuat Muthe tersenyum. "Siapa yang mau nyanyi?"

Suasana langsung pecah. Beberapa fans saling tunjuk, ada yang menunduk, ada yang berpura-pura tidak mendengar.

*"Yang belakang!"*

*"Yang itu!"*

Dan seperti biasa, ada satu orang yang terlalu percaya diri Ollan berdiri. "Gue aja."

Christian langsung menutup mata, Daniel menghela napas dan Justin menganga tidak percaya. "Serius? Lo? emang Berani?."

"Please jangan remehin gue, karena..." Ollan menunjuk Justin, Daniel dan Christian satu per satu "Lo, lo, dan lo bakal kaget denger suara emas gue"

Ollan mengambil microphone dan mulai bernyanyi. Lima detik, sepuluh detik dan ekspresi ketiga orang di sebelahnya mulai berubah. "..."

Setelah selesai Ollan membungkuk dengan bangga. "Terima kasih."

Christian langsung mengalihkan pandangannya "Gue pura-pura nggak kenal."

Justin masih menatap Ollan tidak percaya. "Suaranya mengenaskan."

Daniel sendiri sudah memijat pelipisnya. "Menyedihkan."

Ollan duduk sambil menggerutu. "Yeu... komen aja mulut kalian. kayak sosmed."

Tawa memenuhi theatre, namun Muthe belum selesai, karena sesi MC akan berlanjut lagi. Justin yang melihat kesempatan langsung memberi kode.

Dia menoleh kearah Muthe, kemudian menunjuk Christian Muthe memperhatikan, sedikit mengernyit karena tidak mengerti lalu tidak lama dia mulai mengerti dan tersenyum. Christian langsung sadar dia menoleh ke arah Justin. "Ngapain lo ngelihatin gue kayak gitu? Jangan macem-macem ya."

Terlambat, Muthe sudah beejalan dan menunjuk kearah Christian. "Yang sana."

Beberapa orang melihat Christian. "..."

Justin tersenyum, sedangkan Ollan langsung tertawa lepas "HAHA."

Christian langsung menggeram pelan."Kalian."

Muthe yang sudah berada didepan Christian menyodorkan microphone. "Ayo."

"Nggak."

Namun suara penonton mulai terdengar. *"Nyanyi..! Nyanyi..! Nyanyi..!"*

Christian melihat sekitar dan seperti biasa alisnya mulai berkerung, Daniel hanya tersenyum kecil hingga akhirnya Christian pasrah dan menyerah dia bangkit dari kursinya.

"Lagu apa?"

"Bebas."

Christian diam, memikirkan beberapa lagu dan entah kenapa Daniel langsung tahu. Dia langsung mengangkat tangannya.

"Request." Christian menoleh kearah Daniel "Dunia Yang Nanti."

Beberapa detik, Christian diam masih menoleh kearah Daniel dan menyipitkan matanya sedikit. Daniel hanya mengangkat bahu dengan santai. Christian akhirnya mengangguk. "Oke."

Daniel tidak menjelaskan alasannya, ia tidak perlu, karena dia tahu ada sesuatu yang selama ini dipendam Christian dan mungkin. Ini satu-satunya cara agar keluar tanpa harus mengatakan apa pun.


Musik akhirnya mulai terdengar, Christian sudah berdiri sambil megang *microhone*, dia tidak terlihat gugup, tidak terlihat berusaha keren. Baginya dia hanya bernyanyi tidak lebih.

Namun begitu suaranya keluar. Suasana langsung berubah karena ternyata. Suaranya memang bagus. Bukan vokal orang yang sering bernyanyi secara profesional. Tapi suara seseorang yang menyampaikan sesuatu, dan masih cukup layak didengar daripada suara Ollan.

Christian tidak banyak ekspresi, tatapannya lebih sering turun ke lantai. Namun setiap kalimat terasa menyentuh.

*"Itulah kenapa jatuh cinta dikatakan jatuh..."* Christian berhenti sepersekian detik. *"Karena sebagaimana kita jatuh..."* Tatapannya tetap ke bawah. *"Kita tidak punya kuasa."*

Beberapa orang mulai diam mendengarkan, dan Christian melanjutkan.

*"Pilih jatuh pada hati yang mana bisa kutahan..."*

Dan saat itu. Tanpa sadar matanya bergerak, sekilas menatap ke arah seseorang hanya sebentar. Terlalu cepat untuk sebagian orang tapi cukup untuk dirinya sendiri.

*"Senyum sederhanamu..."* Dia kembali melihat lantai. *"Karena tidak bisa kupunyai..."*

Nada suaranya sedikit lebih dalam tapi tetap tidak dramatis, tidak berlebihan bahkan terkesan ingin cepat selesai namun entah kenapa terasa jujur.

*"Maka kudoakan kisah..."* Kali ini dia melihat ke depan. *"Kita satu..."*

Dan untuk satu detik Tatapannya melewati banyak orang.

*"Di dunia yang nanti."*

Lagu selesai, hening beberapa saat Kemudian tepuk tangan dari yang lainnya mulai terdengar. Christian sendiri mengembalikan microphone pada Muthe lalu kembali duduk. Bagi dirinya dia merasa biasa saja.

Namun orang lain tidak berpikir begitu Ollan langsung menepuk bahunya. "Woi."

Christuan yang sedikit kaget lamgsung menoleh Ollan. "Apasih?"

Ollan sendiri merangkul Christian tanpa dosa. "Temen gue ini."

Justin ikut. "Buset, selama ini nyimpen suara emas bro?"

"Nggak."

"Terus?"

"Emang biasa."

"Biasa dari mana?"

"Biasa."

Daniel hanya tersenyum kecil karena dia tahu bukan suara Christian yang penting tapi alasan kenapa lagu itu keluar dengan penuh perasaan.

Dari sisi lain seseorang berbisik pelan hanya cukup didengar orang di sebelahnya. "Gacor juga adek lo." Jeda sebentar. "Makin ke sini… makin berani."

Tidak ada yang tahu maksud sebenarnya. Tidak ada yang tahu apa yang ada di kepala Christian saat bernyanyi. Orang hanya melihat satu hal. Seorang fans bernyanyi dengan suara yang bagus tidak lebih.

Sementara Kathrina dia masih diam karena ada satu pertanyaan yang muncul di kepalanya.

*"Christian suka seseorang?"*

*"Atau dia memang dari awal seperti ini?"*

Namun anehnya yang membuatnya tidak nyaman bukan kemungkinan pertama dan kedua. Tapi pertanyaan lain. *"Kenapa gue nggak senang kalau jawabannya yang pertama?"*

Dan untuk pertama kalinya malam itu, Kathrina sendiri tidak tahu jawabannya.
`
 },
{
title: "SAAT CHRISTIAN BERBICARA",
    text: `
Malam semakin larut Event akhirnya selesai, satu per satu fans mulai meninggalkan venue. Member mulai kembali ke tempat istirahat dan empat sekawan itu berjalan menuju pintu keluar.

Christian berjalan paling depan bersama Daniel dengan Ponsel berada di tangannya bukan membuka media sosial, atau hal lain melainkan mencari hotel untuk mereka berempat.

"Hotel yang dekat sini penuh."

"Cari yang agak jauh."

"Jaraknya?"

"Lima belas menit masih aman."

Christian mengangguk ,mereka berdua terlalu focus sampai tidak menyadari dua manusia yang tadinya berjalan di belakang mereke kini sudah berdiri tepat di depan Christian dengan kedua tangan direntangkan.

Seperti sedang menghadang karakter game. Christian masih melihat layar hingga tidak menyadari dua orang didepannya sampai Daniel yang lebih dulu mengangkat kepala. "Chris..."

"Hm?"

Daniel menunjuk ke depan, Christian belum menoleh kedepan dia menoleh kearah Daniel lalu mengernyit.

Daniel kembali menunjuk dengan dagunya barulah Christian langsung melihat kedepan dan melihat pemandangan dua manusia berpose menyebalkan.

"Selamat datang."

"Selamat datang di dunia kami."

Beberapa detik Christian hanya menatap mereka dalam diam

"Kami ingin menyampaikan sesuatu."

"Sangat penting Kami—"

Christian langsung maju satu langkah sambil memasukkan ponsel kedalam saku celananya bukan untuk mendekat, tapi mengancam. "Maju selangkah lagi."

Langkah Ollan dan Justin langsung terhenti saat melihat Christian mengangkat kepalan tangannya. "Gue tampol ya."

Hening, Justin perlahan menurunkan tangan. "Galak. Padahal kita mau kasih apresiasi."

"Kenapa kalian suka banget cari masalah sama gue?" Dia menunjuk Daniel. "Nih, Daniel ada ganggu dia aja jangan gue terus"

Justin langsung menggeleng. "Nggak ah."

"Kenapa?"

"Dia tua."

Daniel langsung menoleh. "Hah?"

Ollan mengangguk dengan wajah polos. "Nanti kita kualat."

"Lo pikir gue kakek-kakek?"

"Secara mental kadang iya tapi kadang kayak bapak-bapak juga sih"

"Diam."

Christian hanya menggeleng kecil dan akhirnya tersenyum kecil dan untuk beberapa menit suasana kembali seperti biasanya.



Di sisi lain Backstage masih belum sepenuhnya tenang karena masih banyak member-member dan staff yang membereskan perlengkapan mereka masing-masing. Christy baru akan membuka mulut untuk berbicara. "Guys—"

Belum selesai berbicara Indah langsung menyahut. "Kenapa?"

"Hah?"

"Barang siapa lagi yang hilang? Jangan bilang barangnya jalan sendiri lagi."

Christy langsung melihat. "Apa sih Kak Indah."

Indah memasukkan barangnya kedalam tas. "Biasanya begitu."

"Aku cuma mau tanya."

"Apa?"

"Kita duduk bareng atau nggak nanti di mobil?" Hening. "Kenapa?"

"Aku kira ada barang hilang lagi."

"Kalian trauma ya?"

"Aduh... iyalagi"

Kathrina hanya tertawa kecil. "Udah, nggak usah ribut-ribut cepet beberes nanti diteriakin staff lagi"

Mereka akhirnya kembali bersiap dengan pertanyaan Christy yang masih menggantung dan belum terjawab.



Area parkiran mulai ramai empat sekawan yang baru keluar langsung melihat sesuatu. Banyak orang masih berdiri bukan untuk meminta sesuatu atau mengejar. Mereka hanya menunggu.

Beberapa fanbase membawa projek ada yang membawa bendera, papan ucapan, ada yang hanya berdiri sambil tersenyum. Menunggu mobil member lewat.

Christian berhenti sebentar, begitupun dengan Daniel, Justin dan Ollan Daniel, Justin dan Christian hanya diam memperhatikan. Sementara Ollan? Dia akan kembali bertingkah Sambil maju hingga berada ditengah Ollan menopang tangan di pinggangnya. "Gue nggak bisa bayangin."

"Apa?"

Ollan melihat kerumunan. "Kalau gue jadi idol."

Daniel langsung curiga. "Mulai."

"Venue bakal penuh."

"Karena?"

"Karena guelah, emang apalagi?." Ollan mulai berimajinasi. "Terus nanti suara mereka teriak-teriak." Dia memasang suara dramatis. "'Ollan MSG!'My Suami Gue."

Christian langsung meringis, namun Ollan tidak berhenti justru semakin menjadi-jadi. "Ih Ollan ganteng banget!"

Christian menoleh ke Justin, Justin menoleh ke Daniel, Daniel menoleh ke Christian.

Tiga detik kemudian mereka kompak mengangguk dan sepakat untuk pergi. Mereka bertiga berjalan meninggalkan Ollan yang masih sibuk dengan imajinasinya.

"Terus nanti dari dalam mobil gue bakal say hi, dan say bye sambil dadah-dadah."

Ollan mengangguk merasa puas, dan saat menoleh kebelakang ketiga temannya sudah pergi meninggalkannya. "Anjir, WOI tungguin gue" Tidak ada yang menjawab. "Kalian jahat."



Dari dalam mobil rombongan member JKT48 yang baru saja akan keluar. Christy yang bau saja memfoto suasana, sedang melihat hasil foto dan video di ponselnya.

Awalnya hanya ingin mengambil suasana parkiran, namun ketika memperbesar foto. Empat orang terlihat. Christian, Daniel, Justin dan Ollan.

Christy tersenyum kecil. "Oh..." Dia menyimpan foto tersebut bukan untuk apa-apa setidaknya belum untuk saat ini.


Daniel melihat kerumunan. "Mau ikutan bentar?"

Christian menoleh. "Emang boleh?"

"Kenapa nggak?"

"Kita kan nggak ikut."

Ollan yang baru menyusul langsung berbicara. "Persetan dengan ikutan atau nggak." Semua melihatnya. "Kita berdiri sana."

"Sebagai apa?"

"Penonton."

"Takut dimarahin?"

"Hehe."

"Tumben banget lo jujur dan ada rasa takut."

"Udah diem lo, bawel banget"

Mereka akhirnya berjalan mendekat, berdiri agak jauh. Tidak ikut campur, tidak berusaha mengambil perhatian. Benar-benar hanya melihat.

Tidak berselang lama mobil member mulai keluar beriringan. Kerumunan langsung ramai. Member yang berada didalam mobil membuka sedikit kaca jendela dan melambaikan tangan sambil mengucapkan terimakasih.

Menghargai orang-orang yang masih bertahan. orang-orang yang sudah meluangkan dan merelakan waktu, tenaga dan bahkan materi mereka

Dan entah kenapa melihat hal itu membuat seseorang sedikit berubah. Christian yang biasanya tenang, sedikit mencondongkan tubuh, melihat ke kanan dan kiri, matanya bergerak mengikuti suasana.

Bahkan sempat berkedip beberapa kali seperti anak kecil melihat sesuatu yang baru lalu tersenyum tipis. "Kayak suporter bola."

Daniel mendengar. "Hm?"

"Rame."

Daniel tersenyum karena kalimat itu terdengar seperti Christian yang dulu. Orang yang melihat sesuatu dan mencoba memahami bukan menghakimi.

Setelah beberapa saat mobil member sudah menghilang, kerumunan juga sudah mulai bubar. Akhirnya mereka kembali menuju mobil. Tangan Christian sudah menyentuh knop pintu. Justin dan Ollan juga.

Sampai suara itu muncul lagi. Suara yang mulai mereka kenal. **Raka.**

"Lucu juga."

Langkah mereka berhenti.

"Baru beberapa bulan udah begini."

Ollan dan Justin langsung menghela napas. "Ah."

"Bang..."

"Kenapa?"

"Lo lagi."

"Udahlah."

Mereka berdua sebenarnya ingin bicara, tapi melihat Christian mereka menahan. Karena biasanya Christian akan diam dan embiarkan.

Namun ternyata kali ini mereka salah karena kalimat demi kalimat terus terdengar. "Kadang orang terlalu cepat masuk dunia yang bukan tempatnya."

Christian yang sudah membuka pintu sedikit berniat menghiraukan namun berhenti, saat mendengar Raka terus berbicara. Christian memejamkan mata, menghela nafas keras. Tangannya kembali mendorong pintu.

*Klik.*

Dia menutupnya lagi. Tidak keras, tapi cukup membuat semua diam. Christian berbalik bersandar di mobil, tangannya menyilang didepan dada tatapannya langsung menuju Raka. Tatapan yang tenang bahkan terlalu tenang, dan terkesan tanpa ekspresi "Sibuk banget bang ngurusin hidup orang."

Raka terdiam dan Christian mengangkat sedikit alis. "Ngefanskah?"

Hening, Daniel, Justin, Ollan semuanya diam karena ini bukan Christian yang biasanya. Biasanya dia menyindir dengan pelan, halus.

Tapi kali ini tidak, Christian akhirnya membuka suara. Christian melihat Raka dan teman-temannya satu per satu termasuk Gito

"Atau..." Dia sedikit memiringkan kepala. "Kehidupan kalian benar-benar nggak semenarik itu?" Jeda. "Sampai-sampai harus ngurusin hidup orang lain?" 

Justin perlahan menoleh ke Ollan dan Ollan menoleh balik. Sudut bibir mereka naik, tanpa mengangkat tangan Justin menawarkan telapak tangannya pada Ollan, dan langsung dibalas tepukan pelan oleh Ollan. Mereka melakukan tos kecil bukan untuk mengejek.

Tapi karena akhirnya Christian bicara, bukan hanya diam, bukan menahan saja.

"Lo—"

Christian mengangkat tangan sedikit untuk menghentikan. "Gue ngerti sekarang." Tatapannya berpindah ke Gito. "Kenapa lo selalu ragu sama gue."

Gito hanya tetap diam.

"Lingkaran pertemanan lo buruk." Kalimat itu jatuh tidak keras, tapi tajam.

Christian kembali membuka pintu namun sebelum benae-benar masuk dia menghentikan pergerakkannya sebentar lalu menoleh ke arah Gito. "Oh iya, Kak."

Gito mengangkat pandangannya dan melihat Christian.

"Bilang sama temen lo." Jeda. "Nggak usah ngurusin hidup orang."

Tatapannya kembali ke Raka. "Mereka nggak berhak, dan mereka nggak punya hak."

Dia menarik napas. "Itupun kalau mereka masih punya otak buat mikir."

Sunyi, Christian kembali melihat Raka dari atas sampai bawah. "Kayak hidup mereka udah benar aja."

Tanpa menunggu jawaban Christian masuk kedalam mobil pintu tertutup cukup keras.

*BRAKKK.*

Di luar mobil Ollan dan Justin masih diam dengan mulut menganga.

"Anjir." Dia memegang dada. "Gue kaget coy."

Justin masih melihat pintu pengemudi mulutnya sedikit terbuka, sambil menggeleng kecil. "Daebak." Dia mengangguk pelan. "Demi apapun gue bangga."

"Yakan? Pertama kali dalam hidup."

"Sejarah terukir hari ini."

Di dalam mobil Daniel langsung membuka pintu samping pengemudi. "Tuker."

Christian melihat. "Apa?"

"Gue yang nyopir."

"Kenapa?"

Daniel masuk. "Gue nggak mau mati muda."

Christian diam tapi akhirnya bertukar posisi. Saat mobil mulai bergerak, Christian hanya melihat keluar jendela dan diam.

Namun Daniel tahu melihat dari rahang yang sedikit mengeras, alis yang masih berkerut, cara dia menarik napas. Christian masih menahan banyak hal.

Beberapa menit hening sampai Ollan membuka snack.

*Kress... Kress...*

Dengan mulut yang penuh keripik Ollan lalu bicara.

"Gue nggak tahu harus senang atau takut." Tidak ada respons. "Gue senang akhirnya mulut lo bersuara."

Dia memasukkan keripik lagi. "Tapi..." Jeda. "Gue takut malah kita yang lo tampol."

Christian tidak merespon dia tetap diam Daniel langsung memotong. "Kalau nggak mau ditampol." Dia melihat kaca spion. "Mulut lo diem."

Justin mengambil keripik dari snack Ollan dan ikut memakannya. "Jujur gue setuju."

"Teman macam apa kalian?"

Justin langsung menyuap keripik kedalam mulut Ollan. "Sst... diam"

Christian masih melihat keluar. Namun sudut bibirnya sedikit naik karena meskipun hari ini berat mereka tetap sama. Berisik, menyebalkan tapi tetap ada.



Sementara itu dari kejauhan. Gito masih berdiri melihat mobil Christian pergi. Untuk pertama kalinya dia tidak langsung merasa marah. Karena ada satu hal yang sulit dia bantah. Christian tidak terlihat seperti seseorang yang kehilangan kendali.

Justru dia terlihat seperti seseorang yang sudah lama menahan diri dan baru hari ini memilih untuk berbicara.

Raka menoleh pada Gito. "Adek lo songong"

Gito tanpa mengalihkan pandangan kearah jalan berbicara "Gue kakak nya, gue lebih lama hidup sama dia"  Gito menatap Raka, lalu melanjutkan omongannya. "Dan gue... nggak pernah ngelihat dia seperti itu kesiapapun kecuali lo. Mungkin, lo bisa instropeksi diri setelah ini."
`
 },
{
title: "ANDAI KAU BUKAN IDOLA",
    text: `
Langit sore mulai berubah warna. Sebuah fakultas mulai sepi. Mahasiswa satu per satu meninggalkan gedung. Beberapa masih duduk di tangga sebagian sibuk berbicara dengan teman.

Dan di antara kerumunan itu, Kathrina baru saja keluar dari gedung dengan tas di bahunya. Dia berjalan santai sambil sesekali melihat ponselnya sampai tiba-tiba

Seseorang berdiri beberapa meter di depannya, seorang laki-laki. Mengenakan pakaian sederhana, di tangannya ada buket bunga dia tersenyum.

Bukan senyum tipis, bukan senyum yang hanya muncul sebentar tapi senyum lebar yang memperlihatkan giginya.

Dia berjalan mendekat membuat Kathrina berhenti, saat laki-laki itu semakin dekat Kathrina hanya tersenyum kemudian laki-laki itu membuka kedua tangannya.

"Hai, babe."

Kathrina bahkan belum sempat menjawab ketika tubuhnya langsung ditarik ke dalam pelukan. Laki-laki itu memeluknya erat sambil sedikit menggoyang-goyangkan tubuhnya bahkan karena hal Kathrina sampai harus berjinjit.

"Eh!"

Tawa kecil terdengar. "Hm..." Laki-laki itu menatapnya. "Kangen banget aku sama pacar aku ini."

Kathrina hanya mampu tertawa sambil membalas pelukan laki-laki itu. "Christian..."

Christian kembali memeluknya. "Kenapa?"

"Orang-orang lihat malu."

"Yaudah."

"Christian."

"Ya?"

"Turunin."

Christian malah mengangkat dagunya sedikit lalu menggeleng pelan. "Nggak mau."

"Kenapa?"

"Karena aku kangen."

Kathrina mendengus. "Kamu tuh..."

Christian tersenyum kemudian mencium pucuk kepala Kathrina dengan lembut. "Capek?" Kathrina mengangguk.

"Yaudah." Dia mengambil tas Kathrina. "Kita pulang."

"Kamu yang bawa?"

"Iya. Karena pacar aku capek."

Kathrina tersenyum kecil. "Manis banget sih. Biasanya nggak."

"Ke kamu beda."

Beberapa hari kemudian, Kathrina duduk di sebuah kafe, tangannya menopang pipi dan wajahnya terlihat kusut. Christian duduk di depannya sambil minum.

"Temen aku nyebelin banget."

"Kenapa?"

"Dia tiba-tiba ngilang pas tugas kelompok."

"Terus?"

"Pas ditanya bilang sibuk."

"Memang sibuk?"

"Nggak tahu."

"Berarti jangan dipikirin." Kathrina langsung menatap. "Kamu nggak dengerin?"

"Denger."

"Terus?"

"Kalau aku ikut emosi, masalahnya tambah dua."

"..."

"Jadi aku dengerin aja."

Kathrina diam beberapa detik lalu tersenyum. "Makanya aku cerita ke kamu."

"Kenapa?"

"Karena kamu nggak banyak bacot."

"Terima kasih."

"Itu pujian."

"Yup, gue tahu kalo lo lagi memuji gue."

"Dan jangan panggil aku lo."

"Hah?"

"Jangan lo-gue, aku nggak suka."

Christian tertawa kecil.

"Iya, iya."

"Jangan ketawa."

"Iya, iya. Siap tuan putri."


Hari lainnya, Kathrina berjalan bersama Christian di sebuah pusat perbelanjaan tiba-tiba...

*Brukh!*

Seseorang menabraknya. "Eh, maaf!"

Perempuan itu juga langsung meminta maaf. "Aduh... maaf banget."

Kathrina mengangkat kepala perempuan itu. Wajahnya terasa familiar tapi Kathrin tidak mengenalnya, perempuan itu juga melihat Kathrina beberapa detik.

"Hm..."

"Kenapa?"

"Nggak." Dia tersenyum. "Mungkin aku salah orang."

Kathrina mengangguk. "Kalau gitu gue duluan ya."

Beberapa langkah kemudian, Christian berbisik pada Kathrina. "Kenal?"

"Nggak."

"Kayak kenal?"

"Iya."

"Temen?"

"Nggak tahu."

Mereka melanjutkan perjalanan, tanpa tahu bahwa perempuan tadi adalah **Marsha.**


Hari terus berganti kali ini sebuah mobil berhenti di pinggir jalan. Christian turun dari dalam mobil itu dan Kathrina menunggu di sebelahnya.

Tidak lama kemudian...

Sebuah motor berhenti tidak jauh. Pengendaranya membuka helm. Mereka saling menatap. orang itu adalah Christy

"Maaf."

"Iya."

"Mobilnya kenapa?"

"Ban nya bocor"

"Oh."

Hening, sampai Christy dan Kathrina saling menatap, ada perasaan aneh. Seperti pernah melihat. Tapi tidak tahu di mana. Christy akhirnya pergi. Kathrina masih melihatnya sampai jauh.

Christian yang sadar langsumg menoleh Kathrina. "Kenapa?"

"Nggak tahu."

"Aneh?"

"Iya."

"Mungkin hidup memang aneh."

Kathrina tersenyum. "Kamu juga."

"Enak aja."

Hari-hari tetap berjalan, namun ada satu hal yang mulai Kathrina rasakan. Hidup seperti ini memang menyenangkan tapi juga kosong. Dia kuliah, pulang, pergi bersama Christian, bertemu teman, menonton sesuatu, makan, tidur dan besoknya diulang lagi secara terus menerus, sampai suatu malam...

Kathrina duduk di tempat tidur. "Aku kayaknya mau cari kerja."

Christian yang sedang duduk di sampingnya langsung menoleh. "Kerja?"

"Iya."

"Kenapa?"

"Bosen."

"Kurang kegiatan?"

Kathrina mengangguk. "Aku mau punya sesuatu yang aku lakukan sendiri."

Christian tersenyum. "Yaudah."

"Bantu cariin dong."

"Kenapa harus aku?"

"Karena kamu kenal banyak orang."

"Manipulatif."

"Terima kasih."

"Itu bukan pujian."

"Aku anggap pujian."

Christian menghela napas. "Nanti aku cariin."

Kathrina tersenyum lalu memeluk Christian. "Terima kasih sayang."

Pergerakan Christian langsung berhenti. "Apa?"

Kathrina pura-pura tidak tahu. "Apa?"

"Tadi kamu bilang apa? coba ulang aku kurang denger."

"Nggak ada."

"Ada, aku denger. Kamu barusan ngomong."

"Terima kasih sayang?"

Christian langsung membuang muka, hal itu membuat Kathrina langsung tertawa. "Jangan sering-sering."

"Kenapa?"

"Bikin aku salah tingkah."

"Padahal biasanya sok cool."

"Karena aku manusia."

"Kirain robot."

"Kalau robot, dari tadi kamu udah aku tinggalin."

"Jahat."

Christian hanya tertawa dan menarik Kathrina dan merangkul bahunya.



Suatu sore mereka duduk di ruang keluarga. Televisi menyala, sebuah video konser sedang diputar. Kathrina bersandar pada Christian yang duduk di sebelahnya. "Seru ya."

"Hm?"

"Kalau aku jadi bagian dari mereka kayaknya aku nggak bakal bosen."

"Kenapa?"

"Karena selalu ada sesuatu."

"Padahal ramai."

"Justru itu." Dia tersenyum. "Hidup kalau terlalu sepi juga bosen."

Christian melihatnya. "Berarti kamu nggak suka hidup yang monoton."

"Nggak."

"Makanya mau cari kerja?"

"Iya." Dia melihat layar. "Aku cuma..." Dia berhenti. "Kayaknya pengin punya sesuatu yang bikin aku merasa berguna."

Christian diam lalu kemudian dia tersenyum. "Kalau begitu cari."

"Kamu dukung?"

"Selama baik."

"Kalau aku gagal?"

"Ya coba lagi."

"Kalau aku capek?"

"Berhenti sebentar."

"Kalau aku takut?"

"Aku selalu ada buat kamu."

Kathrina terdiam dan menatap Christian kemudian dia tersenyum. "Kalimat terakhir jangan sering-sering."

"Kenapa?"

"Bahaya."

"Bahaya apa?"

"Bikin aku ketagihan."

Christian tertawa sambil merangkul Kathrina dan mengecup pucuk kepalanya.

Hari berikutnya mereka berada di dapur, dimana tepung sudah berantakan. Sebuah mangkuk berada di tengah meja. Kathrina sibuk menguleni adonan. Christian berdiri bersandar di lemari dapur sambil membaca resep.

"Resep apa ini nggak jelas."

"Kamu aja yang nggak ngerti." 

Christian membalik halaman. "Ini bilang tambahkan tepung secukupnya."

"Iya."

"Secukupnya itu berapa?"

"Ya secukupnya jangan terlalu banyak atau dikit"

Christian kembali menatap resep. "Informasi paling nggak membantu yang pernah gue baca. ini lagi tambahkan garam dua sendok. Dua sendok apa coba?"

"Kamu cerewet."

Christian melirik Kathrina yang masih fokus menguleni adonan, lalu Christian mengambil sedikit tepung.

"Eh, kamu ngapain."

"Kenapa?"

"Christian?."

"Iya?"

"Jangan macam-macam."

Terlambat. *Ffft...*

Kathrina memejamkan mata tepung sudah mengenai pipinya. Kathrina langsung terdiam Christian juga ikut diam.

"Kamu barusan..."

Christian mencoba menahan senyum.

"Christian."

Christian akhirnya tertawa. Kathrina yang melihat itu membuka mukut tidak percaya, akhirnya dia mengambil tepung.

"Eh."

*Ffft...* Sekarang giliran wajah Christian yang penuh teung.

Kathrina tersenyum puas. "Imbang."

Christian mengusap pipinya. "Perang?"

"Siapa takut."

Dapur kembali berantakan tapi tawa mereka memenuhi ruangan. Entah berapa lama waktu berjalan. Hari, tempat dan suasana berubah. Tapi selalu ada Christian dan selalu ada Kathrin.

Sampai akhirnya...

Mereka kembali berdiri berdua di sebuah tempat yang tidak dikenal. Tidak ada kampus, rumah, tidak ada siapa-siapa hanya mereka berdua dan jalanan kosong yang panjang.

Christian berdiri beberapa langkah di depan. Kathrina masih tersenyum dan Christian menatapnya. Tatapan yang sama, tatapan yang selama ini selalu membuat Kathrin merasa seolah dunia Christian berhenti ketika melihatnya. "Kenapa?"

Christian tidak menjawab dia hanya terus melihat Kathrina. Semakin lama, tatapan itu berubah. Matanya mulai terlihat berkaca-kaca. Kathrina perlahan kehilangan senyumnya. "Christian?"

Christian menarik napas pelan tanpa mengalihkan pandangannya pada Kathrina, lalu dengan suara yangpelan, tapi dalam dan penuh perasaan Christian berbicara.

**"I love you."**

Kathrina terdiam, jantungnya berdegup kencang, Christian masih menatapnya. Namun kemudian semuanya perlahan mulai berubah.

Warna di sekelilingnya memudar, suara menjadi jauh. Christian masih berdiri di sana tapi jaraknya terasa semakin jauh. Kathrina mencoba melangkah. Satu langkah, tidak bergerak dia mencoba lagi. Kakinya bergerak tapi posisinya masih berada ditempat yang sama dan Christian semakin jauh.

"Christian!"

Tidak ada jawaban, Kathrina mencoba berlari masih tetap tidak bisa seolah tubuhnya terkunci pemandangan mulai kabur.

Christian semakin kecil, semakin samar, suaranya juga ikut menghilang.

"Christian!"

Sampai akhirnya suara lain terdengar. Jauh, sangat jauh.

*"Tin..."*

Kathrina masih mencoba bergerak, namun tidak bisa. Suara itu masih terdengar.*"Tin..."*

*"Kathrina bangun! lo kenapa?."* Suara itu semakin jelas dan dekat. *"Tin, bangun!"*

Kathrina tersentak matanya terbuka dia terdiam. Berkedip beberapa kali napasnya sudah memburu dan tidak teratur saat menoleh kesamping Christy sudah berada di sebelahnya.

"Tin?"

Kathrina menatap kosong.

"Lo kenapa?"

Kathrina belum menjawab sesuatu terasa hangat di pipinya dia mengangkat tangan dan menyentuhnya. *Basah.* Kathrina terdiam air mata. Dia bahkan tidak sadar sedang menangis. Christy langsung mengambil botol air.

"Minum dulu."

Kathrina menerima botol minum tersebut dengan tangannya yang sedikit gemetar, dia minum beberapa teguk.

"Lo mimpi buruk? Dari tadi gue coba bangunin lo, karena lo tidur sambil nangis"

Kathrina menatapnya dia tidak menjawab, karena anehnya. Itu bukan mimpi buruk, justru sebaliknya. Itu adalah mimpi paling indah yang pernah dia rasakan dan mungkin itulah yang membuatnya lebih menyakitkan. Melihat Kathrina yang masih diam Christy kembali merebahkan diri.

"Udah." Dia menguap. "Kalau masih capek tidur lagi ya, kalau ada apa-apa bilang aja."

Lampu kamar sudah redup, Christy kembali memejamkan mata Kathrina masih menatap langit-langit. Pikirannya kembali pada semuanya. Kampus, pekerjaan, kafe, dapur, tawa, Christian dan Kalimat terakhir yang keluar dari mulut Christian.

**"I love you."**

Kathrina perlahan menarik selimut lalu menoleh ke arah Christy. Christy sudah hampir tertidur lagi. Kathrina berpikir dalam hati.

*"Kalau gue tidur lagi..."* Dia diam. *"Apa mimpi itu bakal kesambung lagi?"*

Kathrina memejamkan mata. Namun sebelum benar-benar tidur... Satu pikiran muncul sangat sederhana, tapi membuat dadanya kembali terasa sesak.

**"Andai 'ku bukan idola..."**

Dia membuka mata lagi menatap langit-langit karena mungkin selama ini dia tidak pernah benar-benar memikirkan seperti apa hidupnya kalau bukan seorang idol.

Bukan karena dia tidak bahagia. Justru karena hidupnya sekarang penuh. Ada panggung, teman, fans, kegiatan dan ada banyak hal lainnya yang membuat hidupnya tidak membosankan.

Namun malam ini untuk pertama kalinya dia membayangkan sebuah kehidupan lain. Sebuah kehidupan yang tidak memiliki panggung. Tidak memiliki jarak, tidak memiliki batas seperti yang selama ini dia pahami. Sebuah kehidupan di mana ketika seseorang mengatakan,

**"Aku selalu ada buat kamu."**

Dia tidak perlu bertanya...

*"Sebagai apa?"*

Kathrina memejamkan mata Kembali dan untuk beberapa detik dia hanya berharap. Semoga kalau tidur lagi dia bisa kembali ke sana. Ke tempat di mana Christian masih berdiri menunggunya.
`
 },
{
title: "SANDO",
    text: `
Setelah tangisnya mereda dan pikirannya perlahan kembali tenang, Kathrina akhirnya tertidur lagi. Kali ini tidurnya lebih damai, meskipun entah sampai kapan sisa-sisa mimpi tadi akan bertahan di kepalanya. Waktu terus berjalan tanpa menunggu siapa pun. Detik berganti menit, menit berganti jam, sampai cahaya matahari perlahan menyelinap dari sela-sela hordeng jendela kamar hotel.

Pagi datang, membawa satu masalah besar bagi tiga manusia yang masih ingin menikmati alam mimpi. Ollan, yang kebetulan bangun lebih dulu, mengucek mata sambil berjalan sempoyongan menuju jendela.

Tanpa berpikir panjang, ia menarik hordeng hingga terbuka lebar. Cahaya matahari langsung menyerbu kamar membuat Daniel dan Justin langsung protes. "ANJIR! MATA GUE!"

"Ollan, tutup lagi, anjir. Gue belum siap menghadapi kenyataan."

"Bangun, woy! Udah pagi! Sarapan, mandi, terus check out!"

Justin menarik selimut sampai menutupi seluruh kepala. Daniel berguling ke sisi lain kasur, memunggungi jendela seolah dengan begitu matahari akan kehilangan kemampuan menyinarinya.

"Kalian berdua tuh kalau dibangunin susah banget! Kayak mayat hidup!"

"Kalau gue mayat hidup, lo orang pertama yang gue ganggu."

"Bagus. Berarti lo udah sadar. Sekarang bangun."

"Lima menit."

"Dari tadi lima menit! Kalau lima menit lo dikumpulin, bisa jadi satu semester!"

Di sudut kamar, tepatnya di kursi dekat meja kecil, Christian duduk santai dengan kaki menyilang. Ia sudah rapi mengenakan kaus oblong dan celana pendek.

Rambutnya masih sedikit lembap, tubuhnya wangi karena sudah mandi dan memakai parfum. Di tangannya ada secangkir teh hangat yang diseduhnya sendiri.

Ia hanya memperhatikan keributan itu sambil sesekali menyeruput tehnya. Ujung telapak kakinya mengetuk lantai pelan, mengikuti irama yang entah berasal dari mana. Kalau ada yang melihatnya sekilas, mungkin akan mengira ia seorang CEO yang sedang menyaksikan pegawainya gagal menjalankan tugas paling sederhana. "Kalian mau sarapan atau mau gue pesenin peti mati?"

Justin mengintip dari balik selimut. "Lo udah mandi?"

Christian mengangguk santai sambil kembali menyeruput teh miliknya. "Yup, lo bener gue udah mandi dan gue udah wangi."

Daniel membuka sebelah mata, menatap Christian dari ujung rambut sampai kaki, lalu kembali menutup matanya. "Gue benci orang rajin."

Christian mengangkat cangkirnya sedikit, seolah menerima ucapan tersebut sebagai penghargaan. "Terima kasih."

"BUKAN PUJIAN, BANGSAT!"

Christian hanya tersenyum tipis dan kembali menyeruput teh.

Beberapa menit kemudian, setelah omelan Ollan terhadap Justin dan Daniel kini berubah bukan lagi sekadar omelan melainkan menjadi ancaman akan meninggalkan mereka di hotel, akhirnya Justin dan Daniel menyerah. Ketiganya hanya sempat mencuci muka dan menggosok gigi. Tidak ada waktu untuk mandi. Mereka bahkan hampir lupa membawa ponsel masing-masing karena terlalu sibuk mencari barang sambil menggerutu.

"Gue mau ngomong sesuatu, tapi takut dosa."

"Gue juga."

"Apa?"

"Kita bertiga ini korban pengkhianatan."

Christian berjalan melewati mereka dengan santai. "Korban apaan?"

"Lo! Lo tuh pengkhianat."

"Emang gue ngapain?"

"Lo bangun duluan, mandi duluan, wangi duluan, terus duduk manis kayak bangsawan sementara kita berjuang mempertahankan hidup."

"Salah sendiri kalian milih tidur."

"Demi apa pun, gue pengin nyiram muka lo pakai kopi."

"Jangan. Kopi mahal nanti mubazir. Nggak baik"

"NAH, KAN! MASIH SEMPAT MIKIRIN KOPI!"

Mereka akhirnya berjalan menuju restoran hotel. Sepanjang perjalanan, Justin, Ollan, dan Daniel masih menggerutu tentang betapa tidak adilnya dunia memperlakukan mereka pagi itu. Christian sama sekali tidak merasa bersalah. Bahkan, ketika mereka baru sampai di depan pintu restoran, sebuah kalimat keluar dari mulutnya dengan nada begitu tulus sampai ketiganya serentak menoleh.

"Gue nggak bisa bayangin seberapa beruntungnya istri gue nanti punya suami kayak gue. Cakep? iya. Bersih? iya. Morning person? iya."

Hening Justin, Daniel dan Ollan menatap Christian secara bersamaan bahkan Ollan berhenti berjalan. "Gue baru bangun tidur, tapi kenapa udah pengin tidur lagi?"

"Pede banget, anjir."

"Fakta memang nggak selalu nyaman didengar."

Daniel mengusap wajahnya.

"Ya udahlah, santai aja kali. Ini kan masih pagi. Paling cuma ada beberapa orang di restoran hotel nanti."

Beberapa detik kemudian, mereka masuk keluar dari dalam lift dan Daniel langsung ingin menarik kembali seluruh ucapannya.

Ruangan itu sudah cukup ramai. Beberapa meja telah terisi, para staf hilir mudik, dan di antara para tamu hotel terdapat banyak gadis yang mereka kenal dari kegiatan kemarin. Member JKT48 bersama staf dan coach mereka yang ternyata juga menginap di hotel yang sama.

Justin langsung menundukkan kepala. "Niel."

"Apa?"

"Gue belum mandi."

"Gue juga."

Ollan menyahut dsngan percaya diri. "Gue mandi, ya."

Christian meliriknya. "Lo mandi?"

"Ya, minimal cuci muka."

"Itu bukan mandi, goblok."

"DIAM. GUE LAGI MENJAGA HARGA DIRI."

Ketiganya berjalan dengan ekspresi kaku, berusaha terlihat biasa saja meskipun baru saja mengingat bahwa mereka belum mandi.

Namun, di tengah rasa malu itu, pandangan Ollan mendadak tertuju pada meja buffet ekspresinya langsung berubah, matanya berbinar. Seolah baru saja menerima wahyu dari langit. Ollan menepuk pundak Christian dengan semangat. "Chris!"

"Apa?"

"Tiket keberuntungan seumur hidup kita udah kepake."

Christian mengikuti arah pandang Ollan menuju buffet. "Tiket  apa?"

"Bayangin aja, kapan lagi kita makan sambil memandangi para bidadari?"

"Ollan jangan mulai."

"Gue duluan. Misi looting dimulai!"

Tanpa menunggu persetujuan siapa pun, Ollan melesat menuju buffet. Justin menyusul dengan alasan mencari makanan, meskipun matanya beberapa kali melirik ke meja-meja sekitar. Daniel menghela napas sebelum ikut bergerak.

Christian berjalan paling santai. Ia mengambil nasi goreng, secangkir kopi, lalu beberapa makanan lain yang memang ingin dicobanya.

Tidak ada yang aneh dari pagi itu, sampai dia melangkah kearah makanan penutup, pandangannya menangkap sebuah sando di ujung meja buffet. Tersisa hanya satu.

Christian mengulurkan penjepit tepat ketika penjepit lain datang dari arah berlawanan. Christian bahkan belum menoleh, bahkan tidak berniat menoleh. "Gue duluan."

Nada suaranya datar, tanpa kelembutan sedikit pun. Memang begitulah Christian kalau berhadapan dengan orang yang tidak sedang ingin ia manjakan atau perhatikan.

Namun, orang di seberangnya justru menjawab dengan suara yang sangat dikenalnya.

"Enak aja. Aku juga mau."

Tangan Christian berhenti, dia mengenal suara itu. Perlahan ia mengangkat pandangan dan menoleh. Kathrina berdiri di sana, masih memegang piring, menatapnya dengan ekspresi seolah tidak merasa bersalah sedikit pun karena datang tepat ketika makanan terakhir hendak diambil.

"Oh."

Kathrin mengangkat alis. "Oh, doang?"

"Lagi memproses situasi."

"Situasi apaan? Itu sando."

"Gue tahu. Mata gue masih berfungsi."

"Terus kenapa?"

"Ya... memastikan aja."

Kathrina mendengus kecil. Namun, ia tetap memajukan piringnya sedikit, penuh keyakinan bahwa Christian akan menyerahkan makanan itu kepadanya dan Christian memang membuat gerakan seolah hendak meletakkan sando tersebut di piring Kathrin.

Kathrina bahkan sudah bersiap menerimanya. Namun, tepat sebelum menyentuh piring, Christian memutar pergelangan tangannya dan memindahkan sando itu ke piringnya sendiri.

"Punya gue."

Ia menjulurkan lidah sedikit, lalu mengangkat sebelah alis.

"CHRISTIAN!"

Christian sudah berbalik sambil membawa piringnya. "Selamat pagi, Kath."

Kathrina berdiri terpaku beberapa detik, antara ingin tertawa dan ingin melempar serbet ke punggungnya. "Nyebelin banget!"

Christian mengangkat tangan tanpa menoleh, memberi lambaian kecil yang justru membuat Kathrina semakin kesal.

Dari kejauhan, Christian sempat mendengar suara tawa kecilnya. Sudut bibirnya terangkat.

"Pagi-pagi udah ketemu aja."

Ia segera mengalihkan pandangan ke meja teman-temannya sebelum senyum itu bertahan terlalu lama.

Di meja lain, Kathrina akhirnya bergabung dengan Christy, Marsha, dan Indah. Ia meletakkan piringnya sambil masih mengingat wajah Christian ketika mengambil sando terakhir tadi.

"Kenapa mukanya begitu?"

"Nggak kenapa-kenapa."

"Baru datang udah ditanya, dan jawabannya nggak kenapa-kenapa. Klasik."

"Jangan-jangan ketemu seseorang di buffet?"

"Kalian bisa nggak sih sarapan dengan tenang?"

"Bisa. Tapi kalau ada bahan gosip, kenapa harus disia-siakan?"

Kathrina hampir menjawab, tetapi pikirannya kembali melayang ke kejadian semalam. Ke mimpi yang terasa terlalu nyata. Ke sosok Christian yang tersenyum lebar, memeluknya, memanggilnya dengan panggilan manis, lalu menatapnya seolah seluruh dunia hanya menyisakan mereka berdua.

Kathrina menunduk, mengaduk makanannya pelan. *"Kalau gue cerita sama Christy, dia bisa pegang rahasia nggak, ya?"*

Ia melirik Christy sekali, lalu dua kali. Christy yang menyadari tatapannya langsung menoleh. "Apa?"

"Nggak."

"Tin, lo kalau mau ngomong, ngomong aja. Jangan lihat gue kayak mau minjem duit."

Kathrina menarik napas, nyaris membuka mulut untuk bercerita. Namun, Christy tiba-tiba mengambil ponselnya dan menyodorkannya ke depan wajah Kathrina.

"Eh, sebelum itu, lihat ini dulu."

Di layar ponsel tampak sebuah foto yang memperlihatkan empat sekawan: Christian, Daniel, Justin, dan Ollan. Pose mereka sebenarnya cukup biasa, kecuali Ollan yang berdiri dengan gaya kelewat percaya diri, seolah sedang menjalani pemotretan majalah.

Kathrina langsung mengenali mereka. "Lah, ini..."

"Lucu, kan?"

Marsha mendekat untuk melihat. Indah ikut mengintip dari sisi lain. "Kok bisa mereka masuk video lo?"

"Kemarin pas di parkiran. Gue lagi rekam suasana, eh, mereka lewat. Tadinya mau gue hapus, tapi pas gue lihat lagi..." Christy memperbesar foto itu sedikit, sengaja berhenti di bagian Christian. "Sayang banget kalau dihapus."

"Christy!"

"Apa? Gue cuma menghargai dokumentasi."

"Dokumentasi apaan? Dari tadi yang diperbesar cuma satu orang."

Marsha menahan tawa. "Tin, muka lo merah."

"Kepanasan!"

Indah melirik ke arah pendingin ruangan. "Kita di dalam ruangan ber-AC."

"AC-nya kurang dingin!"

Christy langsung menurunkan ponselnya sambil tertawa. Kathrina merebut serbet, pura-pura sibuk mengelap meja agar tidak perlu menatap mereka. Namun, di balik semua candaan itu, ada sesuatu yang belum bisa ia ceritakan.

Sesuatu yang bahkan belum bisa ia pahami sendiri. Sebab, yang membuatnya gelisah bukan sekadar mimpi aneh tentang Christian melainkan kenyataan bahwa saat terbangun, ia sempat berharap bisa kembali ke sana.

Sementara itu, Christian sudah duduk bersama Daniel, Justin, dan Ollan. Mereka menikmati sarapan masing-masing, meskipun Ollan lebih sibuk mengomentari suasana restoran daripada menghabiskan makanannya. "Gue mau bilang sesuatu."

"Kalau soal bidadari, simpan."

"Bukan. Gue mau bilang, sarapan hotel memang punya aura berbeda."

"Karena gratis?"

"Karena suasananya."

"Karena gratis."

"Dua-duanya bisa benar!"

Christian tidak ikut menanggapi. Ia mengambil kopi, menyesapnya, lalu sesekali melihat ponsel. Sando yang tadi direbutnya masih berada di sisi piring, utuh, bahkan bungkusnya belum dibuka. Justin memperhatikannya. "Chris."

"Hm?"

"Lo nggak makan itu?"

Christian melihat sando di piringnya. "Nanti."

"Nanti kapan? Setelah wisuda?"

"Setelah gue mau."

"Jawaban orang yang punya masalah dengan makanan."

"Udah, biarin. Mungkin dia mau mengadakan upacara perpisahan dulu sebelum makan."

"Ide bagus. Kalian mau jadi pembawa acara?"

"Kita bagian makan."

Mereka melanjutkan sarapan dengan obrolan tidak penting yang justru menjadi bagian paling konsisten dari persahabatan mereka. Setelah selesai, keempatnya membereskan barang dan berjalan menuju lift. Jalur menuju lift kebetulan melewati meja rombongan Kathrina.

Christian yang berjalan paling belakang memperlambat langkahnya sedikit ketika melihat Kathrina sedang berbicara dengan ketiga temannya. Ia menunduk sebentar, lalu meletakkan sando yang masih utuh itu di sisi piring Kathrin saat melewati meja mereka.

Gerakannya begitu cepat hingga hampir tidak terlihat. Namun, sebelum melanjutkan langkah, ia sengaja menyenggol kaki Kathrina pelan dengan ujung sepatunya. Kathrina langsung menoleh. Tatapan mereka bertemu.

Dan sekali lagi, Kathrina melihat tatapan khas itu-tenang, sulit dibaca, tetapi entah bagaimana selalu membuatnya merasa seolah Christian sedang memperhatikan sesuatu yang tidak diperhatikan orang lain.

Sementara di dalam kepala Christian, terjadi keributan yang sangat berbeda.

*"Ya Tuhan... Chris, please behave. Nggak bisa. Nih orang pagi-pagi udah cantik aja."*

Ia berdeham kecil, lalu menunjuk sando di sisi piring Kathrin. "Nih, buat kamu aja."

Kathrina melihat sando itu, kemudian menatap Christian lagi. "Katanya punya lo?"

Christian mengangkat bahu. "Look-nya nggak enak, jadi aku kasih buat kamu aja."

"Lah, tadi lo rebut dari gue!"

"Berarti selera kita sama."

Kathrina membuka mulut, hendak membalas, tetapi Christian sudah lebih dulu tersenyum tipis. "Makan yang banyak, ya."

Ucapan itu terdengar sederhana. Tidak ada yang berlebihan. Namun, pilihan katanya membuat Kathrin terdiam sepersekian detik.

Di sampingnya, Christy, Marsha, dan Indah serentak mengalihkan pandangan. Ketiganya berdeham hampir bersamaan seolah mendadak terserang penyakit tenggorokan, sambil mengalihkan pandangan. Ada yang melihat kearah luar jendela, langit-langit restoran hotel bahkan motif gelas. Christian mengerutkan kening. "Kenapa?"

Mereka serentak menjawab. "Nggak."

"Tenggorokan kita lagi gatel."

Christian menatap mereka bergantian, curiga. "Radangnya kompak banget."

Ia kemudian mendekat sedikit ke Kathrina dan menutup sisi mulutnya dengan telapak tangan, seolah hendak menyampaikan rahasia besar.

"Kayaknya temen kamu butuh vitamin. Kasihan, tuh, radangnya barengan."

Kathrina spontan tertawa.

"KITA DENGAR YA!"

Christian langsung menjauh, mengangkat kedua tangan dengan wajah polos. "Lho, gue kan bisik-bisik."

"BISIK-BISIK LO SATU MEJA DENGAR!"

"Berarti volume pendengaran kalian bagus. Harus disyukuri."

Tanpa memberi mereka kesempatan membalas, Christian melambaikan tangan kepada Kathrina. "Duluan, Kath."

"Iya."

Christian berjalan menuju lift dengan santai, menyusul ketiga temannya yang sudah menunggu. Namun, sebelum pintu lift menutup, ia sempat melirik kembali ke arah meja Kathrin. Gadis itu masih memegang sando pemberiannya dan, tanpa sadar, Christian tersenyum kecil. "Bagus. Dimakan, jangan malah dijadiin pajangan."

Ia mengalihkan pandangan sebelum siapa pun menyadarinya. Sayangnya, Daniel sudah melihat semuanya. Daniel hanya diam, tetapi tatapannya mengikuti Christian cukup lama. Ada sesuatu yang semakin sulit ia abaikan dari temannya itu. Christian bisa bercanda, bisa bersikap seolah semuanya biasa saja, bahkan bisa memutarbalikkan situasi hanya demi menggoda Kathrin.

Namun, perhatian kecil yang ia berikan selalu muncul tanpa perlu diminta dan Daniel tahu, perhatian seperti itu tidak selalu mudah dihentikan hanya dengan mengingatkan seseorang tentang batas.



Sesampainya di kamar, ketiga manusia yang tadi pagi mengeluh karena belum mandi akhirnya mengambil keputusan paling masuk akal menurut standar mereka sendiri. Mandi bersama.

Bukan karena mereka mendadak ingin menghemat air atau mempererat persahabatan, melainkan karena waktu check out semakin dekat dan mereka tidak mau terlambat hanya gara-gara antre kamar mandi.

Christian yang sudah mandi sejak pagi berdiri di luar kamar mandi, bersandar di dekat pintu sambil memainkan ponselnya. Dari dalam terdengar suara keributan. "OLLAAAN! SABUN GUE MANA?"

"YA MANA GUE TAU!"

"Itu di tangan lo Justin!"

"OH Iya."

Hening sebentar lalu terdengar suara air kembali menyala. Christian memejamkan mata sejenak. "Tuhan, beri gue kesabaran."

"DARI DALAM JUGA KEDENGARAN, CHRIS!"

"Bagus. Berarti kalian masih punya pendengaran."

Ia kembali membuka ponselnya. Ketika aplikasi X muncul di layar, sebuah unggahan dari akun Kathrina langsung menarik perhatiannya.

Kathrina baru saja mengunggah beberapa foto dari kegiatan kemarin-momen personal meet and greet, dua-shot, dan theatre sementara.

Christian berhenti menggulir layar.

Foto pertama membuat sudut bibirnya terangkat. Ia mengenali ekspresi Kathrina yang ceria, dengan senyum yang terlihat begitu alami. Ia menggeser layar ke foto kedua. Senyumnya semakin lebar.

"Astaga..."

Foto ketiga muncul, Christian terdiam. Ia memandang layar beberapa detik, lalu perlahan menjatuhkan tubuhnya ke kasur. Satu tangan masih memegang ponsel, sementara tangan lainnya meraih guling dan memeluknya ke dada. "Aduh..."

Ia menggeser ke foto keempat dan selesai sudah harga dirinya. Christian membenamkan sebagian wajah ke guling, lalu mengangkat kepala lagi untuk melihat foto itu sekali lagi. "Akhhh... Tuhan, sempurna sekali ciptaan-Mu. Bisa gila gue lama-lama."

Ia menatap layar dengan senyum yang semakin sulit disembunyikan. Karena baginya, melihat Kathrina tersenyum saja sudah cukup untuk membuat pagi yang biasa terasa berbeda.

"Cantik banget, sih..." Hening. "Eh, tapi jangan besar kepala. Lo juga nggak dengar."

Ia mengangguk sendiri, seolah baru saja menyelesaikan debat penting, lalu memeluk gulingnya lebih erat. "Gue cuma mengapresiasi karya Tuhan. Wajar."

Tiba-tiba suara Daniel terdengar dari arah kamar mandi yang sudah terbuka. "Lo ngapain?"

Christian langsung menoleh. Daniel berdiri di ambang pintu dengan rambut basah dan handuk kecil di bahu. Tatapannya berpindah dari wajah Christian, ke guling yang dipeluknya, lalu ke ponsel yang masih menyala di tangannya. Hening dua detik.

"Oh."

Christian buru-buru duduk tegak. "Oh apaan?"

"Nggak."

"Muka lo ngomong banyak hal."

Daniel mengangguk pelan, lalu menunjuk ponsel Christian. "Itu foto Kathrina, kan?"

Christian langsung mengunci layar. "Bukan."

"Gue udah lihat." Daniel menahan tawa, kemudian berjalan mendekat sambil mengambil barang-barangnya. "Chris."

"Apa?"

"Lo tahu, kan, kalau lo tuh makin mudah dibaca?"

Christian mengernyit. "Maksud lo?"

Daniel menatapnya sebentar, seolah ingin mengatakan sesuatu yang lebih serius. Namun, ia akhirnya hanya menggeleng. "Nggak jadi. Nanti aja."

"Aneh."

"Iya. Gue memang aneh."

Ia berbalik menuju koper, meninggalkan Christian yang masih duduk di kasur sambil memegang ponsel.

Beberapa detik kemudian, Christian kembali membuka unggahan Kathrina. Senyumnya muncul lagi. Lalu ia mendadak menurunkan ponsel, menatap langit-langit kamar, dan menghela napas panjang. "Gawat."

Dari arah koper, Daniel menyahut tanpa menoleh. "Apa lagi?"

"Nggak ada."

"Kalau nggak ada, jangan ngomong sendiri!"

"Gue lagi berdoa!"

"BERDOA KOK MELUK GULING?"

Christian memandangi guling di pelukannya, kemudian meletakkannya perlahan di samping tubuh. "Yaudah sih." Daniel tertawa, sementara Christian kembali menatap layar ponselnya diam-diam. Ia tahu dirinya sudah jatuh terlalu dalam untuk sekadar menyebut ini kekaguman biasa. Namun, untuk saat ini, ia masih memilih menyimpan semuanya sendiri.

Setidaknya, sampai ia benar-benar tahu apa yang harus dilakukan dengan perasaan yang bahkan belum berani ia beri suara. Dan jauh di dalam pikirannya, satu hal terus berputar: kalau saja keadaan mereka berbeda, mungkin ia tidak perlu belajar menyembunyikan senyum setiap kali melihat gadis itu.

Tapi kenyataan tidak pernah berubah hanya karena seseorang menginginkannya. Christian mengunci ponsel, menarik napas, lalu bangkit untuk membantu teman-temannya bersiap.

"Ayo, cepetan. Kita check out."

"Tumben buru-buru."

Christian mengambil kopernya.

"Gue mau pulang sebelum kalian bikin gue kehilangan akal."

Justin muncul dari kamar mandi sambil merapikan kaus. "Telat. Akal lo udah hilang sejak tadi."

"Setuju."

Christian menatap keduanya datar. "Gue hitung sampai tiga."

Justin dan Ollan langsung mengambil barang masing-masing. Daniel hanya menggeleng sambil tersenyum kecil. Hari itu masih panjang. mereka belum tahu, di antara foto-foto yang tersimpan di ponsel, candaan di meja sarapan, dan ada semakin banyak hal yang tak lagi bisa dianggap kebetulan.
`
 },
{
title: "SATU LANGKAH",
    text: `
Christian kembali menyandarkan punggungnya ke headboard kasur. Koper miliknya sudah tertutup rapi, barang-barang penting sudah masuk ke tas, dan ia tinggal menunggu tiga manusia lain yang sejak tadi seolah sedang mempersiapkan diri untuk pindah negara, bukan sekedar check out hotel.

Di tangannya, ibu jarinya masih sibuk menggulir timeline X. Sesekali ia berhenti membaca unggahan, sesekali mendengus geli melihat perdebatan tidak penting yang muncul di beranda.

Namun, entah kenapa, pagi itu pikirannya mendadak melompat ke sesuatu yang sama sekali berbeda. Ia keluar dari laman X, lalu membuka Instagram, lalu mengetik nama yang sudah cukup akrab di kepalanya.

**Kathrina.**

Christian masuk ke profil Kathrina dan melihat unggahan terbarunya sekali lagi. Senyum kecil muncul di sudut bibirnya. Ia menekan tombol pesan, menatap kolom DM beberapa saat, kemudian mulai mengetik.
Christian: *"Kath, I'm so proud of you. Performance kamu keren banget pas theater sementara kemarin, pertahanin ya dan jaga kesehatan terus."*

Ia membaca ulang pesannya. Tidak ada yang aneh. Pujian biasa dari seorang penggemar kepada idolanya. Ia pun menekan kirim. Pesan terkirim, seharusnya selesai sampai di situ. Namun, jempol Christian kembali bergerak. Ia mengetik sesuatu yang jauh lebih singkat, tanpa penjelasan, tanpa basa-basi, bahkan tanpa mencoba memperhalus maksudnya.
Christian: *"Kathrina, I love you."*
Kirim.

Christian menatap layar selama beberapa detik, kemudian mengangkat sebelah alis seolah baru saja menyelesaikan pekerjaan paling sederhana di dunia.

*"Nggak aneh. Kathrin nggak akan sadar kalau ini bagian dari perasaan gue. Gue yakin dia udah nerima banyak komentar, DM, 'I love you', atau sejenisnya. Buat dia, mungkin ini cuma satu dari sekian banyak pesan yang masuk."*

Ia mengunci layar, lalu kembali membuka X dengan santai.

*"Lagipula, gue nggak minta dia membalas. Gue cuma ngomong apa yang gue rasain. Selesai."*

Pemikiran itu terdengar sangat masuk akal. Setidaknya, menurut Christian yang terkenal bisa membuat keputusan aneh terdengar seperti kesimpulan rapat direksi. Sayangnya, kedamaian itu tidak bertahan lama.

Ollan yang sejak tadi sibuk memasukkan barang ke koper mendadak berdiri, memandang Christian yang duduk santai sambil bermain ponsel, lalu menggelengkan kepala dengan ekspresi kecewa.

"Sumpah, Christ. Gue bener-bener sedang mempertanyakan rasa solidaritas lo sebagai teman."

Christian bahkan tidak mengangkat kepala. "Turut berduka."

"LO DENGERIN GUE NGOMONG NGGAK, SIH?!"

"Dengar. Sayangnya, nggak ada yang bisa gue bantu."

Ollan menunjuk koper yang masih terbuka, lalu menunjuk Christian yang bahkan sudah duduk seperti orang yang sedang menunggu sopir pribadi. "Gue makin yakin love language lo tuh bukan act of service, bukan juga words of affirmation. Love language lo tuh acts of disappearance. Pas temen butuh bantuan, lo menghilang. Pas ada makanan gratis, lo muncul paling depan."

Justin yang sedang merapikan rambut langsung tertawa. "Anjir, masuk akal."

"Kalau gue tambahin, quality time dia juga cuma berlaku kalau orangnya nggak berisik."

Christian akhirnya mengangkat wajah. "Berarti kalian bertiga udah cukup berpengalaman memahami gue. Selamat."

"BUKAN BUAT DIBANGGAIN, BANGSAT!"

Christian kembali menunduk menatap ponsel, menyembunyikan senyum tipisnya. Ia tidak berniat memberi tahu mereka soal DM yang baru dikirimnya. Bukan karena takut diejek, meskipun kemungkinan itu sangat besar, melainkan karena ia sendiri tidak merasa perlu menjelaskan sesuatu yang bahkan belum ingin ia beri nama di depan orang lain. Namun, satu hal sempat terlintas di benaknya.

*"Gue baru aja bilang I love you ke orang yang gue cintai."*

Ia berhenti menggulir layar. *"Lewat DM pula."*nChristian memejamkan mata sesaat. *"...Gue makin nggak ngerti sama diri gue sendiri."*

Di kamar lain, Kathrina sedang memastikan tidak ada barang yang tertinggal. Koper sudah hampir tertutup, tas kecil sudah terisi, dan barang-barang di meja rias satu per satu berpindah ke tempatnya. Christy yang berada di dekat koper tampak jauh lebih terorganisasi dibandingkan Kathrin. Ia melipat beberapa barang, memasukkannya ke dalam tas, lalu memeriksa bagian bawah meja sebelum beranjak. Sementara itu, Kathrin beberapa kali melirik ke arahnya.

Sekali, dua kali dan ketiga kalinya, Christy berhenti melipat pakaian. "Tin."

Kathrina langsung menoleh. "Hah?"

"Lo mau ngomong sesuatu atau mau bikin gue merasa kayak tersangka?"

Kathrina memainkan ujung bajunya. Ia sempat membuka mulut, tetapi menutupnya lagi. Ada sesuatu yang sejak semalam terus mengganjal pikirannya, dan setelah semua kejadian pagi ini, ia merasa tidak bisa terus berpura-pura bahwa semuanya baik-baik saja.

"Chris, gue kayaknya..." Christy menunggu dan Kathrina menarik napas. "Gue kayaknya jatuh cinta, tapi gue masih belum yakin."

Christy hanya mengangguk sambil kembali memasukkan barang ke dalam koper. "Oh, yaudah. Itu wajar dan normal."

Kathrina terdiam. "HAH?"

Christy menoleh sebentar. "Kenapa? Lo berharap gue pingsan?"

"Ya nggak gitu juga!"

"Terus gue harus gimana? Berdiri, teriak, terus manggil ambulans karena temen gue punya perasaan?"

Kathrina menutup wajahnya dengan kedua tangan. "Ya Tuhan, kenapa gue cerita sama lo..."

Christy tertawa kecil, lalu kembali merapikan barang. Setelah beberapa saat, ia menutup ritsleting kantong kecil dan berbicara seolah sedang menyampaikan kesimpulan yang sudah ia ketahui sejak awal. "Dan bisa gue tebak, orangnya Christian."

Kathrin perlahan menurunkan tangannya ia tidak membantah hanya mengangguk kecil.

Christy tidak terlihat terkejut. Ia justru menarik koper lebih dekat, kemudian duduk di tepi kasur agar bisa memandang Kathrin dengan lebih leluasa. "Gue tahu lo takut."

"Lo tahu, kan, kita punya aturan."

"Ya, gue tahu."

Kathrina menunduk. "Gue nggak mau bikin masalah. Gue juga nggak mau bikin dia kena dampaknya. Gue bahkan nggak tahu ini perasaan gue beneran atau cuma karena..."

"Karena mimpi lo semalam?" Kathrina mendongak cepat Christy menghela napas kecil, lalu melanjutkan dengan nada yang lebih lembut.

"Tin, punya perasaan itu bukan salah lo. **Tuhan memang menciptakan manusia dengan perasaan.** Tinggal dari lo-nya lagi, bagaimana lo menyikapinya."

Ia menggeser koper ke samping dan menatap Kathrina dengan serius.

"Sebagai teman yang baik, gue nggak bakal nyaranin lo buat melewati batas. Lo tahu aturan yang lo punya, dan gue tahu lo juga nggak mau sembarangan mengambil keputusan. Tapi punya perasaan sama seseorang bukan berarti lo otomatis melakukan sesuatu yang salah."

Kathrina diam, menyimak setiap perkataan Christy.

"Lagian, kalau emang takdirnya sama lo, ya... siapa yang tahu? Tapi jangan sampai kalimat itu bikin lo merasa harus menunggu seseorang atau membuat seseorang harus jadi milik lo. Hidup bukan cuma soal siapa yang akhirnya bersama siapa."

Ia tersenyum tipis.

"Yang penting, lo tetap tahu batas, tetap jaga diri, dan jangan menyakiti diri sendiri cuma karena perasaan yang belum tentu bisa lo jawab sekarang."

Kathrina mengangguk pelan. Entah kenapa, kalimat-kalimat sederhana itu membuat dadanya terasa sedikit lebih lega. Christy kemudian menyandarkan kedua tangannya di atas koper.

"Lagian, ada yang namanya komitmen, kan? Bukan cuma soal aturan, tapi juga soal bagaimana lo menjaga kepercayaan yang udah diberikan ke lo."

Ia berhenti sebentar, lalu menambahkan dengan nada yang lebih santai. "Oh ya Kath, kalau lo mau cerita, cerita aja. Nggak apa-apa. Gue bakal dengerin. Jangan sampai lo mendem semuanya sampai kebawa mimpi."

Kathrina langsung mengernyit. "Sebentar. Maksud lo apa?"

"Pas gue bangunin lo semalam, lo nyebut nama dia."

Kathrina membeku. "...Gue nyebut nama Christian?"

"Iya."

Kathrina menatap kosong ke depan, mencoba mengingat kembali mimpi yang perlahan memudar dari ingatannya. Wajah Christian yang tersenyum lebar. Suaranya yang lembut.

Cara laki-laki itu memanggilnya, memeluknya, dan mengatakan sesuatu yang di dunia nyata mungkin tidak akan pernah ia dengar dengan cara yang sama. Christy memperhatikan perubahan ekspresi sahabatnya.

"Makanya gue mau tanya sesuatu. Lo suka Christian yang di kehidupan nyata, atau Christian yang ada di mimpi lo?"

Kathrina tidak langsung menjawab. Pertanyaan itu justru membuatnya semakin bingung.

Sebab, Christian dalam mimpinya terasa begitu berbeda. Ia lebih terbuka, lebih manja, lebih berani menunjukkan kasih sayang. Ia memanggil Kathrin dengan panggilan yang membuat gadis itu merasa istimewa, bahkan mengatakan hal-hal yang selama ini hanya bisa Kathrin bayangkan.

Namun, Christian yang asli juga memiliki sisi yang tidak kalah sulit dilupakan. Cara ia menanggapi lelucon, bagaimana ia tetap tenang saat orang lain sibuk membuat keributan, sampai perhatian-perhatian kecil yang selalu datang tanpa banyak kata. Dan pagi ini, ketika Christian memberikan sando kepadanya, Kathrin sempat melihat ekspresi yang sama dengan sosok dalam mimpinya. Bukan ekspresi yang sama persis hanya tatapan itu.

Tatapan yang membuatnya merasa seolah ada banyak hal di balik sikap datar Christian yang belum pernah ia lihat.

"Gue nggak tahu."

Christy mengangguk, menerima jawaban itu tanpa mendesak.

"Di mimpi, dia beda banget. Dia lebih... terbuka. Manis juga. Gue bahkan nggak pernah membayangkan dia bakal ngomong kayak gitu ke gue."

"Terus?"

"Tapi waktu gue bangun, gue masih mikirin dia. Bukan cuma Christian yang ada di mimpi itu. Gue juga mikirin Christian yang asli."

Ia memainkan jari-jarinya sendiri. "Jadi gue nggak tahu, apa gue suka dia karena mimpi itu, atau mimpi itu cuma bikin gue sadar kalau ternyata gue udah punya perasaan dari sebelumnya."

Christy terdiam sejenak, kemudian mengangguk. "Nah, itu baru jawaban yang jujur. Lo nggak harus menemukan jawabannya pagi ini, Kath."

Kathrina akhirnya tersenyum kecil. "Gue nggak nyangka ternyata selain ngang-ngong, blah-bloh, sama bengong, lo punya pikiran dewasa juga."

Christy menatapnya datar. "Terima kasih. Gue akan mencatat bahwa penghinaan itu disampaikan dengan penuh kasih sayang."

Kathrina tertawa.

"Tapi serius, ya. Jangan buru-buru menyimpulkan apa pun. Kenali perasaan lo sendiri dulu. Jangan sampai lo jatuh cinta sama bayangan seseorang yang lo buat di kepala, sampai lupa melihat orang yang sebenarnya ada di depan lo."

Kathrina mengangguk lagi. Untuk pertama kalinya sejak terbangun dari mimpi itu, ia merasa tidak harus segera menemukan jawaban. Ia hanya perlu jujur kepada dirinya sendiri dan mungkin, untuk sementara, itu sudah cukup.

Tidak lama kemudian, keempat sekawan itu akhirnya berhasil keluar dari kamar dengan semua barang bawaan mereka. Setelah memastikan tidak ada yang tertinggal, mereka turun menuju lobi hotel.

Ollan berjalan paling depan sambil mengomel karena Justin nyaris meninggalkan kabel charger di dalam kamar. Daniel sibuk memastikan semua barang sudah terbawa, sementara Christian berjalan di belakang mereka dengan satu tangan memegang tali tas dan tangan lainnya menggenggam ponsel.

Ia terlihat santai, terlalu santai, malah. Namun, matanya sesekali bergerak ke kiri dan kanan, memperhatikan orang-orang yang berada di lobi mencari seseorang.

Setiap kali melihat sosok yang sekilas mirip Kathrin, pandangannya sempat berhenti. Lalu ia kembali menatap lurus ke depan, berpura-pura tidak terjadi apa-apa.

*"Belum turun, mungkin."* Christian melirik ke arah meja resepsionis. *"Atau udah di mobil."*

Ia mengalihkan pandangan lagi, lalu merapikan tali tasnya. *"Ngapain juga gue nyariin? Kita cuma mau check out."*

Ollan yang berjalan di depan tiba-tiba berhenti. Christian yang sedang melamun tidak menyadarinya.

*Bruk!*

Christian menabrak punggung Ollan. "Anjir! Lo jangan berhenti mendadak!"

Ollan berbalik dengan ekspresi tersinggung. "LAH, LO YANG JALAN KAYAK ZOMBIE!"

Justin langsung tertawa sampai harus memegang bahu Daniel. "HAHAHAHA! KENA LO!"

Ollan menunjuk Christian dengan wajah tidak terima. "Gue berhenti karena ada orang di depan, goblok!"

"Ya bilang."

"Emang gue harus pasang lampu rem dipunggung?!"

Daniel mengusap wajahnya. "Ya Tuhan, baru turun lift udah ribut. Kita belum check out, tapi rasanya gue udah pengen pulang."

Christian mengangkat bahu, lalu berjalan melewati Ollan. "Makanya jangan menghalangi jalan orang."

"CHRISTIAN!"

Namun, sebelum Ollan sempat mengejar, Justin tiba-tiba menyenggol lengannya dan menunjuk ke arah area tempat duduk dekat jendela. "Eh, bentar."

Di sana sudah ada beberapa member JKT48 yang duduk menunggu anggota rombongan lainnya. Sebagian berbincang dengan staf, sementara yang lain sibuk memeriksa ponsel atau menikmati minuman pagi. Christian yang tadinya berjalan santai kembali memperlambat langkahnya. Matanya bergerak menyapu area tersebut sekilas.

Lalu sekali lagi Daniel memperhatikan perubahan kecil itu, tetapi tidak berkata apa-apa. Ollan justru menyeringai setelah menangkap arah pandangan Christian. "Ohhh..."

Christian langsung menoleh. "Oh apaan?"

"Nggak. Gue cuma baru sadar ternyata mata lo masih berfungsi."

"Sayangnya, telinga gue juga. Jadi gue dengar omongan lo."

Justin terkekeh. "Tenang, Chris. Kita nggak akan bilang siapa-siapa kalau lo lagi nyari orang."

Christian berhenti berjalan dan menatap keduanya bergantian.

"Gue nggak nyari siapa-siapa gue cuma lagi nyari jalan keluar."

"Jalannya di depan."

"Terima kasih, *Google Maps.*"

Mereka kembali berjalan menuju area resepsionis. Namun, ketika melewati deretan kursi itu, Christian sekali lagi melirik ke samping dan kali ini, ia melihat sosok yang sejak tadi dicari-carinya.

**Kathrina.**

Gadis itu duduk bersama Christy, Marsha, dan Indah. Ia sedang berbicara sambil tersenyum kecil, sama sekali tidak menyadari bahwa seseorang baru saja menghabiskan beberapa menit terakhir berpura-pura tidak mencarinya.

Langkah Christian tidak berhenti ia hanya menatap sekilas, kemudian kembali menghadap ke depan. Namun, sudut bibirnya naik sedikit.

*"Oh. Udah turun."*

Ia memasukkan ponsel ke saku, berusaha mengabaikan rasa lega yang muncul tanpa diundang. *"Bagus. Sekarang tinggal check out."*

Sederhana, sampai ia teringat bahwa beberapa menit lalu ia mengirim dua DM kepada gadis itu, dan salah satunya berisi tiga kata yang selama ini hanya berani ia simpan di dalam kepala. Christian menelan ludah kecil, lalu mempercepat langkahnya untuk menyusul teman-temannya.

"Semoga dia nggak buka Instagram sekarang."

Di belakangnya, Daniel melihat ekspresi Christian yang mendadak berubah sedikit kaku. "Chris?"

"Apa?"

"Lo kenapa?"

"Nggak kenapa-kenapa."

Daniel menatapnya beberapa detik. "Jawaban lo makin lama makin mencurigakan."

"Berarti kemampuan investigasi lo meningkat."

Daniel tidak membalas. Ia hanya menyimpan kecurigaannya sendiri, lalu berjalan di samping Christian menuju resepsionis.

Sementara itu, di area tempat duduk, Kathrina sedang mengeluarkan ponselnya dari tas ia berniat memeriksa pesan yang masuk sebelum rombongan mereka berangkat.

Layar menyala sebuah notifikasi Instagram muncul di bagian atas. **Christian mengirimi Anda pesan.** Tangan Kathrina berhenti bergerak tatapannya tertahan pada nama itu. Christy yang duduk di sebelahnya langsung menyadari perubahan ekspresi tersebut.

"Kenapa, Tin?"

Kathrina tidak menjawab. Ia hanya menatap layar, jantungnya mendadak berdebar sedikit lebih cepat. Sebab, di antara semua hal yang sedang berusaha ia pahami pagi itu, satu pertanyaan baru saja muncul.

*"Christian nge-DM gue?"*

Dan ia sama sekali belum tahu bahwa pesan itu mungkin akan membuat pikirannya semakin sulit membedakan mana perasaan yang lahir dari mimpi, dan mana yang sebenarnya sudah tumbuh jauh sebelum ia terbangun.
`
 },
{
title: "SEBUAH PENGAKUAN TANPA KEPASTIAN",
    text: `
Kathrina masih menatap notifikasi Instagram di layar ponselnya. Nama Christian tertera di sana, disusul pemberitahuan bahwa laki-laki itu telah mengirimkan dua pesan. Christy yang duduk di sebelahnya langsung melirik. "Siapa, Tin?"

"Christian."

Christy berhenti merapikan tas. "HAH? Christian yang itu?"

"Memangnya ada berapa Christian?"

"Gue cuma memastikan. Coba buka."

Kathrin menekan notifikasi itu. Pesan pertama muncul di layar.
Christian: *"Kath, I'm so proud of you. Performance kamu keren banget pas theater sementara kemarin, pertahanin ya dan jaga kesehatan terus."*
Senyum kecil muncul di wajah Kathrin. Ia membaca pesan itu sekali lagi, memperhatikan setiap kata yang dikirimkan Christian. Tidak berlebihan, tidak dibuat-buat. Hanya dukungan sederhana yang terasa tulus. Lalu matanya bergerak ke pesan kedua.
Christian: *"Kathrina, I love you."*
Senyumnya perlahan menghilang Kathrina berkedip sekali, dua kali.

"...Chris."

"Apa?"

"Ini orang kenapa?"

Christy mengambil napas, kemudian mencondongkan tubuh untuk melihat layar. Begitu membaca pesan kedua, ia langsung menutup mulut dengan tangan. "OH."

"Jangan 'oh' doang!"

"Terus gue harus bilang apa?!"

Kathrina kembali menatap layar. Ada banyak kemungkinan yang muncul di kepalanya. Bisa jadi Christian mengatakannya seperti seorang penggemar yang menyampaikan rasa sayang kepada idolanya.

Ia tentu bukan satu-satunya orang yang pernah menulis tiga kata itu kepada Kathrin. Pesan serupa mungkin sudah masuk berkali-kali. Namun, setelah mimpi semalam, setelah percakapan dengan Christy, dan setelah kejadian di meja sarapan tadi, pesan itu terasa berbeda. Atau mungkin, justru dirinya sendiri yang mulai melihatnya secara berbeda. "Menurut lo ini maksudnya apa?"

"Kalau gue bisa baca pikiran orang, gue udah buka jasa konsultasi."

"Gue serius, Christy..."

Christy mengamati wajah sahabatnya, lalu menjawab lebih hati-hati.

"Tin, dia bisa aja ngomong begitu karena dia sayang sama lo sebagai idolanya. Bisa juga ada maksud lain. Tapi kita nggak bisa tahu cuma dari tiga kata." Kathrina mengangguk pelan.

"Jangan langsung mengambil kesimpulan cuma karena lo lagi memikirkan dia. Dan jangan merasa harus membalas sesuatu yang belum lo pahami."

Kathrina kembali membaca pesan itu.
**I love you.**

Tiga kata yang seharusnya sederhana, tiga kata yang selama ini sering ia dengar dari penggemar tetapi kali ini, nama pengirimnya membuatnya bertanya-tanya apakah ia benar-benar mengenal Christian sedalam yang ia kira.

"Dia biasanya tertutup banget."

"Gue nggak tau, karena dia nggak pernah ngobrol sama gue."

"Tapi kadang dia bisa perhatian, kadang nyebelin dan kadang ngomongnya bikin pengin gue lempar sandal."

"Deskripsi yang sangat romantis."

Kathrina melotot, Christy langsung menutup mulut dan menahan tawanya. Kathrin tidak membalas. Ia hanya kembali menatap ponselnya, kemudian memutuskan untuk tidak menjawab pesan itu sekarang. Bukan karena tidak peduli. Justru karena ia mulai peduli, dan ia tidak ingin memberikan jawaban yang salah hanya karena perasaannya sedang berantakan.

Ia mengunci layar ponsel, memasukkannya ke tas, lalu menarik napas panjang. "Gue harus memahami diri gue sendiri dulu."

Christy menepuk pelan bahunya. "Udah. Ayo, kita siap-siap. Nanti yang lain nyariin."

Kathrina mengangguk namun, sepanjang perjalanan meninggalkan hotel, tiga kata itu tetap tinggal di pikirannya.

Sementara di tempat lain, Christian sama sekali tidak tahu bahwa pesannya telah dibaca dan untuk pertama kalinya setelah mengirimkannya, ia merasa lega sekaligus takut akan sesuatu yang belum terjadi.



Hari-hari berlalu begitu cepat tanpa terasa. Kegiatan kembali memenuhi jadwal masing-masing. Ada pekerjaan, perkuliahan, latihan, pertunjukan, dan rutinitas yang tidak memberi banyak ruang bagi seseorang untuk duduk terlalu lama bersama pikirannya sendiri.

Christian dan Kathrina masih bertemu sesekali dalam batas hubungan mereka sebagai penggemar dan idolanya. Mereka masih bisa bercanda. Christian masih bisa menggodanya, Kathrina masih bisa membalas dengan wajah kesal yang tidak pernah benar-benar menyembunyikan tawanya.

Tentang DM itu, tidak ada pembicaraan lanjutan. Christian tidak menanyakannya, Kathrin tidak membahasnya dan waktu terus bergerak. Beberapa bulan kemudian, sebuah pengumuman baru membawa mereka ke titik yang tidak pernah benar-benar dipersiapkan oleh keduanya.



Backstage theater JKT48 sore itu terasa lebih ramai dari biasanya. Para member duduk berjejer di lantai, sebagian bersandar ke dinding, sebagian lagi saling berbisik sambil menunggu pengumuman dari *General Manager* yang berdiri di depan mereka.

Kathrina duduk di antara rekan-rekannya. Ia berusaha terlihat santai, meskipun sesekali jemarinya bergerak memainkan ujung pakaian.

"Oke, semuanya. Hari ini kita akan mengumumkan member yang terpilih untuk membawakan single terbaru kita, berjudul** Andai 'Ku Bukan Idola.**"

Beberapa member langsung saling pandang. Ada yang menahan napas, ada yang membetulkan posisi duduk, dan ada pula yang berbisik kecil kepada teman di sebelahnya.

Pengumuman nama pun dimulai.

Fiony, Christy, Michie, Freya, Marsha, Muthe, Jessi, Gita, Greesel, Olla, Gracie dan terakhir-Kathrina.

Kathrina mengangkat wajah ketika mendengar namanya. Christy yang duduk tidak jauh darinya langsung tersenyum dan menyenggol lengannya pelan. "Selamat, Tin."

"Makasih, lo juga selamat ya"

Ia tersenyum, tetapi pikirannya sempat melayang pada judul single tersebut.

**Andai 'Ku Bukan Idola.**

Entah mengapa, judul itu terasa seperti sebuah pertanyaan yang sudah lama ia hindari. Sebuah kalimat yang pernah terpikiran didalam dirinya.

Tak lama kemudian, mereka mulai membaca materi lagu yang diberikan.

Suasana yang semula riuh perlahan menjadi lebih tenang. Setiap member memperhatikan lembaran di tangannya, mengikuti arahan tim, dan mencoba memahami emosi yang harus disampaikan.

Ketika tiba gilirannya, Kathrina membaca pelan. *"Ku tak bisa berhenti jadi Idola, Kamu juga pasti memahaminya, kan? Dukungan yang t'lah kuterima, tak mungkin ku mengecewakannya."*

Suaranya terdengar jelas di ruangan ia berhenti sebentar. Kalimat itu membuatnya memikirkan semua hal yang telah membawanya sampai ke tempat ini.

Latihan yang panjang, panggung yang memberinya pengalaman, orang-orang yang datang untuk mendukung, serta meluangkan waktu dan tenaga demi melihatnya tampil. Ia menyayangi tempat ini bukan sekadar karena statusnya sebagai idol, melainkan karena semua hal yang telah tumbuh dalam hidupnya sejak ia berada di sini.
Kathrina melanjutkan membaca. *"Hal yang kuimpikan sedari dulu. Hari-hari bernyanyi dan menari. Ingin kurasakan jatuh cinta yang sangatlah membara. Tapi sepertinya Tuhan pun berkata, ini belum waktunya."*

Kali ini, suaranya sedikit melambat di bagian akhir ini belum waktunya. Kathrina menatap lembaran di tangannya lebih lama dari yang diperlukan.

Selama beberapa bulan terakhir, ia mulai memahami bahwa perasaannya terhadap Christian bukan sekadar rasa nyaman ketika bertemu seseorang yang menyenangkan. Ada sesuatu yang tumbuh di sana, meskipun ia belum sepenuhnya tahu bagaimana menyebutnya tanpa merasa takut.

Ia juga tidak bisa mengabaikan kenyataan bahwa dirinya memiliki tanggung jawab. Ada kepercayaan yang dijaga, ada perjalanan yang masih ingin ia tempuh, dan ada mimpi yang tidak ingin ia tinggalkan begitu saja. Perasaan tidak serta-merta membuat semua itu menghilang dan mimpi tidak otomatis menjadi kenyataan hanya karena seseorang menginginkannya. Kathrina menarik napas pelan.

Untuk pertama kalinya, ia merasa lagu yang sedang dibacanya bukan hanya sebuah cerita tentang seseorang yang jatuh cinta melainkan tentang seseorang yang harus memilih bagaimana menjaga perasaannya tanpa mengkhianati hal-hal lain yang juga ia cintai.

Christy meliriknya sekilas. Ia tidak mengatakan apa-apa, hanya memberikan senyum kecil seolah memahami bahwa pikiran Kathrin sedang jauh dari ruangan itu.

Reading pun berlanjut bersama member lainnya namun, kalimat terakhir tadi terus terngiang di kepala Kathrin.

**Ini belum waktunya.**


Hari perilisan dan penampilan perdana single itu akhirnya tiba. Setelah penampilan selesai, area sekitar theater mulai kembali sibuk. Para penggemar berangsur meninggalkan tempat, staf membereskan berbagai keperluan, sementara beberapa member masih berada di dalam untuk menyelesaikan agenda mereka.

Christian berdiri agak jauh dari pintu keluar, kedua tangannya masuk ke saku celana. Daniel, Justin, dan Ollan sebenarnya berada tidak jauh darinya, tetapi kali ini tak seorang pun melontarkan lelucon.

Mereka tahu Christian datang bukan semata-mata untuk melihat penampilan. Ia sudah memikirkan percakapan ini selama berbulan-bulan.

Berkali-kali ia mencoba meyakinkan dirinya bahwa ia bisa terus menjalani semuanya seperti biasa. Menjadi penggemar, mendukung Kathrin, menikmati setiap kesempatan yang ada tanpa berharap lebih. Namun, perasaan tidak selalu mengikuti keputusan yang paling masuk akal.

Dan hari ini, setelah mendengar lagu itu dibawakan di theater, ia akhirnya memahami satu hal: ia tidak bisa meminta Kathrin memilih sesuatu yang bertentangan dengan apa yang ia yakini. Ia juga tidak bisa meminta kepastian hanya agar dirinya sendiri merasa tenang. Yang bisa ia lakukan hanyalah berkata jujur, lalu membiarkan Kathrina menentukan langkahnya sendiri.

Ketika Kathrian akhirnya keluar dari area backstage, Christian berdiri tegak. Kathrina menyadari dan melihat keberadaanya. Langkahnya melambat sedikit, tetapi ia tetap mendekat. "Christian?"

"Kath, boleh ngobrol sebentar?"

Kathrina memandangnya beberapa detik sebelum mengangguk. "Boleh."

Mereka bergeser ke area yang lebih tenang, masih dalam jarak yang wajar dari pintu theater. Tidak ada sentuhan, tidak ada gerakan berlebihan.

Hanya dua orang yang akhirnya berdiri berhadapan dengan banyak hal yang belum pernah mereka ucapkan.

Christian menatap Kathrin untuk sekali ini, ia tidak menyembunyikan kegugupannya di balik lelucon. "Gue udah mikirin ini lama."

Kathrina tidak menyela.

"Gue tahu posisi gue. Gue tahu lo punya tanggung jawab, punya mimpi, dan punya banyak orang yang udah mendukung lo sampai sekarang. Gue nggak datang ke sini buat minta lo mengorbankan semua itu."

Ia berhenti sebentar, mencari kata-kata yang tidak akan membuat maksudnya terdengar seperti tuntutan. "Gue juga nggak mau bikin lo merasa harus jawab sesuatu cuma karena gue udah ngomong."

Kathrina menatapnya dengan tenang, meskipun dadanya terasa semakin sesak oleh dugaan tentang apa yang akan disampaikan Christian.

Christian menarik napas. "Gue sayang sama lo, Kath. Bukan cuma sebagai idol yang gue dukung. Perasaan gue udah sampai di titik yang nggak bisa gue sebut sekadar kagum lagi."

Ia tersenyum tipis, tetapi kali ini senyumnya terasa lelah. "Gue nggak tahu kapan mulainya. Mungkin dari semua pertemuan nggak sengaja itu. Mungkin dari hal-hal kecil yang awalnya gue anggap biasa. Yang jelas, gue tahu sekarang."

Kathrina tetap diam.

"Gue nggak minta lo membalas. Gue cuma nggak mau terus berpura-pura kalau semuanya biasa aja."

Ia menunduk sejenak, kemudian kembali menatap Kathrin. "Dan setelah gue ngomong ini, lo nggak punya kewajiban apa pun ke gue. Lo tetap bisa menjalani hidup lo seperti biasa. Gue nggak akan menjadikan perasaan gue alasan buat mengganggu pilihan lo."

Kathrina bisa merasakan tenggorokannya mengering menahan rasa tercekat.

Inilah yang selama ini ia takutkan sekaligus ingin ia pahami. Christian akhirnya mengatakan apa yang ada di hatinya, tetapi tidak memaksanya memberikan sesuatu sebagai balasan.

Tidak ada tuntutan, tidak ada permintaan untuk menyembunyikan hubungan, tidak ada ajakan untuk melanggar batas. Hanya kejujuran yang akhirnya mendapat tempat.

Kathrina menarik napas pelan. Ia teringat kembali pada lirik yang dibacanya saat reading, pada dukungan yang telah ia terima, pada mimpinya, dan pada pesan Instagram yang masih ia ingat sampai sekarang.

Lalu ia menjawab. "Christian, isi di dalam single ini yang ngejawab semuanya."

Christian mengerutkan kening tipis, mencoba memahami maksudnya dan Kathrina melanjutkan dengan suara lembut, tetapi jelas.

"Gue punya perasaan, dan gue juga punya hal-hal yang sangat gue sayangi dalam hidup gue sekarang. Gue nggak mau membuat keputusan hanya karena takut kehilangan seseorang, tapi gue juga nggak mau mengabaikan perjalanan yang udah gue pilih."

Kathrina menatap Christian tanpa berusaha menyembunyikan kesungguhannya. "Jadi, gue nggak bisa kasih lo jawaban iya atau nggak hari ini. Bukan karena gue mau menggantung lo. Gue cuma nggak mau memberi jawaban yang belum tentu bisa gue pertanggungjawabkan."

Christian mengangguk pelan.

"Setelah ini, keputusan ada di kamu. Mau stay atau nggak."

Beberapa detik berlalu tanpa suara. Christian memandangnya lama, lalu matanya sedikit bergerak ke arah pintu theater. Judul single itu kembali terlintas di pikirannya. ***Andai 'Ku Bukan Idola.***

"Tuhan berkata ini belum waktunya?"

Kathrina mengangkat sebelah alis Christian melanjutkan, kali ini dengan senyum kecil yang nyaris tidak terlihat. "Kalau gitu, gue masih bisa nunggu sampai waktunya?"

Kathrina terdiam sebentar. Ia tidak ingin memberi janji yang tidak bisa ia pastikan, tetapi ia juga tidak ingin mengatur keputusan Christian seolah hidup laki-laki itu harus berhenti di tempat yang sama. "Kalau kamu sanggup."

Christian menatapnya. Ada kesedihan di sana, tetapi juga ketenangan yang tidak ia miliki beberapa bulan lalu. "Gue bakal tetap stay sekuat dan semampu gue."

Kathrina menunduk sejenak. Ia tahu jawaban itu bukan sebuah janji bahwa mereka akan bersama pada akhirnya.

Ia juga tahu Christian mungkin akan berubah pikiran suatu hari nanti. Dan ia tidak ingin membuat laki-laki itu merasa harus menunggu selamanya hanya karena satu percakapan. Namun, untuk saat ini, Christian sudah memilih langkahnya sendiri. "Jangan sampai kamu lupa menjalani hidup kamu sendiri, ya."

Christian mengangguk. "Gue tahu."

Kathrinaa tersenyum kecil, lalu berbalik untuk kembali ke dalam theatre Christian masih berdiri di tempatnya. Ia memperhatikan punggung Kathrina yang perlahan menjauh, sementara banyak hal yang selama ini ia tahan akhirnya terasa keluar sekaligus. Ia sudah mengatakan apa yang ingin ia katakan. Ia sudah mendengar jawaban yang tidak memberikan kepastian, tetapi juga tidak menutup pintu sepenuhnya.

Anehnya, justru setelah semuanya diucapkan, ia baru menyadari betapa beratnya menunggu sesuatu yang bahkan tidak bisa ia pastikan akan datang. Kathrina hampir mencapai pintu ketika suara Christian terdengar dari belakangnya. "Kathrin!"

Kathrina berhenti dan menoleh Christian menatapnya. Kali ini tidak ada senyum jahil, tidak ada lelucon untuk menutupi kegugupan, tidak ada kalimat sarkastis yang bisa dijadikan jalan keluar. Hanya dirinya sendiri.

**"I love you."**

Pelan, sederhana, seolah tiga kata itu adalah seluruh isi hatinya yang akhirnya berani ia letakkan di hadapan Kathrin tanpa meminta apa pun sebagai gantinya.

Kathrina tidak menjawab.

Ia hanya menatap Christian beberapa saat, kemudian memberikan senyum kecil sebelum kembali masuk ke dalam ruangan.

Christian tetap berdiri di sana.

Ia tidak tahu apakah Kathrina akan pernah membalas perasaannya. Ia tidak tahu apakah suatu hari nanti keadaan mereka akan berbeda. Ia bahkan tidak tahu apakah keputusan untuk tetap tinggal akan terasa sama ketika waktu telah berjalan lebih jauh.

Namun, setidaknya, kali ini ia tidak pergi dengan membawa kata-kata yang belum sempat diucapkan. Christian menunduk dan mengembuskan napas Panjang lalu, setetes air mata jatuh. Ia tersenyum kecil sambil menggelengkan kepala.

"Konyol. Lo nggak ditolak atau diterima, tapi menyadari semua ini tetap aja rasanya kayak ada yang nusuk."

Rahangnya mengeras. Kedua tangannya mengepal di sisi tubuh, bahunya sedikit bergetar. Christian bukan orang yang mudah mengungkapkan perasaan. Mungkin itulah salah satu alasan mengapa kalimat sesederhana tadi terasa begitu berat ketika akhirnya keluar dari mulutnya. Ia mengangkat kepala, menahan napas sesaat, lalu mengembuskannya perlahan dengan kasar. Ia berusaha memutus rasa sesak yang mengumpul di dadanya.

Beberapa langkah di belakangnya, Daniel hanya diam menatap. Ia tidak berniat mengganggu momen itu. Justin berkali-kali mengedipkan mata, berusaha mempertahankan ekspresi biasanya, sementara Ollan sudah mengusap sudut matanya dengan punggung tangan.

"Lo jangan nangis, bego. Nanti gue ikutan."

Ollan memajukan bibir bawahnya, menahan getaran suaranya. "Gue sedih, anjir. Kisah cinta pertama temen gue kayak gini. Satu-satunya yang waras di antara kita."

"Justru itu. Kalau dia aja begini, masa depan kita bertiga gimana?"

"JANGAN BIKIN GUE TAMBAH SEDIH, GOBLOK!"

Daniel menghela napas kecil, tetapi sudut matanya ikut memanas. Ia tahu Christian tidak membutuhkan nasihat saat ini.

Tidak semua perasaan harus segera diperbaiki, dan tidak semua kesedihan membutuhkan orang lain untuk menjelaskan bagaimana cara menghadapinya. Mereka hanya berdiri di sana, menemani sahabat mereka dalam diam.

Sementara di balik pintu theater yang telah tertutup, Kathrina bersandar sebentar dan memejamkan mata. Ia mendengar kata-kata Christian dan ia memahami maksudnya.

Dan ia tahu, meskipun tidak mengucapkannya keras-keras, perasaan itu bukan sesuatu yang hanya hidup di satu sisi. Kathrina menunduk, jemarinya menggenggam ujung pakaian. Kathrina (berbisik, pelan benar-benar hanya untuk dirinya sendiri):

**"I love you too."**

Suaranya begitu pelan hingga bahkan orang yang berdiri beberapa langkah darinya pun tidak akan mendengarnya. Ia tidak tahu apa yang akan terjadi setelah hari ini. Ia tidak tahu kapan waktunya akan tiba, atau apakah mereka kelak akan berjalan ke arah yang sama.

Namun, ia tahu satu hal: ia tidak ingin mengkhianati mimpi yang sedang ia perjuangkan, dan ia juga tidak ingin berbohong kepada hatinya sendiri. Untuk sekarang, mungkin memang belum waktunya dan untuk sekarang, itu harus cukup.


**✦ ─────────── ❖ ────────── ✦**
_________ **Andai 'Kau Bukan Idola** _________
______________ **T A M A T** _______________
___________**The End of This Story**__________
**✦ ─────────── ❖ ────────── ✦**

Terima kasih sudah mengikuti perjalanan Christian dan Kathrina dari pertemuan yang tidak direncanakan, candaan kecil, perasaan yang tumbuh diam-diam, sampai pengakuan yang tidak menghasilkan jawaban pasti. Tidak semua kisah cinta harus berakhir dengan dua orang langsung bersama. Terkadang, akhir yang paling jujur adalah ketika seseorang berani mengungkapkan perasaannya,

sementara orang yang mendengarnya tetap memiliki hak untuk memilih jalan hidupnya sendiri. Christian memilih untuk tetap tinggal, tetapi bukan karena Kathrin menjanjikan akhir yang bahagia. Kathrin memilih untuk menjaga mimpinya, tetapi bukan berarti perasaannya tidak nyata.

Apakah suatu hari nanti mereka akan bertemu pada waktu yang tepat? Cerita ini tidak memberikan jawaban itu, karena mungkin memang tidak semua hal harus diselesaikan di halaman terakhir.

***"Andai 'Kau Bukan Idola"*** bukan tentang meminta seseorang mengubah hidupnya demi cinta. Ini tentang menerima bahwa cinta juga membutuhkan waktu, batas, dan pilihan.
`
  },
],

epilogue: `
Tidak semua cerita harus berakhir dengan kepastian. Terkadang, mengetahui bahwa seseorang pernah menjadi bagian penting dalam hidup kita sudah cukup untuk membuat sebuah cerita berarti.

Setiap orang punya cara sendiri buat memahami sebuah cerita. Ada yang melihatnya dari awal, ada yang diam-diam memperhatikan dari belakang, dan ada juga yang baru menyadari arti semuanya setelah cerita itu selesai.

Terkadang, apa yang terlihat sederhana bagi seseorang bisa menyimpan makna yang jauh lebih dalam bagi orang lain.

Setiap pertemuan, percakapan, tawa, bahkan diam yang mungkin dianggap biasa, ternyata menyimpan cerita tersendiri. Kita mungkin tidak selalu tahu apa yang dipikirkan seseorang, apa yang sedang mereka perjuangkan, atau alasan di balik setiap keputusan yang mereka ambil.

Namun, satu hal yang pasti, setiap orang punya sudut pandangnya masing-masing. Dan meskipun mereka berada dalam cerita yang sama, belum tentu mereka merasakan atau memahami hal yang serupa. Karena pada akhirnya, sebuah cerita bukan hanya tentang mereka yang menjadi tokoh utama, tetapi juga tentang orang-orang yang hadir, menyaksikan, dan diam-diam menjadi bagian dari perjalanan itu.

**Gue Ollan.**
Gue masih nggak terima kisah cinta pertama Christian harus serumit ini anjir, orang lain kalau lagi jatuh cinta bisa jalan bareng sambil bergandengan tangan, makan bareng, foto bareng. Temen gue? Ngenes banget anjir.

**Gue Daniel.**
Gue tahu Christian lebih dari yang dia tunjukin ke orang lain. Dia selalu punya seribu alasan buat menyangkal perasaannya sendiri, tapi anehnya, dia nggak pernah benar-benar bisa bohong sama gue. Gue cuma berharap, apa pun akhirnya nanti, dia nggak kehilangan dirinya sendiri cuma karena seseorang yang dia sayang.

**Gue Justin.**
Jujur, hidup gue bakal sepi kalau nggak ada dua manusia bernama Ollan dan Christian. Yang satu hobinya bikin masalah, yang satu lagi sok paling tenang padahal isi kepalanya berantakan. Tapi gue masih ingat dan gue dendam tentang penghinaan Ollan terhadap mobil gue. Mobil gue nggak bau ya Lan!

**Gue Gito.**
Gue berpikir kalau menjauhkan Christian dari Kathrina adalah cara terbaik. Gue terlalu sibuk melihat kemungkinan buruk sampai lupa kalau Christian juga punya hak buat menentukan pilihannya sendiri. Mungkin gue nggak bisa memperbaiki semuanya. Tapi setidaknya, gue mulai mengerti bahwa melindungi seseorang bukan berarti mengendalikan hidupnya

**Gue Marsha.**
Gue mungkin nggak selalu tahu apa yang sebenarnya terjadi di antara mereka. Tapi gue tahu Kathrina bukan tipe orang yang gampang membuka isi hatinya begitu aja. Ada banyak hal yang harus dia pikirkan, banyak tanggung jawab yang harus dia jaga. Jadi, kalau dia memilih diam, gue bisa mengerti.

**Gue Indah.**
Ada banyak hal yang kelihatannya sederhana, padahal rumit kalau dijalani. Gue cuma berharap Kathrina tetap bisa tersenyum tanpa harus berpura-pura kuat. Dia berhak bahagia, sama seperti orang lain dan apa pun yang terjadi setelah ini, gue harap dia nggak lupa kalau dia punya teman-teman yang siap mendengarkan.

**Gue Zee.**
Gue nggak selalu ada di tengah cerita mereka, tapi bukan berarti gue nggak memperhatikan. Kadang, kita nggak harus tahu semua detail untuk bisa peduli. Kita bisa paham lewat sikap, tatapan, atau cara seseorang menyebut nama orang lain. Dan kalau memang belum waktunya, semoga waktu bisa membawa mereka ke tempat yang tepat.

**Gue Adel.**
Gue suka memperhatikan hal-hal kecil. Termasuk cara seseorang memperlakukan orang yang dia sayang tanpa meminta imbalan apa-apa. Tapi gue juga tahu, perasaan yang tulus tidak selalu berarti semua harus dipaksakan. Kalau mereka harus menunggu, semoga tidak membuat mereka lupa caranya bahagia.

**Gue Christy.**
Gue tahu Kathrina menyimpan banyak hal yang nggak bisa dia ceritakan kesembarang orang. Sebagai temannya, gue nggak punya hak buat menentukan apa yang harus dia rasakan. Gue cuma bisa mengingatkan bahwa perasaan bukan sesuatu yang perlu dia benci, tetapi pilihan dan batasan tetap harus dia pahami. Apa pun yang terjadi, gue akan tetap ada buat dia.

**Gue Kathrina.**
Ada kalanya gue berharap hidup bisa sesederhana menjadi seseorang yang menyukai orang lain tanpa harus memikirkan banyak hal. Tapi gue tahu, hidup gue nggak sesederhana itu. Ada mimpi yang sedang gue kejar, ada orang-orang yang mempercayai gue, dan ada batasan yang harus gue hormati.

Tentang Christian, gue nggak tahu apa yang akan terjadi nanti. Gue cuma tahu bahwa pertemuan dengannya meninggalkan sesuatu yang akan gue ingat, gue nggak bisa memberi kepastian tapi gue juga nggak menolak. Bukan karena gue berniat jahat, tapi gue nggak punya pilihan dan untuk sekarang mungkin itu sudah cukup.

**Gue Christian.**
Gue pernah berpikir bahwa selama gue bisa mengendalikan sikap, semuanya akan baik-baik saja. Ternyata gue salah, gue bisa memilih untuk diam, bisa memilih untuk tetap tinggal, bisa memilih untuk nggak meminta apa-apa.

Tapi gue nggak bisa memaksa hati gue berhenti menyayangi seseorang hanya karena keadaan belum memungkinkan. Gue nggak tahu apakah suatu hari nanti gue akan mendapatkan jawaban yang gue harapkan atau justru sebaliknya.

Untuk sekarang, gue cuma akan menjalani hidup gue, tanpa meminta Kathrina mengorbankan apa pun demi perasaan gue.
`,
extraPart: {
  title: "Extra Part — Setelah Cerita Berakhir",
  text: `
- The Right Time, Perhaps.*
/༺ ────── ❦ ────── ༻/

Tidak ada yang benar-benar tahu kapan sebuah perjalanan akan sampai pada akhirnya. Bagi Kathrin, perjalanan itu berakhir pada hari ketika ia berdiri di atas panggung, mengucapkan kata-kata terakhir sebagai bagian dari JKT48, lalu melepas status yang selama ini melekat pada dirinya.

Hari itu, ia resmi graduate.

Senyum yang ia berikan di atas panggung terlihat sama seperti biasanya. Hangat, ceria, dan penuh rasa terima kasih. Namun, di balik senyum tersebut, ada begitu banyak kenangan yang harus ia tinggalkan sebagai bagian dari perjalanan yang pernah ia perjuangkan.

Enam bulan setelah pengakuannya di theater, Christian masih bertahan. Ia masih sesekali datang, masih memberikan dukungan, dan masih berusaha menjalani hidupnya sendiri seperti yang pernah Kathrin minta. Namun, setelah itu, laki-laki tersebut perlahan menghilang.

Tidak ada perpisahan. Tidak ada penjelasan panjang. Tidak ada pesan terakhir yang menjelaskan ke mana ia pergi.

Christian hanya berhenti muncul.

Kathrin sempat bertanya-tanya, tetapi ia tidak pernah benar-benar mencari tahu. Mungkin laki-laki itu sudah menemukan kesibukan lain. Mungkin ia akhirnya memilih untuk tidak menunggu lagi. Atau mungkin memang sudah waktunya mereka menjalani kehidupan masing-masing.

Setahun setelah Kathrin resmi menjadi orang biasa, ketika status idolanya telah menjadi bagian dari masa lalu, sebuah notifikasi Instagram tiba-tiba muncul di layar ponselnya.

Nama yang sudah lama tidak ia lihat.

Christian: *"Hi, Kath."*

Hanya dua kata. Namun, cukup untuk membuat seseorang yang sedang duduk santai di sofa mendadak menegakkan punggungnya.

Kathrin menatap layar beberapa saat sebelum membukanya.

Christian: *"Long time no see. How are you?"*

Kathrin tersenyum kecil.
Kathrin: *"Wow. Look who's back."*

Christian: "Masih galak ternyata."

Kathrin: "Masih hidup ternyata."

Christian: *"Unfortunately."*

Kathrin tertawa kecil. Percakapan yang awalnya terasa canggung perlahan kembali seperti dahulu. Mereka membicarakan banyak hal, mulai dari kesibukan, pekerjaan, sampai hal-hal sederhana yang tidak pernah benar-benar penting.

Sampai akhirnya Christian mengirimkan sebuah pesan lagi.

Christian: "By the way, minggu depan gue wisuda."

Kathrin: "Terus?"

Christian: "Ya, ngasih tahu aja."

Kathrin: "Selamat kalau begitu."

Christian: "Makasih. Kalau ada waktu, dateng, ya."

Kathrin membaca pesan itu dua kali.

Kathrin: "Emang boleh?"

Christian: "Kenapa nggak boleh?"

Kathrin: "Takutnya mengganggu."

Christian: "Kath, gue yang ngajak."

Kathrin: "Okay. I'll see."

Christian: "I'll be waiting."

Kathrin mengunci layar ponselnya.

Ia tidak tahu apakah laki-laki itu masih menyimpan perasaan yang sama. Ia juga tidak tahu apakah dirinya sudah siap menghadapi sesuatu yang pernah ia tinggalkan dalam keadaan menggantung.

Namun, kali ini, tidak ada panggung yang harus ia datangi sebagai seorang idol. Tidak ada jadwal pertunjukan yang menunggunya. Tidak ada tanggung jawab yang membuatnya harus menimbang setiap langkah seperti dahulu.

Untuk pertama kalinya, ia bisa datang sebagai Kathrin.

Seseorang yang hanya ingin melihat seorang laki-laki menyelesaikan salah satu perjalanan penting dalam hidupnya.

Dan tentu saja, ia tidak akan datang sendirian.

Sebab membawa dua orang sahabat yang sama-sama tidak bisa menjaga rahasia adalah keputusan yang, entah bagaimana, justru terasa paling aman.

/──────────── ✧ ────────────/

Hari wisuda akhirnya tiba.

Sebuah gedung besar dipenuhi para wisudawan beserta keluarga dan orang-orang terdekat mereka. Beberapa orang sibuk mengambil foto, sebagian lainnya sibuk mencari tempat duduk, sementara para wisudawan terlihat mengenakan toga dengan wajah yang beragam. Ada yang bahagia, lega, bahkan ada yang masih terlihat seperti belum percaya akhirnya berhasil melewati perjalanan panjang perkuliahan.

Di antara keramaian itu, Christian, Justin, Daniel, dan Ollan akhirnya resmi menyandang gelar sarjana.

Empat orang yang selama masa kuliah lebih sering mengeluhkan tugas, revisi, dan dosen pembimbing daripada membicarakan masa depan, kini berdiri dengan pakaian toga yang sama-sama membuat mereka terlihat lebih dewasa.

Setidaknya dari penampilan. Karena kepribadian mereka masih perlu dipertanyakan.

Sementara itu, Kathrin sedang berdiri di depan sebuah toko bunga tidak jauh dari gedung wisuda.

Ia sebenarnya sudah berniat membeli sesuatu untuk Christian. Bukan hadiah yang terlalu besar, hanya sebuah buket kecil sebagai bentuk ucapan selamat atas keberhasilan laki-laki itu menyelesaikan kuliahnya.

Masalahnya, memilih bunga ternyata jauh lebih sulit daripada yang ia bayangkan.

Ada begitu banyak pilihan di hadapannya.

Bunga berwarna putih, merah muda, kuning, hingga kombinasi beberapa warna yang disusun dengan kertas pembungkus cantik.

Kathrin memperhatikan satu per satu. Sesekali ia mengambil sebuah buket, lalu meletakkannya kembali.

Di sebelahnya, Marsha yang sedang memperhatikan tingkah Kathrin mulai kehilangan kesabaran. "Tin, dari tadi lo muter-muter di sini."

"Sebentar."

"Lo mau beli bunga atau mau buka toko?"

"Ini penting."

Christy menghela napas. "Ya udah, pilih yang itu aja."

Ia menunjuk sebuah buket sederhana yang tersusun dari beberapa tangkai bunga dengan pembungkus berwarna krem.

Marsha ikut melihat, lalu mengangkat buket tersebut. "Ini, mau nggak?"

Kathrin menggeleng. "Aku mau yang fresh flower."

Christy refleks menoleh. "Astaga, Kathrina. Itu harus di-PO dulu sayang!"

"Kenapa?"

"Ya karena nggak semua bunga bisa langsung disiapin dalam bentuk yang lo mau!"

"Tapi aku penginnya yang itu."

Marsha tertawa kecil melihat perdebatan keduanya. "Emang lo mau bunga yang kayak gimana?"

Kathrin kembali memperhatikan beberapa bunga segar yang terpajang di bagian belakang toko. "Yang warnanya soft. Jangan terlalu ramai. Terus ada bunga putih sama sedikit pink."

"Terus?"

"Pembungkusnya jangan terlalu besar. Aku mau yang simpel."

"Udah, udah. Tanya aja ke penjaganya bisa atau nggak."

Setelah menjelaskan keinginannya kepada penjaga toko, mereka akhirnya mendapatkan kabar baik. Buket tersebut memang tidak tersedia secara langsung, tetapi bisa dirangkai menggunakan bunga yang masih tersedia.

Kathrin mengangguk antusias. "Kalau begitu, boleh dibuat sekarang?"

"Bisa, Kak. Ditunggu sebentar, ya."

Christy mengangkat kedua tangannya. *"Finally."*

"Lebay."

"Gue udah berdiri hampir setengah jam."

Kathrin tersenyum sambil memperhatikan proses perangkaian bunga.

Tak lama kemudian, buket sederhana dengan kombinasi bunga segar berwarna putih dan merah muda selesai dibuat. Tidak terlalu besar, tidak terlalu mencolok, tetapi terlihat begitu manis.

Kathrin menerimanya dengan senyum puas. "Bagus banget."

"Bagus. Sekarang tinggal kasih orangnya."

"Semoga orangnya nggak bikin lo nunggu selama setahun lagi."

Kathrin langsung menoleh. "Christy!"

Christy tertawa. "Apa? Gue cuma mengingatkan sejarah."

Kathrin menggelengkan kepala, lalu kembali memperhatikan buket di tangannya.

Setelah memastikan tidak ada yang kurang, ia mengambil ponsel dari tasnya dan membuka kontak Christian.

Kathrin kemudian menekan tombol panggilan. Beberapa detik berlalu sebelum suara laki-laki itu terdengar.

"Halo?"

"Chris, kamu di mana?"

"Di depan gedung. Kenapa?"

"Kita udah sampai."

"Oh, lo di mana?"

"Masih di luar. Aku sama Marsha dan Christy."

"Ya udah, tunggu. Gue ke sana."

"Nggak usah buru-buru. Take your time."

*"Okay, see you."*

Christian mengakhiri panggilan.

Di tempat lain, Christian yang berdiri bersama Justin, Daniel, dan Ollan baru saja memasukkan ponselnya ke saku ketika Ollan menoleh. "Siapa?"

"Kathrin."

"Oh."

Satu kata itu disambut tatapan penuh arti dari Justin dan Daniel.

Christian mengabaikan mereka. "Gue mau nyamperin dia."

Ollan tidak langsung menjawab. Ia justru menoleh kepada Justin dan Daniel.

Keduanya saling pandang sebentar, kemudian memberikan anggukan kecil. Ollan membalas dengan anggukan yang sama.

Sebuah komunikasi tanpa suara yang sepertinya sudah mereka persiapkan jauh sebelum hari wisuda.

Sementara itu, di sisi lain, Kathrin baru saja memasukkan ponselnya ke dalam tas ketika Christy melirik Marsha.

Marsha membalas tatapannya.

Keduanya kemudian saling memberikan anggukan kecil. Kathrin yang tidak menyadari apa pun hanya sibuk memperhatikan suasana sekitar.

Christy tiba-tiba memegang perutnya. "Marsha."

"Kenapa?"

"Gue kebelet."

"Terus?"

"Temenin gue ke toilet."

"Kenapa harus gue?"

"Karena lo temen gue."

"Terus Kathrin?"

"Dia kan bisa nunggu."

Kathrin menoleh. "Kalian mau ke mana?"

Christy langsung memasang ekspresi seolah sedang menahan sesuatu yang sangat mendesak. "Toilet, Tin. Gue udah nggak kuat."

Kathrin mengangguk polos. "Oh, ya udah. Sana."

Marsha menahan senyum. "Jangan ke mana-mana dulu, ya."

"Iya, Bu."

Setelah memastikan Kathrin tidak menaruh curiga, keduanya berjalan menjauh. Namun, bukannya menuju toilet, Christy justru menarik Marsha ke arah lain.

"Lo beneran nggak kebelet?"

"Menurut lo?"

"Dasar."

"Udah, jalan. Nanti keburu ketahuan."

Sementara itu, di tempat lain, Justin, Daniel, dan Ollan sudah mulai bergerak meninggalkan area depan gedung.

Mereka berlima rupanya memiliki satu rencana yang sama.

Mengintip.

Dan entah siapa yang pertama kali mengusulkan ide tersebut, kelimanya tampak terlalu bersemangat untuk sebuah kegiatan yang sebenarnya tidak ada hubungannya dengan kelulusan mereka.

/──────────── ✧ ────────────/

Christian berdiri di dekat sisi gedung ketika akhirnya melihat tiga perempuan berjalan mendekat.

Matanya langsung menemukan sosok yang selama setahun terakhir hanya bisa ia lihat melalui layar ponsel.

Kathrin.

Rambutnya tertata rapi, pakaiannya sederhana, dan di tangannya terdapat sebuah buket bunga segar.

Christian tersenyum. "Kath."

Kathrin mengangkat wajah. "Hi."

"Hi."

Keduanya saling menatap beberapa saat.

Sebenarnya, mereka sudah berbicara melalui pesan. Bahkan beberapa kali melakukan panggilan singkat. Namun, bertemu secara langsung setelah sekian lama tetap memberikan sensasi yang berbeda.

Christian melirik buket di tangan Kathrin. "Itu buat siapa?"

"Menurut kamu?"

"Jangan-jangan buat Justin."

"Kalau buat Justin, aku mending nggak usah beli."

Christian tertawa kecil. "Kasihan banget temen gue."

Kathrin mengulurkan buket tersebut. "*Congratulations*, Christian."

Christian menerima bunga itu dengan kedua tangan. Senyumnya melebar. *"Thank you, Kath."*

Ia memperhatikan bunga tersebut beberapa saat. "Lo yang pilih sendiri?"

"Iya."

"Pantes bagus."

"Kalau nggak bagus, mau ditolak?"

"Nggak mungkin, apa pun pemberian dari lo gue terima."

Kathrin tersenyum kecil.

Christian kembali menatap Kathrin. "Lo sehat?"

"Sehat. Kamu?"

"Sehat. Kuliah udah selesai, jadi sekarang nggak perlu pura-pura sibuk sama tugas."

"Memangnya dulu sibuk beneran?"

"Jahat."

Kathrin tertawa.

Ada jeda singkat sebelum Christian akhirnya menarik napas. "Kath."

"Hm?"

*"Can I?"*

Kathrin mengerutkan kening. *"Can you what?"*

Christian tidak langsung menjawab. Ia justru melangkah mendekat, kemudian menggenggam kedua tangan Kathrin dengan lembut.

Gerakannya begitu hati-hati, seolah ia masih ingin memastikan bahwa perempuan di hadapannya merasa nyaman.

Christian menatap tepat ke matanya.

Tidak ada lagi jarak seperti percakapan mereka di theater dahulu. Tidak ada panggung yang memisahkan keduanya. Tidak ada status idol dan penggemar yang harus menjadi batas di antara percakapan mereka.

Kali ini, mereka berdiri sebagai dua orang yang telah melewati perjalanan masing-masing.

"Gue boleh mulai lagi?"

Kathrin menatapnya.

"Bukan sebagai seseorang yang cuma datang, terus menghilang. Gue mau ada di kehidupan lo. Kalau lo masih mau."

Kathrin terdiam.

Laki-laki itu masih memiliki tatapan yang sama. Namun, ada sesuatu yang berbeda dari caranya berbicara. Lebih tenang, lebih dewasa, dan tidak lagi menyembunyikan maksud di balik candaan.

Kathrin perlahan mengangguk.

Satu anggukan kecil.

Namun, bagi Christian, itu sudah lebih dari cukup. Senyumnya muncul sebelum ia menarik Kathrin ke dalam dekapannya.

Buket bunga yang sebelumnya berada di tangan Kathrin kini berpindah ke tangan Christian, sementara kedua lengan laki-laki itu melingkar di tubuhnya.

Kathrin membalas pelukan tersebut.

Laki-laki itu memeluknya erat sambil sedikit menggoyang-goyangkan tubuhnya. Bahkan, Kathrin sampai harus sedikit berjinjit mengikuti gerakan Christian.

Kathrin sempat terkejut, sebelum akhirnya tertawa kecil. Entah kenapa, tingkah itu terasa begitu familiar.

Seketika, ingatannya kembali pada masa ketika dirinya masih menjadi seorang idol.

Pada sebuah percakapan dengan Christy, ketika mereka pernah membicarakan sosok Christian yang muncul dalam mimpinya. Saat itu, Christy sempat menanyakan sesuatu yang membuat Kathrin kebingungan.

Christian yang kamu sukai itu Christian dalam mimpi atau Christian yang asli?

Dulu, Kathrin tidak benar-benar tahu harus menjawab apa.

Sebab Christian dalam mimpinya terasa begitu berbeda. Ia lebih ekspresif, manja, dan tidak ragu menunjukkan sisi lembutnya. Sementara Christian yang ia kenal di dunia nyata cenderung dingin, pendiam, dan sulit ditebak.

Namun sekarang...

Laki-laki yang sedang memeluknya ini justru melakukan hal yang sama seperti Christian dalam mimpinya.

Cara memeluknya, gerakannya yang sedikit menggoyangkan tubuh, bahkan ekspresi bahagianya ketika akhirnya bisa berada sedekat ini dengannya.

Kathrin tersenyum di dalam pelukan itu.

Ternyata, tidak ada Christian yang harus ia pilih.

Christian dalam mimpinya dan Christian yang sekarang berada di hadapannya bukanlah dua orang berbeda.

Mereka adalah orang yang sama.

Hanya saja, selama ini Christian menyimpan sisi dirinya yang seperti ini. Sisi yang tidak banyak orang tahu, sisi yang hanya ia tunjukkan kepada orang-orang yang benar-benar ia sayangi.

Dan sekarang, Kathrin tidak lagi perlu membayangkan bagaimana rasanya dicintai oleh Christian yang seperti itu.

Karena laki-laki itu sedang memeluknya.

Benar-benar ada di hadapannya.

Bukan di dalam mimpi.

Tidak ada kata-kata yang diperlukan untuk menjelaskan betapa panjang waktu yang telah mereka lewati.

Christian kemudian sedikit melonggarkan pelukannya. Ia menunduk, menatap wajah Kathrin yang kini berada tepat di hadapannya. "Babe?"

Kathrin langsung memukul pelan bahunya. "Apaan sih!"

Christian tertawa kecil. "HAHAHA."

"Baru juga ketemu udah aneh."

"Kenapa? Nggak boleh?"

Kathrin memalingkan wajah, berusaha menyembunyikan senyumnya.

Christian kembali mendekapnya. *"I missed you."*

Kathrin membalas pelukannya. *"I missed you too."*

Dan tanpa mereka sadari, sebuah suara kecil terdengar dari kejauhan.

*Ckrekk!*

Sebuah kamera ponsel berhasil mengabadikan momen tersebut.

Tidak ada yang tahu siapa orang di balik kamera itu. Bisa jadi seseorang yang memang kebetulan berada di sana. Bisa juga seseorang yang sudah cukup lama memperhatikan keduanya.

Namun, satu hal yang pasti.

Dunia maya tidak pernah benar-benar berhenti mengurusi kehidupan orang lain.

/──────────── ✧ ────────────/

Beberapa jam kemudian, sebuah unggahan kembali muncul di salah satu akun yang cukup dikenal dalam perfandoman.

Sebuah foto memperlihatkan Christian yang sedang memeluk Kathrin di area luar gedung wisuda.

Wajah keduanya memang tidak sepenuhnya terlihat jelas, tetapi cukup untuk membuat orang-orang yang mengenal mereka mulai menghubungkan berbagai hal.

Dengan caption sederhana:

-"Kan, apa gue bilang. Rapi bener mainnya."

Unggahan itu mulai mendapatkan banyak komentar.

Ada yang terkejut, ada yang tertawa, ada pula yang kembali menghubungkan kejadian-kejadian lama yang sebenarnya tidak pernah mereka pahami sepenuhnya.

Namun, salah satu balasan justru datang dari orang yang sama sekali tidak terduga.

Ollan.

Ollan: "Bacot, si paling tau hidup orang kagak tau apa temen gue hampir dituduh belok karena nggak pernah ngedeketin cewek. Lagian nggak usah kampungan di dunia ini ada yang namanya PDKT ya bjir."

Justin yang kebetulan sedang duduk di sebelah Ollan langsung menoleh. Ia membaca tulisan tersebut dari atas sampai bawah. Kemudian kembali menatap Ollan. "Anjir."

"Apaan?"

"Tulisannya sangat tidak mencerminkan sarjana Ilkom."

Daniel yang sedang meminum air mineral langsung tertawa. "Baru wisuda udah bikin malu almamater."

"Emang kenapa? Salah gue?"

"Nggak salah. Cuma cara penyampaiannya kayak orang habis berantem sama admin base."

"Ya emang gue lagi berantem sama orang."

Christian yang sejak tadi hanya memperhatikan ponselnya akhirnya ikut menoleh. "Lo bertiga nggak capek?"

"Nggak."

"Justru gue lagi menikmati."

"Selamat, Chris. Akhirnya ada bukti kalau lo normal."

Christian mengernyit. "Maksud lo?"

"Ya, selama ini lo nggak pernah kelihatan deket sama cewek. Kita sampai bingung."

"Jujur, gue sempat mikir lo bakal menikah sama skripsi."

"Atau sama dosen pembimbing."

Christian menghela napas. "Gue nyesel punya temen kayak kalian."

"Telat. Kita udah terikat secara hukum persahabatan."

/──────────── ✧ ────────────/

Hari itu, mereka berlima akhirnya berkumpul kembali di sebuah restoran untuk merayakan kelulusan.

Meja yang mereka tempati cukup besar. Christian duduk bersama Kathrin, sementara Marsha dan Christy berada tidak jauh dari keduanya. Justin, Daniel, dan Ollan sudah lebih dahulu memesan makanan.

Suasana awalnya cukup tenang.

Setidaknya sampai Ollan mulai membuka pembicaraan. "Anjir, akhirnya selesai juga."

"Apanya?"

"Kuliah, goblok."

"Ya gue tahu. Gue cuma mau memastikan lo nggak lagi ngomongin hidup lo yang berantakan."

"Kurang ajar."

Daniel tertawa. "Gue masih nggak percaya kita akhirnya bisa wisuda berempat."

"Kenapa? Lo kira bakal di-DO?"

"Lebih tepatnya, gue kira dosen pembimbing gue bakal menghilang selamanya."

Justin langsung menunjuk Daniel. "Nah! Ini nih. Gue mau cerita."

"Kenapa?"

Justin meletakkan sendoknya. "Jadi, waktu gue mau bimbingan, gue udah datang sesuai jadwal. Gue tunggu satu jam."

"Terus?"

"Dosen gue nggak muncul."

"Terus kamu gimana?"

"Gue chat. Dibales besok."

"Besoknya?"

"Katanya beliau sedang ada urusan."

"Belum lagi laporan gue."

"Yang mana?"

"Yang udah gue kerjain hampir sebulan, terus dicoret semua."

"HAHAHAHA."

"Lo ketawa? Lo juga sama!"

"Emang kenapa?"

"Lo pernah nggak bikin revisi sampai dua puluh halaman, terus dosen lo cuma bilang, 'Coba perbaiki lagi'?"

Daniel terdiam. "...Pernah."

Christy menutup mulut menahan tawa.

"Terus kalian nggak pernah menyerah?"

"Menyerah itu ada di pikiran gue setiap hari."

"Tapi tagihan UKT nggak pernah menyerah."

Christian tertawa. "Valid."

Kathrin yang sejak tadi mendengarkan akhirnya ikut menimpali. "Berarti kalian selama kuliah isinya cuma mengeluh?"

"Nggak juga."

"Ada mengeluh, revisi, makan, tidur, terus mengeluh lagi."

"Dan mencari keberadaan dosen pembimbing."

"Hebat banget."

"Selamat ya, akhirnya kalian berhasil melewati semuanya."

Daniel tersenyum. "Makasih."

Justin mengangkat gelasnya. "Untuk empat sarjana yang akhirnya berhasil menyelesaikan penderitaan."

"Dan untuk orang-orang yang masih mau berteman sama kita."

"Terutama kalian bertiga yang nggak pernah bisa diam."

Mereka semua tertawa.

Malam itu berjalan begitu hangat. Tidak ada pembicaraan berat, tidak ada kecanggungan, dan tidak ada yang perlu berpura-pura menjadi orang lain.

Mereka hanya menikmati waktu bersama.

Sesekali Christy menggoda Kathrin, Marsha ikut menimpali, sementara Justin dan Ollan tidak pernah kehabisan bahan untuk mempermalukan Christian.

Hingga waktu semakin larut dan mereka akhirnya memutuskan untuk pulang.

/──────────── ✧ ────────────/

Setelah keluar dari restoran, mereka berdiri di area parkir.

Marsha dan Christy mulai memeriksa barang bawaan masing-masing.

Christian melirik keduanya. "Marsha, Christy, kalian pulang duluan aja."

"Kenapa?"

"Gue yang anter Kathrin."

Marsha menoleh kepada Kathrin, kemudian tersenyum kecil. "Oh, ya udah."

Christy mengangguk dengan ekspresi yang terlalu santai untuk seseorang yang baru saja mendengar kalimat tersebut. "Baiklah. Kami tidak akan mengganggu."

Kathrin langsung menatapnya. "Christy."

"Apa?"

"Jangan mulai."

Christy tertawa.

Marsha menarik lengan Christy. "Udah, ayo."

Sebelum pergi, Marsha sempat mendekati Kathrin dan berbisik. *"Have fun."*

Kathrin hanya menggeleng sambil tersenyum.

Setelah keduanya pergi, Justin, Daniel, dan Ollan masih berdiri di dekat kendaraan mereka. "Terus kita?"

"Pulang."

"Lo nggak mau ikut?"

"Enggak."

"Ya udah. Hati-hati."

Christian mengangguk.

Namun, sebelum mereka benar-benar berpisah, Ollan sempat mendekat dan menepuk bahu Christian.

"Jangan lupa, besok kita masih punya urusan."

"Urusan apa?"

"Urusan hidup."

"Dan jangan lupa traktiran."

Christian memejamkan mata sebentar. "Pergi."

Ketiganya tertawa sebelum akhirnya meninggalkan tempat tersebut.

Christian kemudian menoleh kepada Kathrin. "Masih ada satu tempat yang mau gue ajak."

"Ke mana?"

"Rooftop."

Kathrin mengangguk. "Okay."

/──────────── ✧ ────────────/

Rooftop gedung tersebut cukup sepi ketika mereka tiba.

Langit senja mulai berubah warna. Semburat jingga perlahan menyebar di antara awan, sementara angin berembus lembut melewati area terbuka.

Kathrin berjalan mendekati pagar pembatas dan memandang pemandangan di hadapannya.

Christian berdiri di sampingnya.

Beberapa saat mereka hanya diam. "Bagus banget."

"Makanya gue ajak ke sini."

"Sering ke sini?"

"Kadang. Kalau lagi banyak pikiran."

Kathrin menoleh. "Masih suka banyak pikiran?"

Christian tersenyum. "Namanya juga manusia."

Kathrin tertawa kecil. Christian kemudian menyandarkan kedua tangannya pada pagar pembatas.

"Kath."

"Hm?"

"Lo pernah nggak mikir, kalau waktu itu kita ketemu di waktu yang berbeda, semuanya mungkin bakal lebih gampang?"

Kathrin memandang langit kembali. "Pernah."

"Kalau sekarang?"

Kathrin menoleh kepadanya. "Sekarang gue nggak mau terlalu sibuk memikirkan kemungkinan yang nggak terjadi."

Christian tersenyum.

"Gue lebih suka menjalani apa yang ada sekarang."

Christian mengangguk pelan. *"Good answer."*

"Memangnya lo mau jawaban apa?"

"Nggak tahu. Mungkin jawaban yang bikin gue bisa tidur nyenyak."

Kathrin tertawa. "Dasar."

Christian ikut tertawa kecil.

Angin kembali berembus. Beberapa helai rambut Kathrin bergerak mengikuti arahnya. Christian memperhatikan perempuan itu sebentar sebelum akhirnya kembali menatap wajahnya. "Kath."

"Iya?"

*"Thank you for coming today."*

Kathrin tersenyum. "*Of course*. Kamu udah mengundangku."

*"Still. I'm happy you're here."*

Kathrin tidak langsung menjawab. Ia justru menatap Christian sedikit lebih lama. Laki-laki itu membalas tatapannya.

Perlahan, jarak di antara mereka terasa semakin dekat. Tidak ada yang terburu-buru. Tidak ada yang mencoba menghindar.

Christian sedikit menundukkan kepalanya. Kathrin pun melakukan hal yang sama, dia memejamkan matanya.

Keduanya semakin mendekat.

Namun, tepat ketika jarak wajah mereka tinggal beberapa sentimeter-

*BRAKH!*

Pintu rooftop mendadak terbuka keras.

Christian dan Kathrin langsung menoleh.

Dan di sana-

Ollan, Justin, dan Daniel tersungkur hampir bersamaan di lantai.

Sementara Marsha dan Christy berdiri tepat di belakang mereka dengan ekspresi yang tidak kalah mencurigakan.

Hening.

Benar-benar hening.

Christian memandang mereka satu per satu. Kathrin bahkan belum sempat memproses apa yang sedang terjadi.

Ollan yang berada paling bawah perlahan mengangkat kepala. "...Halo."

Justin langsung memejamkan mata. "Gue bilang juga apa. Jangan dorong!"

"LAH, LO YANG DORONG GUE!"

Christy menutup wajah dengan kedua tangan. "Ya Tuhan."

Marsha justru sudah tertawa sampai membungkuk.

Christian masih berdiri di tempatnya. "...Kalian ngapain?"

Ollan mencoba berdiri sambil merapikan pakaiannya. "Olahraga."

"Di rooftop?"

"Iya. Kebetulan."

"Kami sedang melakukan observasi."

Kathrin akhirnya menutup mulutnya, berusaha menahan tawa. "Kalian dari tadi di situ?"

Tidak ada yang menjawab.

Marsha mengangkat tangan. "Gue nggak mau disalahin. Mereka yang ngajak."

Christy langsung menoleh. "LAH, LO JUGA IKUT!"

"Ya kan gue cuma penasaran!"

Christian mengusap wajahnya. "Gue nggak percaya."

Ollan menunjuk Justin. "Ini semua ide dia."

"ANJIR, KENAPA GUE?"

"Karena lo yang paling depan."

"Lo di belakang gue!"

Kathrin akhirnya tertawa lepas.

Christian menoleh kepadanya. "Lo ketawa?"

Kathrin mengangguk sambil masih tertawa.

"Temen-temen lo juga ternyata."

"Temen-temen kita."

Christian terdiam sebentar.

Kemudian ia menggelengkan kepala. "Sayangnya."

"EH, KAMI DENGAR!"

"Udah, ayo turun. Daripada kita diusir."

"Setuju."

"Ayo, ayo. Sebelum ada yang benar-benar membunuh kita."

Mereka berlima akhirnya mulai meninggalkan rooftop.

Namun, tepat sebelum melewati pintu, Ollan sempat menoleh.

"Chris."

"Apa?"

*"Good luck."*

Christian mengangkat tangan, memberikan isyarat agar laki-laki itu segera pergi.

Pintu rooftop kembali tertutup.

Hening.

Kathrin menunduk, masih menahan senyum.

Christian menghela napas panjang. "Maaf."

Kathrin menoleh. "Kenapa minta maaf?"

"Karena temen-temen gue."

Kathrin tertawa kecil. "Nggak apa-apa. Lucu, kok."

"Lucu dari mana?"

"Ekspresi kamu tadi."

Christian menggeleng. "Harusnya tadi gue kunci pintunya."

Kathrin kembali tertawa.

Beberapa detik kemudian, mereka akhirnya memutuskan untuk ikut turun.

Christian berjalan lebih dahulu, sementara Kathrin mengikuti di belakangnya.

Namun, tepat ketika Kathrin hendak melewati pintu rooftop, Christian tiba-tiba berhenti dan berbalik.

Sebelum Kathrin sempat bertanya, laki-laki itu mendekat dan mencuri sebuah ciuman singkat di sudut bibirnya.

Kathrin membeku.

Christian tersenyum lebar. *"Good night, babe."*

Setelah mengucapkan itu, ia langsung berlari menuruni tangga.

Kathrin masih berdiri mematung selama beberapa detik, tangannya reflek menyentuh sudut bibirnya.

Kemudian ekspresinya perlahan berubah. "CHRISTIAN!"

Ia segera mengejar laki-laki itu.

Beberapa langkah kemudian, Kathrin berhasil berada di sebelahnya. Tangannya langsung mendarat pada lengan Christian.

*Puk!*

"Nyebelin!"

Christian tertawa sambil terus berjalan. "HAHAHAHA!"

"Jangan ketawa!"

"Ya gimana? Lucu."

Kathrin memukul lengannya sekali lagi, kali ini lebih pelan. Christian kemudian memperlambat langkahnya agar mereka bisa berjalan berdampingan.

Tangannya perlahan mencari tangan Kathrin. Dan kali ini, Kathrin tidak menolak ketika jemari mereka saling bertautan.

Mereka berjalan meninggalkan gedung dengan langit malam yang mulai menggantikan warna senja.

Tidak ada janji besar.

Tidak ada tuntutan untuk memastikan masa depan.

Hanya dua orang yang akhirnya bertemu kembali setelah waktu membawa mereka ke jalan masing-masing.

Mungkin memang benar, beberapa hal tidak bisa dipaksakan untuk terjadi lebih cepat.

Sebab ada mimpi yang harus diselesaikan, ada perjalanan yang harus ditempuh, dan ada orang-orang yang perlu belajar menjalani hidupnya sendiri sebelum akhirnya kembali bertemu.

Christian pernah memilih untuk menunggu.

Kathrin pernah memilih untuk menjaga mimpinya.

Dan sekarang, ketika keduanya sudah berada di tempat yang berbeda dari hari ketika pengakuan itu pertama kali disampaikan, mereka akhirnya memiliki kesempatan untuk memilih satu sama lain.

Bukan karena keadaan memaksa.

Bukan karena seseorang harus mengorbankan sesuatu.

Melainkan karena kali ini, mereka memang sama-sama menginginkannya.

Mungkin, akhirnya memang bukan tentang siapa yang paling lama menunggu.

Melainkan tentang dua orang yang akhirnya tiba pada waktu yang sama.

/༺ ────── ❦ ────── ༻/

Some stories don't end when the last chapter is written. Sometimes, they simply wait for the right time to begin again.
  `
},
synopsis:`
Tidak semua perasaan bisa disampaikan dengan mudah. Ada yang memilih untuk menyimpannya sendiri, ada juga yang berusaha menyangkalnya, dan ada pula yang harus belajar menerima bahwa menyayangi seseorang tidak selalu berarti harus memilikinya.

Christian tidak pernah menyangka bahwa pertemuannya dengan Kathrina akan membawa begitu banyak perubahan dalam hidupnya. Di tengah persahabatan, canda, dan hari-hari yang awalnya terasa biasa saja, perlahan tumbuh perasaan yang tidak sesederhana kelihatannya.

Namun, Kathrina memiliki dunianya sendiri. Ada impian yang harus diperjuangkan, tanggung jawab yang harus dijaga, serta batasan yang tidak bisa begitu saja diabaikan.

Sementara Christian berusaha memahami perasaannya, orang-orang di sekitar mereka pun memiliki pandangan dan cerita masing-masing.

Sebab terkadang, perjalanan paling sulit bukanlah tentang bagaimana mendapatkan seseorang, melainkan bagaimana tetap menghargai perasaannya tanpa kehilangan diri sendiri.
`
  },
  {
    id: "eurika",
    title: "Eurika: Milik Kita?",
    subtitle: "Sebuah kisah tentang rahasia, kehilangan, dan rumah.",
    type: "Novel",
    genre: "Romance · Angst · School Life",
    status: "On Going",
    cover: "assets/cover/eurikamilikkita.jpg",
     description: `
Di balik koridor sekolah yang terlihat sempurna, ada rahasia yang tumbuh diam-diam. Tentang dua hati yang saling menemukan, tetapi belum tentu ditakdirkan untuk saling memiliki.
`,
    disclaimer: `
Cerita ini merupakan karya fiksi yang terinspirasi dari nama anggota JKT48. Seluruh karakterisasi, dialog, kejadian, dan hubungan antartokoh dalam cerita adalah rekaan semata, bukan gambaran kehidupan pribadi, kepribadian asli, atau hubungan nyata para anggota yang bersangkutan.
Cerita ini dibuat untuk hiburan.
Selamat membaca!
`,
    prologue: `
Katanya, cinta bisa ditemukan dari hal-hal sederhana. Dari tawa yang terasa akrab, pesan singkat, atau seseorang yang tanpa sadar menjadi hal pertama yang dicari saat memasuki ruang kelas. Aku tidak pernah percaya pada hal seperti itu.

Sampai akhirnya, aku menyadari bahwa dari sekian banyak orang yang kutemui setiap hari, hanya ada satu orang yang bisa membuatku mengubah rencana tanpa berpikir dua kali. Namanya **Kathrina.** Gadis paling bawel yang pernah kutemui. Pemarah, keras kepala, dan selalu merasa dirinya benar.

Dia bisa mengomeliku karena lupa sarapan, lalu beberapa menit kemudian mengajakku membeli es krim seolah tidak terjadi apa-apa.

Menyebalkan, memang. Tapi entah bagaimana, kehadirannya selalu menjadi bagian paling menyenangkan dari hariku. Aku hafal kebiasaannya, tahu kapan dia sedang berpura-pura baik-baik saja, bahkan bisa mengenali langkah kakinya di antara keramaian siswa. Sayangnya, ada satu hal yang tidak pernah kuketahui.

Bagaimana caranya membuat Kathrina melihatku lebih dari sekadar sahabat? Aku pernah ingin mengatakannya. Berkali-kali.

Saat kami pulang bersama, ketika dia tertidur di bahuku, atau setiap kali tawanya membuatku berharap waktu berhenti sejenak.

Namun, semua itu selalu urung ketika dia mulai bercerita tentang laki-laki yang disukainya. Namanya **Gito.** *"Menurut lo, gue punya kesempatan nggak, Chris?"*

Aku masih ingat bagaimana Kathrina menatapku dengan mata berbinar saat menanyakan itu. Aku hanya tersenyum dan menjawab, *"Punya, kali."*

Padahal, ada banyak hal yang ingin kukatakan. Aku ingin bertanya kenapa bukan aku. Aku ingin mengatakan bahwa selama ini akulah yang selalu ada untuknya. Namun, aku memilih diam.

Karena aku **Christian.** *Sahabatnya.* Orang yang katanya paling mengerti dirinya. Dan aku pikir, menjadi sahabat yang baik berarti tidak meminta lebih dari apa yang sudah diberikan.

Jadi, aku tetap di sisinya. Menemaninya mengejar seseorang yang bahkan tidak tahu betapa berharganya dia. Sampai perlahan, aku mulai menyadari bahwa ada sesuatu yang berubah.

Waktu terasa semakin singkat setiap kali kami bersama. Tawanya selalu kurindukan, dan untuk pertama kalinya, aku takut kehilangan sesuatu yang bahkan belum pernah benar-benar kumiliki.

Bagaimana jika suatu hari Kathrina tidak lagi membutuhkanku?

Bagaimana jika setelah semua waktu yang kuhabiskan untuknya, aku tetap menjadi seseorang yang tidak pernah dia pilih?

Aku tidak tahu, aku hanya tahu bahwa mengakui perasaanku ternyata jauh lebih sulit daripada yang kubayangkan. Dan mungkin, sejak awal, dialah orang yang ingin kupilih. Sayangnya, aku terlalu takut untuk mengatakannya.

Karena terkadang, kita baru menyadari betapa berharganya seseorang ketika kesempatan untuk memilikinya mulai terasa semakin jauh.

Dan aku masih di sini, menunggunya menoleh ke arahku. Entah sampai kapan.

Atau mungkin, dia memang tidak akan pernah melihatku dengan cara yang sama. Kalau memang kita pernah memiliki sesuatu yang istimewa.

Kathrina...

**Mengapa hanya aku yang merasa kehilangan?**
`,
    introVideo: "assets/video/eurika.mp4", // Kosongkan "" jika tidak memakai video.
    characters: [
      {name:"Christian Aditama | 17 Tahun", nickname:"Christian", photo:"assets/tokoh/eurikamilikkita/christian.jpg", description:"**The Indifferent** Dingin, cuek, dan terkenal bodo amat terhadap hampir semua hal. Tidak suka ikut campur urusan orang lain, kecuali Kathrina."},
      {name:"Kathrina Airene | 17 Tahun", nickname:"Kathrina", photo:"assets/tokoh/eurikamilikkita/kathrina.jpg", description:"**The Straightforward** Galak, bawel, keras kepala, dan ceplas-ceplos. Namun, bisa sangat manis kepada orang-orang yang disayanginya."},
      {name:"Gito Mahendra | 17 Tahun", nickname:"Gito", photo:"assets/tokoh/eurikamilikkita/gito.jpg", description:"**The Reserved** Sok cool, cuek, dan sulit menunjukkan perasaan. Perhatiannya kecil, tetapi sering berarti besar bagi orang lain."},
      {name:"Daniel Arkananta | 17 Tahun", nickname:"Daniel", photo:"assets/tokoh/eurikamilikkita/daniel.jpg", description:"**The Showman** Penuh percaya diri, overproud, dan selalu berhasil membuat suasana ramai. Di balik tingkahnya, dia cukup peka untuk menjadi penengah."},
      {name:"Zean Mahardika | 17 Tahun", nickname:"Zean", photo:"assets/tokoh/eurikamilikkita/zean.jpg", description:"**The Hyperactive** Pecicilan, penuh energi, dan tidak pernah kehabisan bahan untuk mengganggu Christian. Mulutnya sering lebih cepat daripada otaknya, tetapi dia juga yang paling cepat menyadari perubahan."},
      {name:"Justin Alvaro | 17 Tahun", nickname:"Justin", photo:"assets/tokoh/eurikamilikkita/justin.jpg", description:"**The Jokester** Tengil, usil, dan gemar menjadikan Christian sebagai bahan ledekan. Baginya hampir semua masalah bisa diselesaikan dengan bercanda."},
      {name:"Ollan Pradipta | 17 Tahun", nickname:"Ollan", photo:"assets/tokoh/eurikamilikkita/ollan.jpg", description:"**The Observer** Kalem, dewasa, dan tidak banyak bicara. Selalu memperhatikan keadaan dan sering memahami sesuatu yang tidak disadari orang lain."},
      {name:"Marsha Kirana | 17 Tahun", nickname:"Marsha", photo:"assets/tokoh/eurikamilikkita/marsha.jpg", description:"**The Mediator Sabar, peka, dan menjadi penengah dalam berbagai keributan. Sahabat Kathrina yang selalu berusaha memberikan nasihat, bahkan ketika keadaan tidak sederhana."},
      {name:"Indah Prameswari | 17 Tahun", nickname:"Indah", photo:"assets/tokoh/eurikamilikkita/indah.jpg", description:"**The Insightful** Tenang, dewasa, dan jarang berbicara tanpa alasan. Sering melihat sesuatu yang luput dari perhatian orang lain-termasuk perasaan yang selama ini diabaikan."}
    ],
    chapters: [
      {title: "KATANYA SAHABAT",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Kadang, seseorang bisa menjadi bagian paling biasa dalam hidup kita, sampai akhirnya kita sadar bahwa tidak semua hal biasa akan bertahan selamanya."


Senin, 06.25 WIB.
Kediaman Christian Aditama pada pagi hari, waktu itu masih terasa asri, tenang dan damai, suara burung terdengar berkicau riang diselingi suara kendaraan lewat dengan pelan, hinga...

“CHRISTIAN ADITAMA!”

Suara nyaring itu menggema sampai ke dalam rumah. Christian yang sedang memasukkan buku terakhir ke dalam tasnya berhenti sejenak. Dia bahkan tidak perlu melihat ke bawah untuk mengetahui siapa pemilik suara itu. Hanya ada satu manusia yang berani berteriak di depan rumahnya sepagi ini. **Kathrina Airine.**

“CHRIS! LO HIDUP, KAN?!”

Christian mengembuskan napas panjang. “Ya ampun... si Irene ini.” Dia menyampirkan tas ke bahu, lalu berjalan keluar kamar dengan santai. Tidak ada tanda-tanda terburu-buru di wajahnya. seolah teriakan Kathrina sudah menjadi bagian dari rutinitas pagi yang tidak bisa dihindari.

Begitu pintu rumah terbuka, Kathrina langsung memasang wajah kesal.

“LO TUH, YA! GUE UDAH NUNGGU LIMA BELAS MENIT!”

Christian menatapnya sekilas. “Terus?”

“TERUS? SERIUS? KENAPA LO SANTAI BANGET?!”

“Karena gue nggak mau ikut-ikutan panik.”

Kathrina membuka mulut, hendak membalas, tetapi akhirnya hanya mendengus kesal. Christian mengunci pintu rumah, kemudian berjalan melewatinya.

“Udah ngomelnya? Yuk berangkat?”

“LO BELUM MINTA MAAF!”

“Maaf.”

“NGGAK IKHLAS!”

“Ya udah, nggak jadi.”

“CHRISTIAN!”

Tawa kecil lolos dari bibir Christian ketika dia mendengar Kathrina mengomel lagi. Pagi yang biasa. Setidaknya, begitulah menurutnya.

Di perjalanan menuju sekolah, Kathrina tiba-tiba meminta untuk berhenti di depan sebuah warung nasi uduk langganan mereka.

“Chris, beli sarapan dulu, yuk.”

Christian menoleh. “Katanya tadi buru-buru.”

“Ya, tapi gue laper.”

“Lima belas menit tadi lo pakai buat marah-marah. Harusnya sempat sarapan.”

“Bacot. Jadi beli, nggak?”

Christian tidak menjawab. Dia hanya memarkir motornya di pinggir jalan, lalu turun mengikuti Kathrina. Mereka sudah terlalu sering melakukan hal seperti ini sampai tidak perlu membicarakannya panjang lebar.

Kathrina memesan nasi uduk dengan biasa, sementara Christian memilih nasi uduk telur balado.

Ketika pesanan mereka datang, Christian melirik piring Kathrina. “Kamu nggak pake telur?”

“Iya. Kenapa?”

Christian mengambil telur dari bungkus makanannya sendiri, lalu meletakkannya di piring Kathrina. “Nih.”

Kathrina menatap telur itu, kemudian menatap Christian. “Lah, punya lo?”

“Bukan. Punya Pak Presiden.”

“Gue serius, Chris!”

“Gue juga serius. Makan aja.”

“Terus lo makan apa?”

“Nasi.”

“Ya, kan, gue juga nasi! Maksud gue, lauk lo!”

Christian mengangkat bahu. “Masih ada tempe.”

Kathrina mengerucutkan bibir, tetapi akhirnya menerima pemberian itu.“Makasih, Chris.”

“Iya.”

Hanya itu jawaban Christian. Dia kembali sibuk dengan sarapannya, tidak merasa telah melakukan sesuatu yang istimewa. Sementara itu, Kathrina tersenyum kecil sebelum mulai makan. Bagi mereka, perhatian kecil seperti ini bukan hal baru.

Christian memang sering begitu. Kadang menyebalkan, kadang tidak peka, tetapi selalu punya cara untuk membantu Kathrina tanpa perlu membuatnya merasa berutang budi. Dan selama ini, Kathrina juga tidak pernah menganggapnya lebih dari **Sahabat.**

Gerbang utama sekolah sudah dipenuhi siswa yang berdatangan. Sebagian berjalan menuju gedung kelas sambil mengobrol, sementara yang lain masih sibuk memeriksa tugas di ponsel sebelum bel masuk berbunyi.

Gedung sekolah yang modern berdiri megah di balik halaman luas. Lambang huruf V terpasang di bagian depan gedung dan terlihat pula pada blazer seragam resmi sekolah.

Di antara para siswa yang berlalu-lalang, Christian dan Kathrina berjalan berdampingan menuju gedung kelas mereka.

Kathrina merapikan kerah seragamnya sambil sesekali mengomel tentang tugas yang belum selesai. Christian hanya mendengarkan sambil berjalan santai.

“Eh, Chris, nanti kalau ada pemeriksaan tugas, lo kasih kode, ya.”

Christian menoleh. “Kenapa gue?”

“Karena tempat duduk lo lebih dekat sama jendela.”

“Hubungannya apa?”

“Ya, siapa tahu guru masuk dari situ.”

Christian menatapnya datar. “Nggak gitu cara kerja dunia, Kathrina Airine.”

“Ya, siapa tahu!”

“Udah, jalan. Nanti malah beneran telat.”

Mereka baru saja memasuki kelas ketika suara seseorang menyambut dari arah belakang.

“SELAMAT PAGI! COUPLE KESAYANGAN GUE DAN SEMUA ORANG”

Justin langsung tertawa begitu Christian dan Kathrina menoleh bersamaan saat mendengar teriakan.

Kathrina langsung memasang wajah kesal. “COUPLE KESAYANGAN DARI MANA, JUSTIN ALVARO?!”

Justin menutup mulut dengan tangan sambil memasang ekspresi jahil. “Ya ampun, galak banget! Baru juga bercanda!”

Zean yang duduk di atas meja ikut menimpali. “Sebenernya gue juga bingung. Kalian tuh tiap hari berangkat bareng, pulang bareng, sarapan bareng. Tinggal tunggu undangan aja.”

Ollan langsung menyahut dari bangku belakang. “Undangannya warna apa, Chris? Gue mau jadi panitia.”

Christian meletakkan tasnya di atas meja tanpa menunjukkan ketertarikan sedikit pun pada percakapan itu. “Kalau kalian udah selesai bikin acara pernikahan orang, minggir. Gue mau duduk.”

Justin tertawa semakin keras. “ANJIR, MALAH NGATUR!”

Kathrina mengambil buku dari tasnya, lalu melemparkannya pelan ke arah Justin. “Berisik, anjir!”

Justin menghindar sambil tertawa. “Galak banget, calon istri Chris!”

“JUSTIN!”

Satu kelas mendadak ramai oleh tawa. Christian hanya menggeleng kecil sambil menarik kursinya. Buat dia, semua itu tidak lebih dari lelucon teman-teman yang kehabisan bahan obrolan.

Kathrina sahabatnya sejak lama. Mereka sering pergi bersama karena rumah mereka searah dan orang tua mereka sudah saling mengenal. Sesederhana itu tidak ada yang perlu dipikirkan lebih jauh.

“Chris.”

Christian menoleh ketika Kathrina tiba-tiba berdiri di samping mejanya. “Apa?”

“PR matematika lo udah?”

“Udah.”

“Pinjem, dong.”

“Kerjain sendiri.”

“CHRIS, PLEASE.”

“Nggak.”

“Lima menit aja!”

“Jawaban nomor satu sampai sepuluh bisa lo salin dalam lima menit?”

Kathrina terdiam sebentar. “Bisa.”

Christian menatapnya datar. “Hebat. Berarti lo nggak perlu pinjam.”

“YA TUHAN, CHRISTIAN ADITAMA!”

Christian akhirnya mengeluarkan buku matematikanya dan menyerahkannya kepada Kathrina. “Nih. Jangan sampai ketahuan Bu Rani.”

Kathrina langsung tersenyum lebar. “NAH, GITU DONG! EMANG SAHABAT GUE PALING BAIK!”

“Lima menit.”

“Iya, iya!”

Kathrina bergegas kembali ke tempat duduknya. Christian memperhatikannya sebentar, lalu membuka ponsel. Dia sudah hafal bagaimana Kathrina akan bersikap kalau sedang membutuhkan sesuatu.

Ribut dulu, memaksa kemudian, lalu berterima kasih seolah baru saja menerima hadiah paling berharga di dunia. Menyebalkan? Jelas, tapi sudah biasa.

────────── ⋆｡°✩°｡⋆ ──────────

Jam istirahat pertama, kantin sekolah ramai oleh suara siswa yang saling bercakap-cakap. Aroma makanan dari berbagai stan memenuhi ruangan, sementara beberapa siswa duduk berkelompok sambil membahas tugas dan rencana setelah jam pelajaran berakhir.

Christian duduk bersama Justin, Zean, dan Ollan di meja dekat jendela. Awalnya, mereka membicarakan pertandingan futsal antarkelas yang akan diadakan minggu depan sampai Kathrina datang bersama Marsha dan Indah.

“Geser, geser! Gue mau duduk!”

Ollan langsung menarik tasnya dari kursi kosong. “Silakan, Putri Airine.”

“Apaan, sih?”

“Putri yang selalu ditemani pangeran—”

“LANJUTIN, GUE TUANGIN ES TEH.”

Ollan langsung mengatupkan mulut Justin langsung tertawa melihatnya.

Kathrina duduk di sebelah Marsha, lalu meletakkan ponselnya di atas meja. Wajahnya yang semula kesal mendadak berubah cerah ketika layar ponselnya menyala.

Marsha meliriknya. “Kenapa, Tin?”

Kathrina buru-buru mengambil ponselnya. “Nggak kenapa-kenapa.”

Indah mengangkat alis. “Kalau nggak kenapa-kenapa, terus kenapa senyum-senyum?”

“Gue nggak senyum!”

“Bibir lo hampir sampai telinga,” sahut Marsha.

Kathrina menahan senyum, tetapi gagal. “Gito ngechat gue.”

Justin yang sedang minum langsung berhenti, Zean menoleh, Ollan memajukan tubuhnya dengan penuh minat. Sedangkan Christian masih sibuk mengaduk es tehnya. “Oh,” katanya singkat.

Kathrina sama sekali tidak memperhatikan respons Christian. Dia sudah terlalu sibuk memikirkan pesan yang baru saja diterimanya. “Dia nanya tugas sejarah yang kemarin.”

Marsha tersenyum tipis. “Terus?”

“Ya gue kasih tahu jawabannya.”

Indah mengunyah makanannya sebelum berkomentar datar. “Berarti dia butuh jawaban tugas.”

“INDAH!”

“Apa? Gue cuma bilang fakta.”

Marsha tertawa kecil, mencoba menengahi. “Udah. Tapi, Tin, kamu juga jangan langsung berharap banyak cuma gara-gara dia ngechat.”

Kathrina memutar bola matanya. “Iya, gue tahu, kok.” Namun, senyum di wajahnya tidak benar-benar menghilang. “Cuma seneng aja. Biasanya dia jarang ngechat duluan.”

Justin menyandarkan tubuhnya ke kursi. “Jadi, lo beneran suka sama Gito?”

Kathrina terdiam sebentar. Lalu, dengan pipi yang mulai memerah, dia mengangguk kecil. “Iya.”

Zean langsung bersiul. “Wih, akhirnya ngaku!”

“Gue dari kemarin juga udah ngaku, kali!”

Christian akhirnya mengangkat wajah dari minumannya. “Gito yang duduk dibarisa dua belakang itu?”

Kathrina langsung menoleh kepadanya. “Iya! Lo kenal?”

“Pernah ngobrol beberapa kali sama dia.”

“Menurut lo, dia gimana?”

Christian berpikir sebentar. “Biasa aja.”

Kathrina mengernyit. “Biasa aja gimana?”

“Ya... orangnya nggak banyak ngomong. Kalau ditanya, jawab. Kalau nggak ditanya, ya diem.”

“Terus?”

“Terus apanya?”

“Menurut lo, dia baik nggak?”

Christian menatap Kathrina yang kini menunggu jawabannya dengan penuh harap. “Gue nggak terlalu kenal dia, Kath. Nggak bisa nilai orang cuma dari beberapa kali ngobrol.”

Kathrina mengangguk pelan, kemudian, dia tersenyum lagi sambil melihat layar ponselnya. “Ya udah, deh. Doain gue aja.”

Christian kembali mengambil gelasnya. “Semoga berhasil.”

“CUMA GITU?!”

“Emang lo mau gue bacain doa tujuh hari tujuh malam?”

Kathrina memukul pelan lengannya. “NYEBELIN!”

Christian tertawa singkat. Setelah itu, pembicaraan mereka beralih ke hal lain. Justin kembali membahas futsal, Ollan mulai mengganggu Zean, dan Kathrina sibuk bercerita kepada Marsha tentang pesan-pesan Gito.

Christian mendengarkan sesekali. Tidak ada perasaan aneh yang muncul ketika nama itu disebut, tidak ada dorongan untuk menghentikannya bercerita.

Tidak ada pikiran bahwa seharusnya nama yang membuat Kathrina tersenyum seperti itu adalah namanya sendiri. Christian hanya merasa senang karena sahabatnya sedang bahagia. Sesederhana itu. Setidaknya, untuk saat ini.

Di perjalanan pulang Kathrina dan Christian masih bersama. Hanya ada suara mesin motor hingga Kathrina membuka suara. “Chris.”

“Hm?”

“Menurut lo, kalau cowok ngechat cewek duluan, artinya apa?”

Christian tetap fokus memperhatikan jalan. “Bisa banyak hal.”

“Contohnya?”

“Bisa nanya tugas. Bisa nanya jadwal piket. Bisa minjem duit.”

“CHRIS!”

Christian tertawa kecil. “Ya, gue nggak tahu, Kath. Tergantung orangnya.”

Kathrina yang duduk di belakangnya mengembuskan napas. “Lo tuh nggak romantis banget, sih.”

“Memangnya gue pernah ngaku romantis?”

“Enggak.”

“Tuh! yaudah.”

Kathrina mencubit pelan bahu Christian. “Pokoknya, nanti kalau gue punya pacar, lo harus tetap jadi sahabat gue.”

Christian mengerutkan kening. “Lah, kenapa tiba-tiba ngomongin itu?”

“Ya, siapa tahu nanti lo sibuk sendiri.”

“Gue sibuk apaan?”

“Ya, mana gue tahu!”

Christian menggeleng sambil terkekeh. “Kalau lo punya pacar, ya bagus. Ngapain gue malah ngelarang?”

Kathrina terdiam sejenak. “Beneran, ya?”

“Iya, Kath.”

“Lo nggak bakal ninggalin gue?”

“Rumah kita sebelahan, Kathrina. Mau gue pindah planet juga lo masih bisa teriak dari depan rumah.”

Kathrina spontan tertawa. “ANJIR, GUE SERIUS!”

“Gue juga serius.”

“Pokoknya, jangan berubah!”

“Iya, bawel.”

Kathrina kembali tertawa, kemudian kembali menyandarkan tubuhnya dengan nyaman. Percakapan itu berakhir begitu saja.

Bagi Kathrina, Christian adalah seseorang yang sudah lama menjadi bagian dari kesehariannya. Seseorang yang bisa dia ganggu kapan pun, yang akan mendengarkan ceritanya meski sambil mengomel, dan yang hampir selalu ada ketika dia membutuhkan bantuan.

Sementara bagi Christian, Kathrina adalah Kathrina. Sahabatnya yang berisik. Sahabatnya yang suka memaksakan kehendak.

Sahabatnya yang bisa membuat pagi terasa lebih ramai hanya dengan berdiri di depan rumah sambil berteriak memanggil namanya.

Dia tidak pernah merasa perlu atau mau mempertanyakan arti keberadaan seorang bernama Kathrina dalam hidupnya. Karena selama ini, Kathrina memang selalu ada, dan Christian mengira keadaan itu akan terus seperti biasanya.

────────── ⋆｡°✩°｡⋆ ──────────

Malam harinya, Christian baru saja selesai mengerjakan tugas ketika ponselnya bergetar. Sebuah pesan dari Kathrina muncul di layar. Christian membuka percakapan mereka sambil menyandarkan punggung ke kepala tempat tidur.

Senyum tipis muncul di wajahnya ketika membaca pesan pertama. Bukan karena sesuatu yang istimewa. Melainkan karena dia sudah bisa menebak bahwa Kathrina pasti akan kembali mengganggunya malam ini.

Dan benar saja pesan berikutnya masuk sebelum Christian sempat membalas. Dia menggeleng pelan, lalu mulai mengetik.
🌺 Kathrina: *"CHRISSSS."*
🌺 Kathrina: *"LO UDAH TIDUR BELUM???"*
🐟 Christian: *"Kalau udah tidur, emang gue bisa bales?"*
🌺 Kathrina: *"YA SIAPA TAU LO BALES SAMBIL MEREM"*

🐟 Christian: *"Otak lo aman, kan?"*
🌺 Kathrina: *"AMAN DONG 😘"*
🌺 Kathrina: *"Btw, makasih ya buat hari ini"*
🐟 Christian: *"Buat?"*
🌺 Kathrina: *"TELURNYA PAGI TADI"*
🌺 Kathrina: *"SAMA UDAH MAU MINJEMIN GUE PR"*
🐟 Christian: *"Gue minjemin karena mau buku gue balik."*
🌺 Kathrina: *"IHHH GENGSI BANGET JADI ORANG"*

🐟 Christian: *"Fakta."*
🌺 Kathrina: *"TETEP AJA MAKASIH 😤💗"*
🌺 Kathrina: *"LOVE U, CHRISSSS"*
🐟 Christian: *"Iya, iya."*
🐟 Christian: *"Tidur sana. Besok jangan telat lagi."*
🌺 Kathrina: *"BESOK JEMPUT GUE JAM 06.10 YA"*
🐟 Christian: *"Kemarin aja lo bilang gue kelamaan."*
🌺 Kathrina: *"YA MAKANYA BESOK JAM 06.10"*

🐟 Christian: *"Terserah."*
🌺 Kathrina: *"GOOD NIGHT, SAHABAT TERBAIKKU 💗"*
🐟 Christian: *"Night, Kath."*
Christian meletakkan ponselnya di samping bantal. Dia tidak membalas pesan Kathrina dengan kalimat manis. Tidak juga memikirkan arti di balik ucapan terima kasih dan kata-kata penuh emoji yang dikirimkan sahabatnya itu.

Percakapan mereka selalu seperti itu. Kathrina bisa mengucapkan terima kasih dengan heboh, lalu lima menit kemudian menyuruhnya menjemput lebih pagi seolah-olah dia adalah sopir pribadi. Menyebalkan, tetapi lucu.

Christian mematikan lampu kamarnya dan memejamkan mata. Besok, dia akan menjemput Kathrina lagi. Mereka akan berangkat ke sekolah bersama, bertengkar soal hal-hal sepele, lalu menjalani hari seperti biasanya. Tidak ada yang berubah dan belum ada yang berubah.

Bagi Christian, Kathrina hanyalah sahabat yang sudah terlalu lama menjadi bagian dari kesehariannya.

Bagi Kathrina, Christian adalah sahabat yang akan selalu ada, bahkan ketika hatinya sibuk mengharapkan orang lain.

Mereka belum tahu bahwa suatu hari nanti, hal-hal sederhana yang mereka anggap biasa justru akan menjadi hal yang paling ingin mereka ulangi.

Karena terkadang, kita baru menyadari arti sebuah kebersamaan setelah waktu tidak lagi memberi kesempatan yang sama.

Dan untuk saat ini, semuanya masih terasa baik-baik saja.
`,
      },
      {title: "SESEORANG YANG KAMU TUNGGU",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Katanya, cinta membuat seseorang bahagia. Tapi, bagaimana kalau kebahagiaan itu justru datang dari sesuatu yang belum tentu menjadi miliknya?"


Senin, 06.15 WIB. Di-Kediaman keluarga Kathrina Airine, suara gadis itu nyaring terdengar didepn rumahnya.  "CHRISSSS! GUE UDAH SIAP!"

Christian yang sedang memanaskan motornya menoleh ke arah pintu rumah Kathrina.

Dia melihat sahabatnya itu berlari kecil sambil membenarkan tali tas di bahunya. Rambutnya yang sedikit berantakan tampak seperti hasil perjuangan melawan waktu selama lima belas menit terakhir.

Christian melirik jam tangannya. "Katanya mau berangkat jam enam lewat sepuluh."

Kathrina berhenti tepat di depannya. "Ini juga masih jam enam lewat lima belas!"

"Hebat. Matematika lo akhirnya berkembang."

"CHRISTIAN ADITAMA!"

Christian tertawa kecil, lalu menyerahkan helm cadangan kepadanya. "Pakai. Nanti telat."

Kathrina menerima helm itu sambil mengomel pelan. Kadang, dia benar-benar tidak mengerti bagaimana Christian bisa begitu santai menghadapi segala sesuatu. Seolah-olah dunia tidak akan berakhir meskipun mereka terlambat masuk kelas.

Padahal, kalau sampai terlambat, orang yang akan terus mengomel sepanjang perjalanan pulang adalah Christian juga. Aneh tapi, itulah Christian.

"Chris."

"Hm?"

"Makasih, ya."

Christian menoleh sebentar. "Buat?"

"Ya, udah mau jemput gue pagi-pagi."

"Lo yang nyuruh."

"Iya, tapi kan lo bisa nolak."

Christian mengangkat bahu. "Bisa."

Kathrina menunggu kelanjutannya. Namun, Christian malah kembali memperhatikan jalan di depan mereka dan fokus berkendara. "Terus?"

Christian menoleh sekilas dari kaca spion. "Terus apaan?"

"YA AMPUN, CHRISTIAN!"

Tawa Christian terdengar di balik helmnya. "Pegangan yang bener, Kath. Gue mau tambah gas."

Kathrina mendengus, tetapi akhirnya menurut.

Pagi itu dimulai seperti biasanya.

Tidak ada percakapan mendalam. Tidak ada kejadian istimewa. Hanya dua orang sahabat yang kembali berangkat sekolah bersama, dengan satu pihak yang suka mengomel dan pihak lainnya yang terlalu menikmati kesempatan untuk menggodanya.

Bagi Christian, itu sudah cukup menjadi alasan untuk menjalani pagi dengan santai. Dia tidak tahu bahwa suatu hari nanti, rutinitas sesederhana ini mungkin akan menjadi sesuatu yang dirindukannya.


Suasana koridor sekolah mulai ramai ketika Christian dan Kathrina tiba di gedung kelas mereka.

Beberapa siswa berjalan sambil membawa buku, sebagian lainnya mengobrol dalam kelompok kecil. Di balik jendela-jendela besar, cahaya matahari pagi menyinari ruang kelas yang sudah mulai terisi.

Kathrina berjalan lebih dulu, sesekali menyapa teman-teman yang berpapasan dengannya. Christian mengikuti dari belakang sambil memeriksa ponselnya.

"Tin!"

Kathrina menoleh ketika mendengar suara Marsha.

Marsha berdiri di depan pintu kelas bersama Indah. Keduanya sudah berganti dari obrolan pagi menjadi pembahasan tugas yang sepertinya tidak akan selesai dalam waktu dekat.

"Lo udah ngerjain tugas sejarah?" tanya Marsha.

Kathrina langsung memperlambat langkah. "...Tugas yang mana?"

Indah memejamkan mata sebentar. "Astaga."

Marsha menepuk keningnya sendiri. "Kathrina, kita punya satu tugas sejarah yang harus dikumpulin hari ini."

"Oh."

"Oh, katanya!"

Kathrina tertawa canggung. "Tenang, tenang. Gue udah ngerjain kok."

Indah menatapnya curiga. "Terus kenapa tadi mukanya kayak orang baru ingat punya utang?"

"Karena gue memang punya utang."

Marsha mengerutkan kening. "Utang apa?"

"Utang ketenangan hidup sama diri sendiri."

Indah menggeleng pelan. "Kadang gue pengin tahu isi kepala lo."

"Kosong. Makanya bunyinya nyaring."

Christian yang sejak tadi mendengar percakapan mereka hanya menggeleng sambil melewati ketiganya. "Kalau udah selesai lawakannya, masuk. Bel bentar lagi bunyi."

Kathrina langsung menunjuk punggungnya. "Tuh! Dengerin Chris! Dia aja peduli sama pendidikan!"

Christian berhenti berjalan, lalu menoleh dengan wajah datar. "Gue peduli sama ketenangan kelas."

Setelah mengatakan itu, dia kembali berjalan.

Marsha tertawa, Indah hanya menghela napas dan Kathrina? Dia mengikuti Christian masuk kelas sambil terus membela diri atas tugas yang sebenarnya sudah dia kerjakan.

Setidaknya, kali ini dia tidak perlu meminjam buku matematika.

Sebuah kemajuan kecil.

Jam istirahat pertama tiba, Kathrina baru saja selesai membeli minuman ketika matanya menangkap sosok yang sudah beberapa hari terakhir sering muncul dalam pikirannya.

**Gito Mahendra.**

Laki-laki itu sedang duduk di salah satu meja bersama Daniel. Seragamnya masih rapi, sementara satu tangannya sibuk memeriksa sesuatu di ponsel.

Kathrina spontan memperbaiki posisi rambutnya.

Marsha yang berjalan di sampingnya langsung menyadari perubahan itu. "Kenapa?"

"Nggak."

Marsha mengikuti arah pandang Kathrina. "Oh."

Kathrina menoleh cepat. "Oh apaan?"

"Enggak. Aku cuma baru tahu ternyata kantin kita punya pemandangan menarik."

"MARSHAAA!"

Marsha tertawa sambil mengangkat kedua tangan. "Oke, oke. Aku diam."

Namun, sebelum mereka sempat melanjutkan langkah, Gito mengangkat wajah. Tatapan mereka bertemu.

Gito mengangguk kecil. "Kath."

Satu kata hanya satu kata.

Tetapi, bagi Kathrina, sapaan sederhana itu sudah cukup membuat suasana hatinya berubah drastis. "Hai, Gito!"

Suaranya terdengar lebih ceria daripada yang dia rencanakan.

Gito melirik minuman yang dibawa Kathrina, kemudian bertanya, "Tugas sejarah yang kemarin udah selesai?"

Kathrina mengangguk cepat. "Udah! Lo mau lihat?"

"Boleh. Kirim aja nanti, ya."

"Oh, iya. Bisa banget!"

Gito mengangguk. "Makasih."

Setelah itu, dia kembali berbicara dengan Daniel tentang sesuatu yang tidak bisa didengar Kathrina dari tempatnya berdiri.

Percakapan mereka selesai begitu saja.

Tidak ada pertanyaan tentang kabarnya. Tidak ada ajakan untuk duduk bersama. Tidak ada obrolan lain di luar tugas sekolah. Namun, Kathrina tetap tersenyum ketika kembali berjalan bersama Marsha.

"Dia nyapa gue duluan," bisiknya.

Marsha menatapnya sekilas. "Iya, aku lihat."

"Terus dia ingat tugas yang kemarin."

"Tin, itu tugas semua orang."

Kathrina mengerucutkan bibir. "Ya, terus kenapa? Berarti dia ingat gue juga, dong."

Marsha tidak langsung menjawab. Dia tahu Kathrina sedang senang. Dan dia juga tahu bahwa merusak kebahagiaan sahabatnya dengan kenyataan yang belum tentu benar bukanlah sesuatu yang ingin dilakukannya.

Jadi, Marsha memilih tersenyum kecil. "Ya udah. Semoga tugasnya cepat selesai."

Kathrina mengangguk antusias. Dalam pikirannya, sapaan singkat tadi sudah berkembang menjadi beberapa kemungkinan yang jauh lebih menyenangkan.

Mungkin Gito mulai nyaman dengannya, mungkin Gito memang ingin mengobrol lebih banyak, tetapi belum tahu caranya. Mungkin, suatu hari nanti, laki-laki itu akan menyapanya bukan karena tugas.

Dan bagi seseorang yang sedang jatuh cinta, satu kata itu bisa menjadi alasan untuk berharap sepanjang hari.

────────── ⋆｡°✩°｡⋆ ──────────

Di meja yang tidak terlalu jauh dari sana, Christian sedang mendengarkan Justin mengeluhkan jadwal latihan futsal yang berbenturan dengan les tambahannya.

"Kenapa, sih, sekolah kita bikin jadwal latihan pas banget sama jadwal les gue?" keluh Justin.

Zean mengaduk minumannya. "Mungkin sekolah berharap lo bisa memilih salah satu dan berhenti mengeluh."

"Zean, lo tuh kalau ngomong nggak pernah punya empati."

"Terima kasih."

"Itu bukan pujian!"

Ollan tertawa sampai hampir tersedak, Christian hanya tersenyum tipis sambil membuka bungkus makanannya.

Kemudian, pandangannya beralih ke arah Kathrina yang sedang duduk bersama Marsha dan Indah.

Kathrina tampak berbicara dengan penuh semangat. Tangannya bergerak ke sana kemari, sementara Marsha sesekali tertawa.

Christian tidak bisa mendengar apa yang mereka bicarakan. Namun, dia cukup yakin nama Gito sedang menjadi salah satu topiknya.

Belakangan ini, Kathrina memang semakin sering menyebut nama laki-laki itu. Kadang ketika sedang berjalan menuju kelas. Kadang ketika mereka pulang sekolah.

Bahkan, kemarin malam, Kathrina sempat mengirimkan pesan panjang pada Christian tentang bagaimana cara membalas pesan Gito yang bertanya tentang tugas.

Christian sendiri tidak terlalu memahami kenapa satu balasan pesan bisa dibicarakan selama hampir dua puluh menit. Tetapi, selama Kathrina senang, dia tidak merasa perlu mempermasalahkannya.

"Chris."

Christian menoleh.

Zean sedang memperhatikannya.

"Apa?"

"Lo ngelihatin apa?"

"Nggak ada."

Zean mengikuti arah pandangnya, lalu menemukan Kathrina yang sedang tertawa bersama teman-temannya. "Oh."

Christian mengernyit. "Oh apaan?"

"Nggak. Gue cuma lihat."

"Lihat apaan?"

Zean mengangkat bahu. "Temen lo."

Christian mengangguk santai. "Iya. Kenapa?"

"Enggak." Zean menggeleng lalu kembali mengambil minumannya.

Percakapan itu berhenti sampai di sana. Christian pun tidak memikirkannya lagi.

Bagi dirinya, tidak ada yang aneh dari memperhatikan sahabat sendiri. Mereka sudah berteman cukup lama untuk saling mengenali kebiasaan masing-masing.

Kalau Kathrina tertawa terlalu keras, biasanya ada sesuatu yang membuatnya senang. Kalau Kathrina tiba-tiba diam, biasanya ada sesuatu yang sedang dipikirkannya. Kalau Kathrina mulai mengomel tanpa alasan yang jelas, kemungkinan besar dia sedang lapar.

Informasi-informasi kecil itu tersimpan begitu saja dalam ingatan Christian, tanpa pernah dia pertanyakan. Dia mengenal Kathrina.

Bukankah itu memang hal yang wajar bagi seorang sahabat?

Sepulang sekolah, Indah duduk di hadapan Kathrina dengan sebuah buku terbuka di atas meja. Mereka masih berada di perpustakaan

Sebenarnya, mereka datang ke perpustakaan untuk menyelesaikan tugas sejarah. Marsha sedang mencari referensi di rak sebelah, sementara Kathrina sibuk memeriksa ponselnya setiap beberapa menit.

Indah memperhatikan kebiasaan itu selama hampir sepuluh menit. Akhirnya, dia meletakkan pulpennya. "Tin."

"Hm?"

"Kalau kamu mau nunggu pesan dari Gito, bilang aja. Biar aku kerjain tugasnya sendiri."

Kathrina langsung mengangkat wajah. "Apaan, sih? Gue nggak nungguin siapa-siapa."

Indah menunjuk ponselnya. "Sejak tadi kamu buka itu terus."

"Gue cuma ngecek jam."

"Jam di dinding ada."

Kathrina melirik jam yang tergantung tidak jauh dari mereka. "...Ya siapa tahu jamnya salah."

Indah menatapnya dalam diam.

Kathrina akhirnya terkikik kecil. "Oke, iya. Gue lagi nungguin chat."

Indah menarik napas panjang. "Kenapa?"

"Karena tadi Gito bilang gue disuruh kirim tugasnya nanti."

"Terus, tugasnya udah kamu kirim?"

"Udah."

"Kalau udah, berarti urusannya selesai."

Kathrina memiringkan kepala. "Ya, gue tahu."

"Jadi, kamu nunggu apa?"

Kathrina terdiam. Pertanyaan itu sebenarnya sederhana dia sendiri juga tidak tahu jawabannya.

Mungkin dia berharap Gito akan membalas dengan ucapan terima kasih yang sedikit lebih panjang. Mungkin dia berharap laki-laki itu akan menanyakan hal lain. Atau mungkin, jauh di dalam hatinya, dia hanya ingin mendapat alasan untuk berbicara dengannya lebih lama.

"Ya... siapa tahu dia mau ngobrol lagi," jawab Kathrina akhirnya.

Indah mengusap wajahnya. "Kathrina Airine."

Kathrina langsung memasang ekspresi waspada. "Kenapa kalau lo udah manggil nama lengkap gue?"

"Karena aku mau ngomong serius."

"Oke, serem."

Indah mencondongkan tubuh sedikit. "Aku nggak bilang Gito jahat. Aku juga nggak tahu dia sebenarnya punya perasaan apa ke kamu."

Kathrina mulai mendengarkan dengan lebih serius.

"Tapi, coba kamu perhatiin. Dia paling sering nyari kamu kalau ada urusan tugas. Setelah urusannya selesai, ya selesai juga obrolannya."

Kathrina menunduk sebentar.

Indah melanjutkan dengan nada tenang.

"Aku cuma nggak mau kamu menganggap setiap hal kecil yang dia lakukan sebagai tanda kalau dia suka sama kamu."

Indah terus melanjutkan omongannya.

"Aku tahu kamu suka dia. Aku juga tahu kamu senang setiap kali dia nyapa kamu."

Kathrina memainkan ujung lengan seragamnya.

"Tapi, kamu juga harus kasih ruang buat diri sendiri, Tin. Jangan sampai kamu sibuk menebak-nebak perasaan dia sampai lupa kalau kamu sendiri juga berhak mendapat kejelasan."

Suasana di antara mereka mendadak hening.

Kathrina tidak langsung menjawab. Untuk beberapa detik, perkataan Indah terasa masuk akal. Dia tahu bahwa Gito memang jarang menghubunginya di luar urusan sekolah.

Dia tahu bahwa percakapan mereka sering berakhir begitu tugas selesai. Namun, mengakui hal itu terasa jauh lebih sulit daripada menyadarinya.

Karena di antara semua kemungkinan yang ada, Kathrina lebih suka mempercayai kemungkinan bahwa Gito sebenarnya juga menyukainya.

"Menurut gue, dia emang nggak banyak ngomong aja," katanya akhirnya.

Indah menutup mata sebentar. Jawaban yang selalu muncul setiap kali seseorang mencoba mengajaknya melihat keadaan dari sudut pandang berbeda. "Ya udah, Tin."

Kathrina menatapnya. "Lo marah?"

"Nggak."

"Terus kenapa?"

Indah membuka kembali bukunya. "Karena menasihati orang yang lagi jatuh cinta itu kadang lebih susah daripada ngerjain soal matematika."

Kathrina tertawa kecil. "Berarti lo nyerah?"

"Aku menyerah untuk hari ini."

"INDAH!"

Indah akhirnya ikut tersenyum. Dia tidak berniat memaksa Kathrina berhenti menyukai Gito.

Perasaan bukan sesuatu yang bisa dimatikan hanya karena seseorang memberikan nasihat yang masuk akal.

Namun, Indah juga tidak akan berpura-pura bahwa semua yang dilakukan Gito merupakan tanda ketertarikan.

Dia akan tetap mengingatkan Kathrina, meskipun kemungkinan besar sahabatnya itu akan kembali membela laki-laki yang disukainya.

Sebab terkadang, orang yang sedang jatuh cinta bukan tidak bisa melihat kenyataan.

Mereka hanya belum siap menerima kemungkinan bahwa kenyataan itu berbeda dari harapan mereka.

Sementara itu di lapangan basket dekat gedung olahraga. Christian duduk di bangku pinggir lapangan bersama Zean setelah latihan olahraga tambahan mereka selesai.

Justin dan Ollan sudah pergi ke kantin, meninggalkan keduanya dengan sebotol air mineral dan obrolan yang awalnya tidak penting.

Zean memainkan tutup botol di tangannya. "Chris."

"Hm?"

"Gue mau nanya."

"Tanya aja."

Zean menoleh kepadanya. "Lo percaya nggak kalau cewek sama cowok tuh bisa berteman tanpa melibatkan perasaan?"

Christian mengernyit.

Pertanyaan itu datang begitu saja, tanpa pembukaan yang jelas. "Ya, percaya."

Zean mengangguk pelan. "Kenapa?"

Christian menatapnya. "Kenapa apanya?"

"Kenapa lo percaya?"

Christian berpikir sebentar. "Karena gue punya temen cewek."

Zean terdiam, kemudian, dia tertawa kecil. "Jawaban lo dangkal banget, anjir."

"Terus lo maunya gue jawab apa?"

"Nggak tahu. Gue cuma nanya."

Christian menyandarkan punggungnya ke bangku. "Ya emang bisa, Zean. Kalau semua pertemanan harus berakhir suka-sukaan, capek juga hidup."

Zean mengangguk lagi. Kali ini, dia tidak langsung membalas. Tatapannya beralih ke lapangan yang mulai sepi. "Berarti, menurut lo, dua orang bisa dekat banget, saling tahu kebiasaan masing-masing, selalu ada buat satu sama lain, tapi tetap murni sahabatan?"

Christian menoleh sekilas. "Iya. Emangnya kenapa?"

"Nggak kenapa-kenapa." Zean tersenyum tipis. "Gue cuma penasaran."

Christian mengangkat bahu. Bagi dirinya, pertanyaan itu tidak sulit dijawab. Dia mengenal banyak orang. Ada teman yang dekat, ada yang sekadar menyapa, dan ada juga yang sudah seperti keluarga sendiri.

Tidak semua kedekatan harus diberi nama lain. Tidak semua perhatian harus punya maksud tersembunyi. Setidaknya, itulah yang dia yakini.

"Kalau lo sendiri gimana?" tanya Christian.

Zean mengangkat alis. "Gimana apanya?"

"Lo percaya atau nggak?"

Zean terdiam sejenak. "Belum tahu."

Christian mendengus. "Terus ngapain nanya gue?"

"Pengen tahu pendapat lo." Zean berdiri, lalu menepuk bahu Christian sebelum berjalan menuju gedung utama. "Udah, yuk. Nanti gerbang ditutup."

Christian mengambil tasnya. "Pertanyaan lo makin hari makin nggak jelas."

Zean hanya tertawa. Namun, ketika keduanya berjalan meninggalkan lapangan, pertanyaan itu masih tertinggal di benak Zean.

Bukan karena dia sudah menemukan jawabannya. Justru karena dia mulai penasaran.

Ada banyak orang yang mengaku hanya berteman, padahal diam-diam menyimpan perasaan. Ada juga yang memang benar-benar bersahabat, tanpa pernah mengharapkan sesuatu yang lebih.

Lalu, bagaimana membedakan keduanya?

Zean belum tahu, dan dia tidak berniat mencari tahu jawabannya hari itu juga.

Untuk sekarang, dia hanya ingin melihat bagaimana Christian akan menjawab pertanyaan yang sama jika suatu hari nanti pertanyaan itu terasa lebih dekat dengan kehidupannya sendiri.

Pada malam harinya, Kathrina berbaring di tempat tidurnya sambil menatap layar ponsel.

Tugas sejarah yang diminta Gito sudah dikirim sejak sore. Sudah beberapa jam berlalu dan belum ada balasan.

Kathrina menggigit bibir bawahnya sebentar, lalu membuka kembali percakapan mereka. Pesan terakhir yang dia kirim hanya berisi foto tugas dan penjelasan singkat mengenai bagian yang perlu diperhatikan.

Tidak ada yang salah dengan pesan itu. Gito mungkin sedang sibuk. Mungkin sedang mengerjakan tugas lain atau mungkin ponselnya tidak berada di dekatnya.

Kathrina mencoba memikirkan berbagai alasan yang masuk akal. Dia tidak ingin berpikir buruk tentang Gito.

Laki-laki itu tidak pernah mengatakan bahwa dia menyukainya. Tidak pernah juga menjanjikan sesuatu yang lebih dari sekadar hubungan biasa antara dua siswa yang saling mengenal.

Namun, justru karena tidak ada kepastian, Kathrina selalu punya ruang untuk berharap.

Ponselnya bergetar, Kathrina langsung duduk tegak. Nama Gito muncul di layar.
GITO: *"Makasih, Kath."*

Kathrina membaca pesan itu sekali, dua kali, tiga kali. Hanya dua kata dan satu nama panggilan. Tetapi, dia tersenyum seolah baru saja menerima sesuatu yang istimewa.

Jarinya bergerak cepat di atas layar.
🌺 Kathrina: *"SANTAI AJA HAHAHA"*
🌺 Kathrina: *"KALAU ADA YANG MASIH BINGUNG TANYA AJA YA!!"*
Gito tidak langsung membalas. Kathrina menunggu sebentar, lalu meletakkan ponselnya di atas bantal. Tidak apa-apa.

Setidaknya, Gito sudah membalas. Setidaknya, laki-laki itu mengingat namanya. Setidaknya, hari ini mereka sempat berbicara.

Bagi orang lain, mungkin itu bukan apa-apa. Tapi bagi Kathrina, itu sudah cukup untuk membuatnya tersenyum sebelum tidur.

Beberapa menit kemudian, sebuah pesan lain masuk bukan dari Gito, melainkan dari Christian.
🐟 Christian: *"Kath."*
🌺 Kathrina: *"APA"*
🐟 Christian: *"Kathrina Airine, matiin capslock lo. Mata gue perih."*
🌺 Kathrina: *"GUE NGETIK BIASA AJA WOI"*
🐟 Christian: *"Iya. Biasa aja menurut orang yang teriak lewat keyboard."*
🌺 Kathrina: *"BERISIK BANGET SIH LO"*

🐟 Christian: *"Besok jadi bawa buku fisika?"*
🌺 Kathrina: *"Anjir buku fisika."*
🌺 Kathrina: *"Makasih udah ingetin."*
🐟 Christian: *"Gue tahu lo lupa."*
🌺 Kathrina: *"Gue nggak lupa"*
🐟 Christian: *"Oke."*
🌺 Kathrina: *"IYA-IYA GUE LUPA 😔"*
🐟 Christian: *"Besok jangan sampai ketinggalan buku lagi."*

🌺 Kathrina: *"IYA PAK KETUA KELAS"*
🐟 Christian: *"Gue bukan ketua kelas."*
🌺 Kathrina: *"TAPI LO KETUA HIDUP GUE"*
🐟 Christian: *"Makin malam makin aneh."*
🌺 Kathrina: *"WKWKWKWK"*
🐟 Christian: *"Night, Kath."*

🌺 Kathrina: *"Good night, Chris 💗"*


Christian meletakkan ponselnya setelah percakapan itu berakhir. Dia tidak memikirkan pesan terakhir Kathrina lebih jauh. Besok, dia hanya perlu memastikan bahwa sahabatnya itu membawa buku fisika dan tidak kembali mengomel karena lupa mengerjakan tugas.

Sementara itu, di kamar yang berbeda, Kathrina kembali membuka percakapannya dengan Gito. Dua percakapan, dua orang yang berbeda. Dan dua perasaan yang belum benar-benar dipahami oleh siapa pun. Kathrina tahu bahwa Christian selalu ada dalam kesehariannya.

Dia tahu Christian akan mengingatkan hal-hal kecil. Dan akan mengomel ketika dia terlalu berisik, tetapi dia akan selalu ada.

Namun, semua itu sudah terlalu biasa untuk membuatnya berhenti dan berpikir. Perhatian Christian tidak pernah menjadi teka-teki yang harus dipecahkannya.

Sebaliknya, perhatian Gito selalu terasa seperti pertanyaan yang ingin dia jawab.

Apakah Gito mulai menyukainya?
Apakah Gito nyaman berbicara dengannya?
Apakah suatu hari nanti, pesan singkat itu akan berubah menjadi percakapan yang lebih panjang?

Kathrina tidak tahu. Tetapi, untuk sekarang, dia masih ingin menunggu.

Dan Christian? Dia sudah tertidur tanpa menyadari bahwa pertanyaan yang dilontarkan Zean sore tadi akan kembali muncul di antara percakapan-percakapan mereka suatu hari nanti.

*"Lo percaya nggak kalau cewek sama cowok tuh bisa berteman tanpa melibatkan perasaan?"*

Saat Zean melemparkan pertanyaan itu, Christian menjawab tanpa ragu. Dia percaya, tentu saja dia percaya.

Karena ada seseorang yang sudah bertahun-tahun menjadi sahabatnya, dan dia tidak pernah merasa perlu mempertanyakan kedekatan itu.

Setidaknya, belum.

Ada orang yang menunggu pesan dari seseorang yang disukainya.

Ada orang yang menunggu tanpa tahu apa yang sebenarnya sedang ditunggunya.

Dan ada pula orang yang tidak pernah merasa sedang menunggu apa pun, sampai suatu hari dia menyadari bahwa seseorang yang selalu ada ternyata tidak akan selalu tinggal.

Untuk sekarang, Kathrina masih menunggu Gito. Christian masih menganggap semuanya biasa.

Sementara Zean baru saja menanam sebuah pertanyaan yang mungkin akan tumbuh lebih besar daripada yang mereka bayangkan.
`
      },
      {title: "SEDIKIT PERHATIAN",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Terkadang, bukan perhatian besar yang membuat seseorang jatuh terlalu dalam. Cukup satu hal kecil dari orang yang tepat, lalu sisanya dikerjakan oleh harapan."


Selasa, 09.40 WIB.
Varellion International School.

Kathrina sedang menyalin catatan dari papan tulis ketika selembar kertas kecil mendarat di atas bukunya. Dia menoleh ke arah Marsha yang duduk di sebelahnya.

Marsha menggeleng, memberi isyarat bahwa bukan dia yang melemparnya.

Kathrina membuka lipatan kertas tersebut.

Tulisan tangan yang rapi menyambutnya.

*"Tin, nanti istirahat bisa bantu jelasin tugas sejarah yang kemarin? Ada bagian yang masih gue kurang paham."*

Kathrina membaca pesan itu dua kali. Lalu, matanya spontan mencari sosok yang duduk beberapa baris di depan.

Gito.

Laki-laki itu sedang memperhatikan penjelasan guru, seolah tidak pernah mengirimkan pesan apa pun.

Kathrina buru-buru menunduk untuk menyembunyikan senyumnya.

Marsha melirik kertas di tangannya. "Dari siapa?"

Kathrina menggeser kertas itu sedikit.bMarsha membaca tulisannya, lalu menatap sahabatnya. "Gito?"

Kathrina mengangguk kecil.

Marsha tersenyum tipis. "Oke. Nanti jangan lupa istirahat, ya. Kita juga harus makan."

"Iya, tahu."

"Dan jangan sampai kamu menghabiskan seluruh istirahat buat menjelaskan tugas."

Kathrina mengangkat wajahnya menoleh kearah Marsha. "Kenapa memangnya?"

"Enggak kenapa-kenapa. Aku cuma mengingatkan."

Kathrina kembali melihat tulisan di kertas itu. "Dia kan cuma minta bantuan."

"Iya, aku tahu."

"Berarti dia percaya sama gue."

Marsha terdiam sebentar. "Mungkin."

Jawaban itu terdengar biasa saja, tetapi Kathrina tidak terlalu memikirkannya.

Baginya, Gito mengingat dirinya ketika membutuhkan bantuan adalah sesuatu yang menyenangkan.

Apalagi, laki-laki itu tidak meminta bantuan kepada orang lain.

Dia meminta bantuan kepada Kathrina.

Dan untuk seseorang yang sedang jatuh cinta, perbedaan sekecil itu bisa terasa begitu berarti.

────────── ⋆｡°✩°｡⋆ ──────────

Jam istirahat.
Koridor lantai dua sekolah.

Kathrina baru saja keluar dari kelas ketika seseorang memanggil namanya.

"Kath." Gito berjalan menghampirinya sambil membawa buku catatan.

"Hai," jawab Kathrina, berusaha terdengar santai.

"Lo udah makan?" Pertanyaan sederhana itu membuat Kathrina sedikit terkejut.

"Belum. Kenapa?"

Gito menunjuk ke arah kantin. "Gue juga belum. Sekalian aja, yuk. Nanti sambil bahas tugasnya."

Kathrina membutuhkan waktu beberapa detik untuk menjawab. "Boleh!"

Gito mengangguk, lalu berjalan lebih dulu Kathrina segera menyusulnya. Di belakang mereka, Marsha yang baru keluar dari kelas menyaksikan kejadian itu bersama Indah.

Marsha tersenyum melihat Kathrina berjalan di samping Gito. "Atin pasti senang banget."

Indah tidak langsung menjawab. Dia memperhatikan bagaimana Kathrina berusaha mengikuti langkah Gito sambil terus mengajaknya berbicara.

Gito sesekali menanggapi, tetapi sebagian besar perhatiannya tertuju pada buku yang dibawanya. "Mudah-mudahan dia memang mau mengenal Kathrina lebih jauh," kata Indah akhirnya.

Marsha menoleh. "Kamu masih khawatir?"

"Aku bukan khawatir sama Gito. Aku khawatir Kathrina keburu menganggap ajakan makan ini sebagai sesuatu yang lebih besar."

Marsha menghela napas pelan. "Aku ngerti."

Mereka pun berjalan menyusul kedua temannya. Untuk saat ini, mereka hanya bisa melihat dan menunggu.

Karena tidak ada yang salah dengan dua orang yang makan bersama. Namun, ketika salah satunya mulai menaruh harapan, hal sederhana pun bisa memiliki arti yang berbeda.

────────── ⋆｡°✩°｡⋆ ──────────

Kantin sekolah.

"Jadi, bagian ini maksudnya apa?" tanya Gito sambil menunjuk catatan Kathrina.

Kathrina mendekatkan bukunya. "Yang ini tuh sebenarnya berkaitan sama materi sebelumnya. Jadi, lo harus lihat penjelasan yang di halaman sebelumnya dulu."

Gito mengikuti penjelasannya dengan saksama. Sesekali dia mengangguk, kemudian mencatat sesuatu di bukunya sendiri. "Oh, jadi begitu."

Kathrina tersenyum. "Iya. Makanya tadi gue bilang, lo jangan cuma baca rangkumannya."

Gito menutup buku catatannya. "Oke. Makasih, ya. Kalau nggak ada lo, mungkin gue masih bingung."

Kathrina terdiam sesaat. Lalu, senyumnya melebar. "Enggak apa-apa. Kalau ada yang nggak ngerti, tanya aja."

Gito mengangguk. "Siap."

Tidak lama pesanan mereka sampai. Gito mengambil nampan, lalu menggeser salah satu piring ke arah Kathrina. "Ini punya kamu, kan?"

Kathrina mengangguk. "Iya. Makasih."

Mereka mulai makan sambil membicarakan tugas dan beberapa hal lain tentang sekolah.

Bagi Gito, semuanya berjalan biasa saja.

Dia memang merasa Kathrina mudah diajak berdiskusi. Kathrina juga selalu bersedia membantu ketika dia kesulitan memahami pelajaran.

Bagi Kathrina, sebaliknya, makan bersama Gito terasa seperti sebuah kemajuan. Mereka tidak hanya membicarakan tugas.

Mereka juga sempat membahas guru yang terkenal galak, kegiatan sekolah minggu depan, dan pertandingan basket yang akan diadakan setelah ujian tengah semester.

Obrolan yang sebenarnya sederhana. Namun, Kathrina mengingat hampir semuanya.

Ketika bel masuk berbunyi, Gito berdiri sambil mengangkat nampannya. "Gue duluan, ya. Makasih buat makan sama bantuannya."

Kathrina mengangguk. "Iya. Sama-sama."

Gito berjalan meninggalkan kantin. Kathrina masih duduk selama beberapa detik, menatap piringnya yang hampir kosong.

Kemudian, dia segera mengambil ponselnya. Ada seseorang yang harus dia ceritakan tentang kejadian barusan.

Dan orang itu tentu saja Marsha dan Indah.

**_______Grup chat: girls after class 🌷________**
🌺 Kathrina: *"Guys, gue mau cerita"*
🌷 Marsha: *"Tentang Gito?"*
🌺 Kathrina: *"Kok lo tau 😭"*
🌿 Indah: *"Karena sejak tadi kamu senyum sendiri."*
🌺 Kathrina: *"Ih apaan sih wkwk"*
🌺 Kathrina: *"Tadi gue makan bareng Gito"*
🌷 Marsha: *"Ohh, gimana? Seru?"*

🌺 Kathrina: *"Seru bangettt"*
🌺 Kathrina: *"Dia ngajak gue duluan"*
🌺 Kathrina: *"Terus kita ngobrol lumayan lama"*
🌷 Marsha: *"Aku ikut senang kalau kamu senang, Tin 🤍"*
🌿 Indah: *"Ngobrolin apa?"*
🌺 Kathrina: *"Tugas, guru, acara sekolah, terus basket"*
🌿 Indah: *"Oh. Berarti memang ada obrolan selain tugas."*
🌺 Kathrina: *"KAN 😭💗"*

🌿 Indah: *"Aku belum bilang apa-apa."*
🌺 Kathrina: *"Tapi lo mikir gitu kan"*
🌿 Indah: *"Aku cuma bilang kalian ngobrol. Jangan menambahkan kesimpulan sendiri."*
🌷 Marsha: *"Indah 😭"*
🌿 Indah: *"Apa? Aku salah?"*
🌺 Kathrina: *"Enggak sih..."*
🌺 Kathrina: *"Tapi gue seneng aja hari ini"*

🌷 Marsha: *"Kalau begitu, nikmati aja dulu. Nggak perlu buru-buru menentukan artinya."*
🌺 Kathrina: *"Iyaaa 🤍"*
🌿 Indah: *"Setuju. Nikmati, tapi tetap lihat kenyataannya."*

🌺 Kathrina: *"Siap, bu guru 😔"*
🌿 Indah: *"Bagus. Sekarang kerjakan tugas berikutnya."*
🌺 Kathrina: *"LAH KOK JADI TUGAS"*
🌷 Marsha: *"WKWKWK 😭"*

Sementara itu dilapangan basket sekolah Christian tengah bermain bola basket bersama Zean, Justin dan Ollan.

"Chris, oper!"

Christian mengoper bola ke arah Justin yang berdiri di dekat ring. Justin menangkapnya, lalu mencoba melakukan tembakan. Bola memantul di tepi ring dan jatuh kembali ke lapangan.

Ollan langsung tertawa. "Latihan tiap minggu, hasilnya masih begitu."

Justin menoleh tajam. "Lo mau coba?"

"Enggak. Gue masih sayang harga diri."

Zean menggeleng melihat keduanya.

Sementara itu, Christian mengambil bola yang menggelinding ke dekat kakinya. "Kalau kalian udah selesai debat, lanjut nggak?"

Justin menunjuk Ollan. "Dia duluan yang mulai!"

"Anak kecil," gumam Ollan.

"LO-"

"Udah," potong Christian. "Gue mau pulang sebelum kalian bikin pertandingan sendiri."

Zean tertawa kecil.

Latihan sore itu berlangsung seperti biasanya. Mereka bermain, saling mengejek, lalu beristirahat sambil membicarakan rencana akhir pekan.

Sampai Zean tiba-tiba menoleh ke arah Christian. "Eh, Chris."

"Apa?"

"Kathrina tadi makan sama Gito, ya?"

Christian mengangguk sambil minum. "Katanya begitu."

"Lo tahu dari mana?"

"Dia cerita sama temennya tadi. Justin juga sempat ngomong."

Zean mengangguk pelan. "Oh."

Christian meliriknya. "Kenapa?"

"Enggak. Gue cuma penasaran."

"Penasaran apaan, sih?"

Zean memutar botol minumnya di antara kedua tangan. "Lo nggak pernah kepikiran kalau suatu hari Kathrina bakal punya pacar dan nggak bisa selalu bareng lo lagi?"

Christian mengernyit. "Ya, pasti kepikiran. Emangnya dia bakal jomblo seumur hidup?"

Zean tertawa. "Bukan begitu maksud gue."

"Terus?"

Zean memandangnya sebentar. "Kalau nanti dia punya pacar, kebiasaan kalian bakal berubah, kan? Dia mungkin lebih sering pergi sama pacarnya. Mungkin nggak bisa selalu berangkat sama lo. Mungkin juga nggak bakal cerita semua hal ke lo lagi."

Christian terdiam sebentar. Kemudian, dia mengangkat bahu. "Ya, wajar. Orang punya kehidupan masing-masing."

Zean mengangguk. "Benar juga."

Christian memasukkan botol minumnya ke dalam tas. "Kenapa sih lo belakangan suka nanya yang aneh-aneh?"

"Emang nggak boleh?"

"Boleh. Tapi aneh."

Zean tertawa kecil. "Oke, Pak Aditama."

Christian berjalan menuju ruang ganti tanpa memikirkan percakapan itu lebih jauh. Baginya, perubahan dalam sebuah pertemanan adalah hal yang wajar.

Orang bertambah dewasa. Kesibukan berubah, prioritas juga bisa berubah. Dia tidak punya alasan untuk menganggap kemungkinan Kathrina memiliki pacar sebagai sesuatu yang harus dikhawatirkan.

Namun, Zean masih duduk di bangku pinggir lapangan setelah Christian pergi. Ada sesuatu yang membuatnya ingin memahami cara berpikir sahabatnya itu. Bukan karena Christian menunjukkan tanda-tanda cemburu.

Justru karena Christian selalu menjawab pertanyaan tentang Kathrina dengan begitu santai. Seolah-olah tidak ada satu pun kemungkinan yang bisa mengubah cara dia memandang sahabatnya sendiri.

Zean belum tahu apakah itu memang sesederhana yang dikatakan Christian. Dan untuk sekarang, dia memilih tidak mendesaknya.

Beberapa pertanyaan memang lebih baik dibiarkan tinggal di kepala seseorang sampai orang itu menemukan jawabannya sendiri.

────────── ⋆｡°✩°｡⋆ ──────────

Pada malam harinya, Christian sedang duduk di meja belajarnya ketika ponselnya bergetar. Sebuah pesan dari Kathrina muncul.
🌺 Kathrina: *"Chris, besok lo berangkat jam berapa?"*
🐟 Christian: *"Jam biasa. Kenapa?"*

🌺 Kathrina: *"Gue mau berangkat lebih pagi"*
🐟 Christian: *"Tumben"*
🌺 Kathrina: *"Mau ke perpustakaan bentar"*
🐟 Christian: *"Ada tugas?"*
🌺 Kathrina: *"Enggak juga"*
🐟 Christian: *"Terus?"*
🌺 Kathrina: *"Pengen aja wkwk"*
🐟 Christian: *"Oke. Jam 06.10 gue jemput."*

🌺 Kathrina: *"Makasih, chris 🤍"*
🐟 Christian: *"Jangan telat."*
🌺 Kathrina: *"Iyaaa"*
Christian meletakkan ponselnya, lalu kembali mengerjakan tugas. Dia tidak bertanya lebih jauh tentang alasan Kathrina ingin datang lebih pagi. Mungkin sahabatnya itu memang ingin membaca buku. Mungkin ada tugas yang belum selesai. Atau mungkin dia hanya sedang ingin melakukan sesuatu sebelum kelas dimulai.

Apa pun alasannya, Christian tidak terlalu memikirkannya. Besok pagi, dia akan menjemput Kathrina seperti biasa.

Sementara itu, di kamar yang berbeda, Kathrina kembali membuka percakapannya dengan Gito. Tidak ada pesan baru.

Dia menatap layar selama beberapa detik sebelum akhirnya meletakkan ponselnya. Besok, dia akan berangkat lebih pagi. Mungkin dia akan bertemu Gito di perpustakaan. Mungkin mereka bisa mengobrol lagi. Mungkin ada kesempatan untuk mengenalnya lebih jauh.

Kathrina tersenyum kecil. Dia tahu Indah benar tentang satu hal: dia memang sering terlalu cepat berharap. Namun, untuk saat ini, dia belum sanggup berhenti.

Karena di antara semua kemungkinan yang ada, dia masih ingin percaya bahwa perasaan yang dia simpan mungkin suatu hari akan berbalas.

Bagi Gito, ajakan makan siang mungkin hanya hal sederhana.

Bagi Kathrina, itu adalah satu alasan lagi untuk berharap.

Bagi Indah, itu adalah sesuatu yang perlu diamati lebih jauh.

Dan bagi Christian, semua itu masih menjadi bagian biasa dari kehidupan sahabatnya.

Namun, Zean mulai bertanya-tanya.
Benarkah kedekatan selama bertahun-tahun tidak akan pernah mengubah apa pun?

Atau, mungkinkah ada perasaan yang terlalu akrab untuk dikenali oleh pemiliknya sendiri?
`,
      },
      {title: "BUKAN TIPE GUE",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
“Kadang, kita baru menyadari seseorang punya banyak hal menarik ketika orang lain mulai melihatnya dengan cara yang berbeda.”


Selasa, 06.17 WIB.
Rumah Kathrina Airine.

Pagi itu, Kathrina sudah duduk di ruang makan dengan seragam sekolah yang sudah rapi, rambut diikat setengah, dan sebuah buku sejarah terbuka di hadapannya.

Bukan karena mendadak rajin bukan juga karena dia tiba-tiba takut mendapat nilai jelek.

Ada alasan lain yang membuatnya rela bangun lebih pagi dari biasanya. Seseorang pernah bilang kalau perpustakaan sekolah cukup sepi sebelum bel masuk. Dan orang itu bernama Gito Mahendra.

Kathrina melirik ponselnya untuk kesekian kali. Tidak ada pesan baru. Percakapan terakhir mereka masih sama seperti semalam.
Gito: *"Makasih ya, Kath. Ngebantu banget."*
🌺 Kathrina: *"Santai ajaa."*
Gito: *"Oke."*

Hanya itu, dua kata dari Gito sudah cukup membuatnya senyum-senyum sendiri sebelum tidur, dan sekarang dia malah berharap bisa bertemu cowok itu pagi ini.

“Tin, sarapannya dimakan, bukan diliatin.”

Kathrina langsung mendongak. Mamanya berdiri di dekat meja sambil membawa segelas susu. “Iya, Ma.”

“Dari tadi senyum sendiri. Ada apa?”

“Nggak ada.”

“Dapat nilai bagus?”

“Belum ujian.”

“Terus?”

Kathrina mengambil sepotong roti dengan gerakan sedikit terlalu cepat. “Pokoknya nggak ada, deh.”

Mamanya menggeleng sambil tersenyum tipis. “Ya sudah. Yang penting jangan sampai telat sekolah gara-gara sibuk mikirin sesuatu.”

Kathrina nyaris tersedak. "Kok bisa tepat begitu, sih? Mama kayaknya cenayang"

Dia buru-buru menghabiskan sarapannya, memasukkan buku sejarah ke dalam tas, lalu berpamitan. Sebelum keluar rumah, dia sempat membuka ponsel sekali lagi. Masih tidak ada pesan dari Gito.

Kathrina mengembuskan napas pelan. Nggak apa-apa. Dia juga nggak harus mengirim pesan setiap pagi.

Lagian, kalau ketemu langsung, mungkin lebih menyenangkan. Setidaknya, itulah yang berusaha dia yakini.

Tidak berselang lama, dua bunyi klakson terdengar dari luar pagar. Kathrina langsung menyambar tasnya dan berlari keluar.

Christian Aditama sudah menunggu di atas motornya. Helm cadangan berada di tangan, sementara wajahnya menunjukkan ekspresi seseorang yang sebenarnya masih ingin tidur.

“Tumben,” katanya begitu Kathrina mendekat.

Kathrina mengernyit. “Tumben apanya?”

“Jam segini udah siap.”

“Emang biasanya gue telat?”

Christian menatapnya datar.

Kathrina menghela napas. “Oke, nggak usah dijawab.”

“Pinter.”

“Chris!”

Christian tertawa kecil, lalu menyerahkan helm kepadanya. “Pakai dulu. Kalau udah selesai marah-marah, baru kita berangkat.”

Kathrina mengambil helm itu sambil menggerutu. “Suatu hari nanti gue bakal berangkat sendiri.”

“Iya.”

“Serius, Chris.”

“Iya, Kath.”

“Jangan iya-iya doang!”

“Terus gue harus jawab apa? Amin?”

Kathrina mencubit lengan Christian pelan sebelum mengenakan helmnya. Christian tidak membalas. Dia hanya menunggu sampai Kathrina duduk dengan benar, lalu mulai menjalankan motornya.

Sepanjang perjalanan, Kathrina lebih banyak diam. Sesekali tangannya bergerak memeriksa ponsel di saku jaket.

Christian menyadarinya ketika mereka berhenti di lampu merah. “Lo nungguin pesan siapa?”

Kathrina langsung menoleh. “Nggak ada.”

“Oke.”

“Serius, nggak ada.”

“Iya.”

“Chris, jangan bikin gue kedengeran kayak orang yang lagi nungguin pesan seseorang, dong.”

Christian menoleh sekilas. “Lah, gue cuma nanya.”

Kathrina terdiam, benar juga.

Christian kembali menatap jalan ketika lampu berubah hijau. “Kalau ada yang mau lo tunggu, tunggu aja. Tapi jangan sampai lupa sarapan.”

Kathrina menatap punggungnya lalu mendengus kecil. “Bawel.”

“Gue belajar dari siapa, ya?”

“Christian Aditama!”

“Iya, Kathrina Airine?”

“Nyebelin banget!”

Christian tertawa, pagi itu tidak berbeda jauh dari pagi-pagi sebelumnya. Kathrina sedang memikirkan sesuatu, tetapi belum mau cerita.

Dan kalau Kathrina belum mau cerita, biasanya dia akan tetap mengoceh tentang hal-hal lain sampai akhirnya lupa sendiri.

Christian sudah hafal kebiasaan itu. Dia juga tahu betul Kathrina terkadang membutuhkan waktu untuk memahami perasaannya sendiri.

Jadi, dia tidak bertanya lebih jauh.

Lagipula, selama Kathrina masih duduk di belakang motornya dan masih punya tenaga untuk memarahinya setiap pagi, Christian tidak melihat ada sesuatu yang perlu dikhawatirkan.


07.02 WIB.
Perpustakaan Sekolah.

Kathrina memilih meja dekat jendela, mengeluarkan buku sejarah, lalu mulai membaca ulang catatannya.

Lima menit berlalu. Sepuluh menit. Lima belas menit.

Dia mulai merasa sedikit konyol karena terus-menerus melirik pintu masuk.

“Fokus, Kathrina,” gumamnya.

Dia menunduk, mencoba membaca paragraf tentang pergerakan nasional. Baru dua baris, matanya kembali melirik pintu. Lalu seseorang muncul. Gito.

Cowok itu berjalan masuk dengan tas selempang di bahu dan ponsel di tangan. Begitu melihat Kathrina, langkahnya melambat. “Eh, Kath.”

Kathrina segera mengangkat wajah. “Hai!”

Nada suaranya terlalu bersemangat. Dia langsung berdeham, kemudian berusaha memperbaikinya. “Maksud gue, hai. Lo datang pagi juga?”

Gito menarik kursi di seberangnya. “Iya. Gue mau nanya sesuatu.”

Kathrina menahan senyum. “Tentang apa?”

“Sejarah yang kemarin. Gue masih bingung di bagian sebab-akibatnya.”

“Oh, yang itu!” Kathrina membuka bukunya dengan antusias, lalu mulai menjelaskan bagian yang ditanyakan Gito. Dia menjelaskan dengan sabar, sesekali menggambar panah kecil di kertas agar lebih mudah dipahami.

Gito memperhatikan sambil mengangguk beberapa kali. “Jadi, yang ini penyebabnya, terus yang itu dampaknya?” tanyanya.

“Nah, iya. Akhirnya ngerti juga lo.”

Gito terkekeh. “Emang gue sebodoh itu?”

“Nggak. Cuma kadang-kadang aja.”

“Jahat.”

“Bercanda!”

Untuk beberapa menit berikutnya, mereka membicarakan pelajaran, guru yang memberi tugas terlalu banyak, dan ulangan yang akan datang.

Percakapan mereka berjalan ringan.

Tidak ada pembicaraan istimewa. Tidak ada pengakuan tersembunyi. Tidak ada momen dramatis seperti yang kadang Kathrina bayangkan sebelum tidur.

Hanya dua anak sekolah yang sedang membahas tugas. Namun, ketika Gito akhirnya menutup bukunya, Kathrina merasa pagi itu tidak sia-sia.

“Gue ngerti sekarang,” kata Gito. “Makasih, ya.”

Kathrina mengangguk. “Santai aja.”

Gito melirik jam di ponselnya. “Gue ke kelas duluan. Mau ketemu Daniel sebelum bel.”

“Oh, iya. Sana.”

“See you, Kath.”

“See you!”

Gito pergi setelah mengangkat tangan kecil sebagai pamit. Kathrina memperhatikannya sampai menghilang di balik pintu.

Kemudian dia menunduk, menatap catatan sejarahnya, dan tersenyum sendiri.

Pagi yang menyenangkan.

Walaupun Gito datang karena ingin bertanya tentang tugas. Walaupun mereka hanya mengobrol sebentar.

Setidaknya, dia punya kesempatan untuk menghabiskan waktu bersama cowok yang disukainya.

Dan mungkin, pikir Kathrina, kedekatan memang bisa dimulai dari hal-hal sederhana. Dia belum tahu apakah Gito memikirkan hal yang sama. Untuk sekarang, dia memilih menikmati perasaan senangnya terlebih dahulu.

────────── ⋆｡°✩°｡⋆ ──────────

07.25 WIB.
Koridor Lantai Dua, Kathrina yang sudah selesai meninggalkan perpustakaan, kini dia berjalan dikoridor sekolah sendirian, tidak lama terdengar suara yang memanggilnya.

“Tin!”

Kathrina menoleh dan mendapati Marsha melambaikan tangan dari dekat papan pengumuman. Indah berdiri di sampingnya sambil membaca jadwal pelajaran.

Kathrina menghampiri mereka. “Kenapa?”

“Dari mana?” tanya Marsha.

“Perpus.”

Indah mengangkat wajah. “Belum bel udah ke perpustakaan?”

“Emang kenapa? Gue nggak boleh rajin?”

“Boleh,” jawab Indah. “Cuma biasanya kalau lo rajin mendadak, ada penyebabnya.”

Kathrina langsung menunjuknya. “Jangan mulai, Indah.”

Marsha mendekat dengan senyum penuh arti. “Ketemu Gito?”

Kathrina terdiam sepersekian detik.

Marsha langsung menepuk lengannya. “NAH, KAN!”

“Marsha, pelan-pelan! Satu sekolah nggak perlu tahu!”

“Berarti beneran ketemu?”

“Iya, iya!”

Marsha mengatupkan kedua tangannya di depan dada. “Terus gimana? Dia nyapa lo? Kalian ngobrol? Dia senyum? Dia nanya kabar? Dia—”

“Sha, napas,” potong Indah.

Marsha menarik napas panjang. “Oke. Lanjut.”

Kathrina tertawa, lalu menceritakan pertemuannya dengan Gito. Tentang tugas sejarah, obrolan singkat mereka, dan ucapan terima kasih yang diberikan cowok itu sebelum pergi.

Marsha mendengarkan dengan antusias. Indah juga mendengarkan, meskipun ekspresinya lebih sulit dibaca.

“Ya udah, bagus, dong,” kata Marsha setelah Kathrina selesai bercerita. “Setidaknya kalian makin sering ngobrol.”

Kathrina mengangguk. “Iya, kan?”

“Tapi,” sela Indah, “lo tetap harus ingat kalau dia datang buat nanya tugas.”

Senyum Kathrina sedikit memudar. “Gue tahu, Indah.”

“Gue bukan bilang dia nggak mungkin suka sama lo. Gue cuma bilang kita belum tahu.”

Marsha melirik Indah, lalu menepuk bahu Kathrina. “Intinya, nikmatin aja. Nggak perlu buru-buru menyimpulkan apa-apa.”

Kathrina terdiam sebentar sebelum mengangguk. “Oke.”

Indah tidak melanjutkan nasihatnya.

Dia tahu Kathrina bukan orang yang bisa dipaksa berhenti menyukai seseorang hanya karena diberi penjelasan yang masuk akal.

Apalagi kalau orang itu sesekali memberikan perhatian kecil yang membuat Kathrina kembali berharap.

Mereka pun berjalan menuju kelas bersama.

Namun, sebelum sampai di pintu, Marsha tiba-tiba menyenggol lengan Kathrina. “Eh, Tin.”

“Apa lagi?”

“Gue baru kepikiran sesuatu.”

“Kalau soal Gito, gue nggak mau jawab.”

“Bukan soal Gito.”

Kathrina menoleh, Marsha memandangnya dengan ekspresi yang terlalu serius untuk dipercaya. “Tin, dilihat-lihat si Christian cakep juga. Buat gue boleh?”

Hening.

Kathrina berhenti berjalan. Indah perlahan menoleh ke arah Marsha. Marsha sendiri masih memasang wajah polos, seolah baru saja bertanya apakah kantin menjual es teh.

“...Hah?” Kathrina akhirnya bersuara.

Marsha mengulang dengan santai, “Christian. Sahabat lo. Yang tadi nganterin lo. Gue baru sadar aja.”

“Marsha!”

“Apaan? Gue cuma ngomong jujur.”

“Jujur apanya?!”

“Ya, menurut gue dia cakep.”

Kathrina memandang Marsha seperti baru mengetahui bahwa sahabatnya selama ini menyimpan rahasia negara.

Indah mengembuskan napas. “Pagi-pagi begini gue udah tahu kenapa umur gue terasa lebih pendek.”

Marsha tertawa. “Lah, serius! Selama ini gue nggak pernah terlalu merhatiin. Tapi tadi pas dia lewat depan kelas, gue baru sadar kalau Christian itu—”

“Jangan diterusin,” potong Kathrina cepat.

Marsha mengangkat alis. “Kenapa?”

“Nggak kenapa-kenapa.”

“Terus kenapa nggak boleh diterusin?”

“Karena... karena lo berisik!”

“Lah, dari dulu gue berisik. Baru sekarang protes?”

Kathrina membuka mulut, lalu menutupnya lagi. Dia sendiri tidak tahu kenapa reaksinya jadi seperti itu.

Christian memang sahabatnya dan Marsha memang bebas menyukai siapa pun. Lagi pula, Marsha baru saja bilang Christian cakep. Bukan berarti dia benar-benar jatuh cinta kepada cowok itu.

Tidak ada yang perlu dipermasalahkan. Seharusnya. Namun sayangnya, sebelum Kathrina sempat menyusun jawaban, dua orang muncul dari ujung koridor.

Zean dan Ollan.

Keduanya baru kembali dari kantin dengan minuman di tangan ketika menangkap potongan percakapan mereka.

Zean langsung berhenti.

“Wadoh, jangan sama dia!” serunya sambil menunjuk Christian yang kebetulan sedang berjalan beberapa meter di belakang mereka. “Tuh orang sejenis kulkas berjalan. Kalo sama aak aja, mau nggak neng?”

Marsha spontan menoleh.

Kathrina memejamkan mata. “Ya ampun. Kenapa orang-orang ini munculnya selalu pas gue lagi malu?”

Ollan menatap Zean dari atas sampai bawah. Kemudian, dengan gerakan dramatis, dia menarik Zean ke belakang tubuhnya. “Geser, lo.”

“Lah, kenapa gue digeser?”

Ollan tidak menjawab.

Dia menyugar rambutnya sendiri, merapikan kerah seragam, lalu memasang senyum percaya diri ke arah Marsha. “Atau... mau sama abang Ollan aja?”

Hening dua detik.

Lalu Marsha tertawa begitu keras sampai harus berpegangan pada bahu Kathrina. “ABANG OLLAN?!”

Ollan mengangguk mantap. “Betul. Abang Ollan.”

“Kenapa tiba-tiba jadi abang-abangan?!”

“Karena gue punya jiwa kepemimpinan.”

Zean langsung menyembulkan kepala dari balik bahu Ollan. “Jiwa kepemimpinan apaan? Lo aja kemarin minta gue bukain tutup botol.”

“Itu namanya kerja sama tim.”

“Lo nggak bisa buka sendiri!”

“Gue sedang menguji solidaritas pertemanan.”

Indah menatap keduanya tanpa ekspresi. “Gue mau pindah sekolah.”

Kathrina langsung tertawa.

Marsha masih memegangi perutnya. “Ya ampun, Ollan. Gue belum juga bilang mau sama Christian, kenapa lo udah ikut daftar?”

Ollan menepuk dadanya. “Persaingan itu harus dimulai sebelum terlambat.”

Zean mengangguk serius. “Betul. Kalau menunggu kepastian, nanti keburu diambil orang.”

“Zean, lo ngomong kayak pakar percintaan,” kata Indah.

“Terima kasih.”

“Itu bukan pujian.”

“Oh.”

Ollan kembali menyugar rambutnya. “Jadi, Sha? Gimana? Abang Ollan masuk kriteria?”

Marsha menyipitkan mata, berpura-pura menilai penampilannya. “Hmm.”

Ollan langsung menegakkan badan, Zean ikut menahan napas. Marsha akhirnya mengangguk kecil. “Masuk.”

Ollan tersenyum lebar. “Tuh, kan!”

“Masuk daftar orang yang perlu gue hindari.”

Senyum Ollan langsung lenyap. Zean tertawa terbahak sampai hampir menumpahkan minumannya. “ANJIR, LAN! LO DITOLAK SEBELUM PENDAFTARAN DIBUKA!”

Ollan menatap Marsha dengan ekspresi terluka. “Gue menerima keputusan ini dengan lapang dada.”

“Bagus,” jawab Marsha.

“Tapi boleh minta kesempatan kedua?”

“Nggak.”

“Ketiga?”

“Ollan.”

Di tengah keributan itu, Christian akhirnya tiba di dekat mereka. Dia memandang Zean yang masih tertawa, Ollan yang pura-pura patah hati, dan tiga cewek yang terlihat seperti baru selesai menonton pertunjukan komedi gratis. Christian mengerutkan kening. “Apaan?”

Zean langsung menunjuk Ollan. “Dia baru ditolak, Chris.”

“Terus?”

“Kasih semangat, kek.”

Christian memandang Ollan sebentar. Lalu menjawab datar, “Turut berduka cita.”

Marsha kembali tertawa. Ollan memegang dadanya. “Chris, lo nggak punya empati?”

“Gue teman lo!”

“Gue tahu. Makanya gue nggak ketawa.”

Zean langsung menunjuk wajah Christian. “BOHONG! DARI TADI MULUT LO NAIK SEBELAH!”

Christian mengusap sudut bibirnya. “Perasaan lo aja.”

Kathrina yang berdiri di samping Marsha tidak bisa menahan tawa. Christian meliriknya. “Lo juga kenapa?”

“Nggak kenapa-kenapa!”

“Terus ketawa?”

“Emang orang ketawa harus kenapa-kenapa?”

Christian terdiam sebentar. “Ya nggak juga.” Dia kemudian mengalihkan pandangan kepada Zean dan Ollan. “Udah, sana. Bel bentar lagi.”

Zean mengangkat kedua tangan. “Siap, Bos Kulkas!”

“Zean.”

Zean dan Ollan akhirnya berjalan menjauh sambil masih berdebat tentang siapa yang lebih layak menjadi pilihan Marsha. Sebelum benar-benar pergi, Ollan sempat berbalik dan mengacungkan dua jari kepada Marsha. “Abang Ollan tidak menyerah!”

Marsha melambaikan tangan dengan senyum lebar. “Semoga cepat sadar!”

Ollan memegang dada lagi Zean kembali tertawa. Dan koridor yang semula tenang berubah ramai oleh suara mereka.

────────── ⋆｡°✩°｡⋆ ──────────

Pelajaran pertama dimulai dengan cukup tenang. Setidaknya, sampai Justin mengirim pesan ke grup chat mereka.

────────── ⋆｡°✩°｡⋆ ──────────
Group Chat — manusia-manusia tidak tenang
────────── ⋆｡°✩°｡⋆ ──────────
🐟 Christian: *"Kalian udah masuk kelas belum?"*
🎮 Justin: *"Udah dong"*
🦖 Ollan: *"Gue masih berjuang menghadapi penolakan"*
🦊 Zean: *"Turut berduka cita untuk saudara kita"*
🐟 Christian: *"Lo ditolak siapa lagi?"*
🦖 Ollan: *"Marsha"*

🎮 Justin: *"HAH?????"*
🦖 Ollan: *"Jangan kaget gitu napa"*
🦊 Zean: *"Dia bahkan belum nembak udah ditolak"*
🎮 Justin: *"OLLAN ANJIR 😭"*
🦖 Ollan: *"Gue cuma menawarkan diri"*
🐟 Christian: *"Nggak ada yang nanya"*
🦖 Ollan: *"Chris, lo seharusnya mendukung gue"*
🐟 Christian: *"Gue dukung lo untuk diam"*

🦊 Zean: *"Kulkas berjalan kembali berulah"*
🐟 Christian: *"Zean, belajar."*
🦊 Zean: *"Iya, Ayah."*

Christian mengunci ponselnya sebelum guru masuk. Di seberang ruangan, Kathrina sedang berusaha fokus mencatat penjelasan guru. Marsha yang duduk di sampingnya masih sesekali tersenyum sendiri setiap mengingat kejadian tadi.

Kathrina menyenggol lengannya. “Sha, serius deh. Lo beneran tertarik sama Christian?”

Marsha menoleh kemudian dia mengangkat bahu. “Belum tahu.”

“Lah?”

“Ya, gue baru kepikiran tadi. Selama ini kita sering ketemu, tapi gue nggak pernah benar-benar merhatiin dia. Pas gue pikir-pikir, dia emang lumayan.”

Kathrina menunduk, pura-pura merapikan buku. “Lumayan doang?”

Marsha menahan senyum. “Kenapa? Harus lebih dari lumayan?”

“Bukan begitu!”

“Terus?”

“Nggak ada!”

Marsha menatap Kathrina beberapa saat sebelum akhirnya terkekeh. “Tenang, Tin. Gue belum jatuh cinta sama sahabat lo.”

Kathrina langsung mendongak. “Gue juga nggak bilang begitu!”

“Gue tahu.”

“Ya udah!”

Marsha kembali menghadap papan tulis, tetapi senyum jahilnya belum hilang. Kathrina mencoba mengikuti pelajaran.

Namun, untuk beberapa alasan yang tidak bisa dijelaskan, kalimat Marsha tadi terus terngiang di kepalanya.

*Dilihat-lihat si Christian cakep juga.*

Dia melirik Christian yang duduk beberapa baris di depan. Cowok itu sedang menopang dagu dengan satu tangan, sementara tangan lainnya mencatat sesuatu di buku. Wajahnya terlihat biasa saja, tanpa ekspresi berlebihan. Ketika guru mengajukan pertanyaan, Christian menjawab singkat, lalu kembali mencatat.

Tidak ada yang istimewa.

Setidaknya, menurut Kathrina.

Dia sudah melihat wajah itu hampir setiap hari selama bertahun-tahun. Wajah yang sama ketika Christian mengantarnya sekolah. Wajah yang sama ketika Christian mengeluh karena dia terlalu berisik. Wajah yang sama ketika Christian menyodorkan makanan tanpa bertanya apakah dia mau.

Jadi, kenapa harus terasa berbeda hanya karena Marsha mengomentarinya? Kathrina segera memalingkan wajah. Tidak masuk akal.

Dia kembali menatap papan tulis dan berusaha memahami penjelasan guru. Sayangnya, ketika Christian tiba-tiba menoleh untuk meminjam penghapus kepada teman di belakangnya, Kathrina malah buru-buru menunduk. Padahal, Christian bahkan tidak melihat ke arahnya.

“Tin,” bisik Marsha.

“Apa?”

“Lo kenapa?”

“Nggak kenapa-kenapa.”

Marsha menyipitkan mata. “Yakin?”

“Marsha, gue mau belajar.”

“Oke, Bu Guru.”

Kathrina mengembuskan napas.

Hari ini benar-benar melelahkan.

Dan ini bahkan belum jam istirahat kedua.

────────── ⋆｡°✩°｡⋆ ──────────

12.15 WIB.
Kantin Sekolah.

Jam istirahat siang membuat kantin kembali ramai. Kathrina sedang mengantre makanan bersama Marsha dan Indah ketika ponselnya bergetar. Nama Gito muncul di layar.

Gito: *"Tin, tugas sejarah yang kemarin masih ada catatannya nggak?"*
Kathrina langsung tersenyum.
🌺 Kathrina: *"Ada. Kenapa?"*
Gito: *"Boleh kirim? Gue mau cek lagi buat persiapan ulangan."*
🌺 Kathrina:  *"Boleh banget. Nanti gue kirim, ya."*
Gito: *"Oke, makasih."*
Kathrina menatap layar beberapa detik sebelum memasukkan ponselnya kembali ke saku.

Marsha yang berdiri di belakangnya langsung menyenggol bahunya. “Gito?”

Kathrina menoleh cepat. “Kok tahu?”

“Karena senyum lo berubah.”

Indah menghela napas. “Ciri-ciri orang yang sedang jatuh cinta memang kadang menyebalkan. Ada bego-bego nya gitu.”

“Dah!”

“Apa? Gue cuma mengamati.”

Kathrina tertawa kecil, lalu mengambil makanannya ketika tiba giliran mereka. Mereka memilih meja di dekat jendela. Baru saja duduk, Marsha kembali membuka pembicaraan yang tadi sempat tertunda. “Tin.”

“Apa lagi?”

“Gue mau nanya sesuatu.”

“Kalau tentang Christian, gue nggak mau jawab.”

Marsha langsung tertawa. “Lah, kok tahu?”

“Karena dari tadi lo cuma ngomongin itu!”

“Oke, oke. Tapi serius, ya. Menurut lo, Christian pernah suka sama seseorang nggak?”

Kathrina mengerutkan kening. “Pernah, kali. Emang dia nggak boleh suka sama orang?”

“Ya bukan begitu. Maksud gue, dia pernah cerita nggak?”

Kathrina berpikir sebentar. “Kayaknya nggak pernah.”

“Serius?”

“Iya. Paling kalau kita bahas orang yang lagi naksir seseorang, dia cuma ikut komentar. Nggak pernah cerita soal dirinya sendiri.”

Marsha mengangguk pelan. “Hmm. Berarti dia tipe yang susah ditebak, ya.”

“Biasa aja, kali. Dia emang nggak suka cerita banyak.”

“Lo tahu banget.”

Kathrina mengangkat bahu. “Ya iyalah. Dia sahabat gue.”

Jawaban itu keluar begitu saja, ringan, spontan, tanpa perlu dipikirkan.

Marsha memperhatikannya sebentar, lalu tersenyum kecil. “Oke, Bu Sahabat.”

Kathrina melemparkan tisu ke arahnya. “Berisik!”

Mereka kembali makan.

Namun, beberapa meja dari sana, Christian sedang duduk bersama Justin, Zean, dan Ollan. Dia sama sekali tidak tahu namanya sedang dibicarakan lagi.

Yang dia tahu, Ollan masih mengeluh karena Marsha menolak tawaran menjadi abang-abangan.

“Gue tuh sebenarnya punya pesona,” kata Ollan sambil menusuk sosis di piringnya.

Justin mengangguk dengan wajah serius. “Pesona apa?”

“Pesona yang belum ditemukan.”

Zean menepuk bahunya. “Semoga suatu hari nanti ada yang menemukan.”

“Terima kasih, Zean.”

“Di museum.”

Justin langsung terbahak Ollan meletakkan garpunya. “Gue pindah tongkrongan.”

Christian mengunyah makanannya dengan tenang. “Silakan.”

Ollan menoleh tajam. “Lo bahkan nggak berusaha menahan gue?”

“Harus?”

“Teman macam apa lo?”

“Teman yang lapar.”

Christian kembali makan, tidak terpengaruh oleh protes Ollan. Zean memperhatikannya beberapa saat, lalu melirik ke arah meja Kathrina. “Chris.”

“Hm?”

“Lo sadar nggak, Marsha tadi nanya-nanya soal lo?”

Christian mengangkat wajah. “Kenapa?”

Zean mengangkat bahu. “Ya, mungkin tertarik.”

Christian terdiam sebentar, lalu kembali menunduk. “Oh.”

Justin mengerutkan kening. “Cuma oh?”

“Terus gue harus jawab apa?”

“Minimal kaget kek!”

“Buat apa?”

Zean menyandarkan punggung ke kursi. “Lo nggak penasaran?”

Christian menggeleng. “Kalau dia mau ngomong sesuatu, ya ngomong aja. Kalau nggak, ya udah.”

“Kalau dia beneran suka sama lo?”

Christian berpikir sejenak. “Ya gue dengerin dulu.”

Justin memukul meja pelan. “BUSYET, DINGIN BANGET!”

Christian menatapnya datar. “Gue harus langsung bikin pengumuman satu sekolah?”

Ollan mengangkat tangan. “Kalau perlu, gue yang bikin posternya.”

“Nggak perlu.”

Zean tertawa kecil, tetapi dia tidak melanjutkan godaannya. Dia sudah cukup mengenal Christian untuk tahu bahwa cowok itu memang jarang memikirkan hal-hal semacam ini.

Bukan karena Christian tidak punya perasaan, melainkan karena dia tidak pernah menganggap hubungan pertemanan sebagai sesuatu yang harus segera diberi nama lain.

Buat Christian, dekat ya dekat, teman ya teman. Dan tidak semua hal harus menjadi rumit. Setidaknya, itulah yang selalu dia yakini.


Jam sudah menunjukkan pukul 15:10 Bel pulang sudah berbunyi sejak sepuluh menit lalu. Kathrina berdiri di dekat gerbang samping sambil mengetik pesan kepada Marsha. Indah sudah dijemput lebih dulu, sedangkan Marsha masih menunggu kakaknya yang terjebak kemacetan.

Christian muncul dari arah gedung olahraga dengan tas tersampir di bahu. “Belum pulang?”

Kathrina menggeleng. “Nunggu lo.”

Christian mengangkat alis. “Tumben jujur.”

“Lah, biasanya gue bohong?”

“Kadang.”

Kathrina mendengus. Christian menyerahkan sebotol air mineral yang masih dingin. “Nih.”

Kathrina menerimanya dengan bingung. “Buat apa?”

“Lo tadi bilang haus.”

“Oh.” Kathrina menatap botol itu sebentar sebelum tersenyum. “Makasih, Chris.”

Christian mengangguk, lalu mengambil helm dari motornya. “Udah? Pulang, yuk. Gue lapar.”

“Lo tuh kalau nggak lapar, ngantuk. Kalau nggak ngantuk, lapar.”

“Terus?”

“Ya nggak apa-apa. Gue cuma heran.”

“Daripada heran, mending naik.”

Kathrina tertawa dan mengenakan helmnya. Sebelum mereka berangkat, Marsha tiba-tiba muncul dari arah gerbang dengan napas sedikit terengah. “Tin!”

Kathrina menoleh. “Kenapa?”

Marsha mendekat, lalu melirik Christian yang sedang memeriksa motornya. “Besok gue duduk sebelah lo lagi, ya.”

Kathrina mengerutkan kening. “Ya emang biasanya lo duduk sebelah gue.”

“Iya, cuma memastikan.”

“Kenapa sih?”

Marsha tersenyum lebar. “Nggak apa-apa. Salam buat Christian, ya!”

Christian yang mendengar namanya disebut langsung menoleh. “Kenapa sama gue?”

“Nggak ada!” jawab Marsha cepat. Kemudian dia melambaikan tangan dan berlari kecil menuju gerbang.

Kathrina memandang punggung sahabatnya dengan curiga. Lalu menoleh kepada Christian. “Lo nggak usah dipikirin. Dia emang begitu.”

Christian mengangguk. “Gue juga nggak mikirin.”

“Bagus.”

“Kenapa? Lo takut gue mikirin?”

Kathrina langsung menepuk bahunya. “Chris!”

Christian tertawa, lalu menyodorkan helmnya. “Udah, ayo pulang.”

Kathrina naik ke motor sambil masih mengomel kecil. Christian hanya menggeleng, menyalakan mesin, dan membawa mereka keluar dari area sekolah.

Seperti biasa tidak ada yang berubah. Setidaknya, bagi Christian.

Pada malam harinya Kathrina tengah fokus melihat Hp-nya. Dia sedang mengobrol dengan teman-temannya.
**_______Grup chat: girls after class 🌷________**
🌺 Kathrina: *"Guys, gue baru sadar sesuatu."*
🌷 Marsha: *"Apa tuh?"*
🌿 Indah: *"Semoga bukan tentang tugas tambahan."*
🌺 Kathrina: *"Bukan 😭"*
🌷 Marsha: *"Tentang Christian?"*
🌺 Kathrina: *"MARSHA KOK LO LANGSUNG NEBAK ITU SIH"*

🌷 Marsha: *"WKWKWK berarti gue bener"*
🌿 Indah: *"Ada apa dengan Christian?"*
🌺 Kathrina: *"Nggak ada apa-apa. Gue cuma mau bilang jangan aneh-aneh sama dia, ya."*
🌷 Marsha: *"HAHAHAHAHA"*
🌷 Marsha: *"TIN, GUE BARU BILANG DIA CAKEP 😭"*
🌿 Indah: *"Kathrina, dia bukan barang milik lo yang perlu dijaga."*
🌺 Kathrina: *"GUE TAU 😭"*

🌿 Indah: *"Terus?"*
🌺 Kathrina: *"Ya... aneh aja kalau kalian tiba-tiba ngomongin dia terus."*
🌷 Marsha: *"Oke, oke. Gue nggak akan ganggu sahabat kesayangan lo."*
🌺 Kathrina: *"DIA BUKAN KESAYANGAN GUE."*
🌿 Indah: *"Capslock lagi."*
🌺 Kathrina: *"Maaf."*
🌷 Marsha: *"Santai, Tin. Gue cuma bercanda. Belum tentu juga gue beneran tertarik sama Christian."*

🌺 Kathrina: *"Iya, gue tahu."*
🌷 Marsha: *"Tapi kalau suatu hari gue beneran suka, lo bakal dukung gue, kan?"*

Kathrina membaca pesan itu cukup lama.

Jarinya sempat bergerak di atas papan ketik, tetapi dia belum langsung menjawab. Dia tidak punya alasan untuk melarang Marsha menyukai Christian.

Christian sahabatnya, memang. Namun, Christian bukan miliknya dan selama ini, Kathrina sendiri sedang menyukai orang lain.

Jadi, seharusnya tidak ada masalah.

🌺 Kathrina: *"Kalau lo beneran suka sama dia, ya gue dukung."*
🌷 Marsha: *"Oke, deal 🤝"*
🌿 Indah: *"Kalian berdua jangan bikin gue pusing."*
🌺 Kathrina: *"HAHAHAHAHA"*
🌷 Marsha: *"Besok gue bawain lo cokelat, Dah."*
🌿 Indah: *"Kenapa gue?"*
🌷 Marsha: *"Biar lo nggak pindah sekolah."*
🌿 Indah: *"Pertimbangan yang masuk akal."*

Kathrina tersenyum membaca percakapan mereka. Obrolan kemudian beralih ke tugas bahasa Inggris dan rencana akhir pekan. Semua kembali seperti biasa.

Namun, setelah keluar dari grup chat, Kathrina tidak langsung menutup ponselnya.

Dia membuka percakapan dengan Christian.
🐟 Christian: *"Besok jangan lupa bawa buku fisika gue."*
🌺 Kathrina: *"Iya, Pak. Tenang aja."*
🐟 Christian: *"Kemarin juga bilang begitu."*
🌺 Kathrina: *"Kali ini beneran 😭"*

🐟 Christian: *"Oke. Tidur sana. Besok gue jemput jam biasa."*
🌺 Kathrina: *"Siap, Bos."*
🌺 Kathrina: *"Makasih ya, Chris. Hari ini juga."*
🐟 Christian: *"Buat?"*
🌺 Kathrina: *"Ya... semuanya aja."*
🐟 Christian: *"Lo kenapa? Habis minum obat?"*
🌺 Kathrina: *"CHRISTIAN ADHITAMA 😭"*
🐟 Christian: *"Nah, kan. Masih sehat."*

Kathrina tertawa sendiri di atas tempat tidur. Kadang, Christian memang menyebalkan. Tapi dia juga orang yang selalu ada dalam hal-hal kecil yang bahkan tidak pernah Kathrina minta.

Dan mungkin karena itu, Kathrina tidak pernah merasa perlu memikirkan seperti apa hidupnya jika Christian tidak ada.

Dia sudah terlalu terbiasa.

Terlalu nyaman, terlalu yakin bahwa besok pagi, cowok itu akan kembali menunggunya di depan rumah.

Sementara itu, di rumahnya sendiri, Christian meletakkan ponsel di atas meja belajar dan kembali mengerjakan tugas.

Pesan Kathrina tadi tidak meninggalkan pikiran aneh apa pun di kepalanya. Dia hanya merasa Kathrina sedikit lebih banyak bicara malam ini. Seperti biasa.

Lalu Christian melanjutkan pekerjaannya, sama sekali tidak tahu bahwa sebuah percakapan singkat di koridor sekolah tadi telah membuat Kathrina memikirkan persahabatan mereka dengan cara yang sedikit berbeda.

Bukan karena dia mulai menyadari sesuatu. Melainkan karena, untuk pertama kalinya, seseorang bertanya apakah Christian boleh disukai orang lain.

Dan Kathrina ternyata membutuhkan waktu lebih lama dari yang dia kira untuk menjawabnya.

Di antara candaan Marsha, keisengan Zean dan Ollan, serta perhatian kecil yang sudah terasa biasa, tidak ada satu pun dari mereka yang benar-benar tahu apa yang sedang tumbuh diam-diam. Kathrina masih menunggu Gito.

Christian masih menganggap Kathrina sebagai sahabat yang selalu bisa dia temui setiap hari.

Dan Marsha? Marsha sendiri belum tahu apakah ucapannya tadi hanya candaan atau justru awal dari sesuatu yang baru.

Namun, satu hal mulai terasa jelas: terkadang, kita terlalu sibuk memandang seseorang yang kita sukai sampai lupa bahwa orang-orang di sekitar kita juga punya cerita yang belum selesai.
`},
      {title: "HAL KECIL YANG TERBIASA",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Barangkali, perhatian yang paling tulus adalah perhatian yang tidak pernah merasa perlu untuk dipamerkan. Ia datang begitu saja, bahkan ketika orang yang menerimanya tidak pernah menyadari betapa berharganya hal itu."


Rabu pagi, Christian baru saja selesai memakai jam tangan ketika ponselnya bergetar berkali-kali di atas meja belajar.

Awalnya, dia membiarkannya. Sampai suara notifikasi yang beruntun membuatnya menoleh dengan ekspresi tidak senang.

────────── ⋆｡°✩°｡⋆ ──────────
Group Chat — manusia-manusia tidak tenang
────────── ⋆｡°✩°｡⋆ ──────────
⚽ Justin: *"WOI BANGUN SEMUA"*
⚽ Justin: *"JANGAN ADA YANG NGILANG PAGI INI"*
🦊 Zean: *"Jam berapa ini, Justin?"*
🦖 Ollan: *"Jam untuk menghargai waktu tidur."*
⚽ Justin: *"KALIAN BISA SERIUS NGGAK SIH"*
⚽ Justin: *"Coach minta kita kumpul lebih awal. Ada perubahan jadwal latihan buat persiapan pertandingan persahabatan minggu depan."*

🦊 Zean: *"Bukannya latihan sore?"*
⚽ Justin: *"Iya, tapi kita disuruh briefing pagi dulu sebelum kelas."*
🦖 Ollan: *"Briefing doang kenapa harus kayak mau berangkat perang?"*
⚽ Justin: *"LAN, GUE MOHON."*
Christian membaca percakapan itu sambil mengancingkan lengan seragamnya.

Dia memang anggota tim futsal sekolah, tetapi biasanya kegiatan mereka berlangsung setelah jam pelajaran. Kalau pelatih meminta semua anggota berkumpul sebelum kelas, berarti ada sesuatu yang harus dibicarakan.

🐟 Christian: *"Jam berapa?"*
⚽ Justin: *"06.45 di ruang olahraga."*
🐟 Christian: *"Oke."*
🦊 Zean: *"Tumben langsung jawab."*
🐟 Christian: *"Gue masih punya akal sehat."*

🦖 Ollan: *"Sombong banget."*
🐟 Christian: *"Daripada kalian."*

Christian mengunci layar ponselnya. Dia melirik jam di dinding, kemudian mengambil tas yang sudah disiapkan sejak semalam.

Ada satu masalah kecil.

Biasanya, pukul 06.35 dia sudah menjemput Kathrina. Kalau harus berkumpul pukul 06.45 di sekolah, jelas dia tidak punya cukup waktu untuk mampir ke rumah sahabatnya itu.

Christian menghela napas. Dia sudah bisa membayangkan reaksi Kathrina ketika mendengar kabar tersebut. Pasti mengomel.

Mungkin juga mengirim lima pesan berturut-turut, lalu menuduhnya sengaja meninggalkan dirinya. Padahal, Christian hanya harus datang lebih awal untuk kegiatan sekolah.

Dia membuka ruang obrolan mereka dan mulai mengetik.
🐟 Christian: *"Kath, pagi ini gue berangkat duluan, ya."*
🌺 Kathrina: *"Hah?"*
🌺 Kathrina: *"Kenapa?"*
🐟 Christian: *"Ada briefing futsal. Disuruh kumpul lebih awal."*
🌺 Kathrina: *"Terus gue gimana 😭"*
🐟 Christian: *"Berangkat sendiri?"*

🌺 Kathrina: *"CHRIS."*
🐟 Christian: *"Atau ikut Marsha."*
🌺 Kathrina: *"Gue belum selesai ngomong, ya ampun."*
🐟 Christian: *"Gue tahu. Makanya gue tunggu."*
🌺 Kathrina: *"Maksud gue, kok mendadak banget sih?"*
🐟 Christian: *"Baru dikabarin juga tadi."*
🌺 Kathrina: *"Ya udah deh."*

🐟 Christian: *"Marsha bisa jemput lo bareng Indah. Coba tanya dulu."*
🌺 Kathrina: *"Iya."*
🐟 Christian: *"Jangan lupa sarapan."*
🌺 Kathrina: *"Iya, Pak Chris."*
🐟 Christian: *"Buku fisika gue jangan lupa dibawa."*
🌺 Kathrina: *"IYA, BAWEL."*
🐟 Christian: *"Oke. Gue jalan dulu."*

🌺 Kathrina: *"Hati-hati."*
🐟 Christian: *"Lo juga."*
Christian memasukkan ponselnya ke saku. Sesuai perkiraan, Kathrina sempat mengomel, tetapi tidak sampai marah sungguhan. Dia bahkan masih sempat mengingatkan Christian untuk berhati-hati.

Christian tersenyum tipis kemudian dia mengambil helm dan berangkat.

Tidak ada yang istimewa.

Hanya satu pagi ketika rutinitas mereka sedikit berubah. Dan Christian yakin besok semuanya akan kembali seperti biasa.

06.24 WIB.
Rumah Kathrina Airine.

"JADI DIA BERANGKAT DULUAN MA, KAN NGESELIN"

Suara Kathrina terdengar sampai ke ruang tengah. Mamanya yang sedang menyiapkan bekal hanya menoleh sebentar. "Iya, Tin. Mama dengar dari tadi."

"Padahal biasanya dia jemput aku!"

"Memangnya kamu nggak bisa berangkat sendiri?"

Kathrina terdiam. Rumahnya memang tidak terlalu jauh dari sekolah. Dia juga bukan anak kecil yang tidak bisa mencari kendaraan sendiri.

Hanya saja, selama ini dia hampir selalu berangkat bersama Christian. Sampai-sampai, tanpa sadar, dia menjadikan kebiasaan itu sebagai bagian tetap dari paginya.

Kalau Christian tidak datang, rasanya ada sesuatu yang kurang. Bukan karena dia tidak bisa pergi tanpa Christian. Dia hanya sudah terbiasa.

"IH MAMA NGESELIN JUGA"

Mama Kathrina hanya menggeleng lalu kembali melanjutkan pekerjaannya.

Kathrina mengambil ponselnya dan membuka percakapan dengan Marsha.

🌺 Kathrina: *"Sha, lo berangkat jam berapa?"*
🌷 Marsha: *"Sebentar lagi. Kenapa?"*
🌺 Kathrina: *"Gue boleh ikut lo nggak? Christian ada briefing futsal."*
🌷 Marsha: *"Boleh lah. Gue dijemput Indah, sekalian aja."*
🌺 Kathrina: *"Serius?"*
🌷 Marsha: *"Iya, Tin. Tinggal tunggu di rumah lo."*
🌺 Kathrina: *"Makasih banyak 😭"*

🌷 Marsha: *"Santai. Tapi lo udah sarapan belum?"*
Kathrina memandang pesan itu beberapa detik. Kemudian tanpa sadar dia tersenyum kecil. Pertanyaan yang sama dari dua orang berbeda. Christian sudah menanyakannya sebelum berangkat, dan sekarang Marsha juga menanyakannya.
🌺 Kathrina: *"Belum."*
🌷 Marsha: *"YA MAKAN DULU LAH."*
🌺 Kathrina: *"Iyaaa."*
🌷 Marsha: *"Jangan bilang nanti lo sarapan di sekolah terus ujung-ujungnya cuma beli es teh."*

Kathrina terkekeh Marsha memang mengenalnya dengan baik. Meskipun begitu, ketika dia meletakkan ponsel dan mulai makan, pikirannya masih sempat melayang kepada Christian.

Apa briefing-nya bakal lama? Apa nanti mereka bisa ketemu sebelum bel masuk? Apa Christian bakal langsung masuk kelas tanpa mencarinya?

Kathrina segera menggeleng. Ya ampun, baru sekali tidak berangkat bersama, kenapa pikirannya jadi ke mana-mana?

Dia mengambil suapan berikutnya dan memutuskan untuk tidak memikirkannya lagi. Hari ini dia akan berangkat bersama Marsha dan Indah. Itu saja.

Beberapa menit berlalu mobil berwarna putih milik keluarga Indah berhenti di depan rumah Kathrina. Marsha duduk di kursi penumpang depan, sedangkan Indah berada di balik kemudi. Begitu Kathrina masuk ke kursi belakang, Marsha langsung menoleh. "Selamat pagi, penumpang gelap."

Kathrina memasang sabuk pengaman. "Pagi juga, sopir cadangan."

"Eh, gue bukan sopir."

"Terus?"

"Penumpang terhormat."

Indah menyalakan lampu sein. "Kalau kalian sudah selesai menentukan jabatan masing-masing, kita bisa berangkat?"

Marsha tertawa. Kathrina menyodorkan sebungkus roti ke depan. "Nih, Sha. Gue tadi ambil dua."

Marsha menerima roti itu dengan wajah terkejut. "Tumben perhatian."

"Kalau nggak mau, balikin."

"MAU!"

Indah menggeleng kecil sambil mulai menjalankan mobil. Perjalanan menuju sekolah berlangsung seperti biasanya.

Marsha bercerita tentang video lucu yang dilihatnya semalam, Kathrina sesekali menyahut, dan Indah menjadi pendengar yang terkadang memberikan komentar singkat.

Sampai akhirnya, Marsha melirik Kathrina melalui kaca spion. "Tin."

"Hm?"

"Lo kangen Christian, ya?"

Kathrina hampir menjatuhkan ponselnya. "Hah? Apaan, sih?"

Marsha tertawa."Gue cuma nanya."

"Baru juga nggak berangkat bareng sekali!"

"Makanya gue tanya, bukan langsung menyimpulkan."

Kathrina mendengus. "Nggak kangen. Cuma aneh aja."

"Nah, aneh kenapa?"

"Karena biasanya bareng."

Marsha mengangguk pelan. "Oke."

Kathrina menatapnya curiga. "Oke apaan?"

"Oke, gue percaya."

"Kenapa nada lo kayak nggak percaya?"

"Karena lo dari tadi defensif."

"Marsha!"

Indah akhirnya ikut bicara dari balik kemudi. "Menurut gue, wajar kalau lo merasa aneh. Kalau sudah terbiasa melakukan sesuatu bersama seseorang, perubahan kecil pasti terasa."

Kathrina mengangguk. "Tuh, dengerin Indah."

"Tapi," lanjut Indah, "merasa aneh bukan berarti harus ada perasaan romantis."

Kathrina langsung menoleh. "Indah, siapa juga yang ngomongin romantis?"

Indah meliriknya sekilas. "Gue juga nggak bilang lo punya perasaan yang romantis."

Marsha menutup mulut, menahan tawa. Kathrina bersandar ke kursi dengan wajah kesal. "Kenapa hari ini semuanya pada nyebelin."

Pagi ini, dia merasa menjadi sasaran empuk kedua sahabatnya sendiri. Padahal, dia cuma ingin berangkat sekolah dengan tenang.

"Udah, ah," gumamnya. "Gue mau dengerin lagu."

Marsha kembali menghadap depan, tetapi senyum jahilnya belum hilang. Indah membiarkan mereka berdua. Dia tidak ingin memperpanjang pembicaraan yang sebenarnya tidak terlalu penting. Namun, ada satu hal yang diam-diam dia pikirkan.

Kathrina memang berhak menyukai siapa pun. Dia juga berhak menikmati setiap momen kecil yang membuatnya bahagia.

Tetapi Indah berharap Kathrina tidak sampai menganggap perhatian yang biasa diberikan seorang teman sebagai bukti bahwa orang yang disukainya akan membalas perasaan itu.

Terutama ketika orang yang sedang ditunggu Kathrina bahkan belum tentu menyadari bahwa dia sedang ditunggu.

Sementara itu diarea sekolah, Christian baru saja selesai briefing futsal ketika dia berjalan keluar dari gedung olahraga bersama Justin, Zean, dan Ollan.

Pelatih mereka memberikan beberapa instruksi untuk pertandingan persahabatan minggu depan. Ada perubahan susunan pemain, jadwal latihan tambahan, dan beberapa hal yang harus mereka siapkan.

Justin masih mengoceh tentang strategi yang baru dibahas. "Chris, menurut lo gue cocok nggak jadi pivot?"

Christian memasukkan tangan ke saku. "Cocok."

Justin langsung tersenyum lebar. "Serius?"

"Cocok jadi orang yang banyak nanya."

Zean tertawa Ollan menepuk bahu Justin dengan ekspresi prihatin. "Turut berduka cita, bro."

"GUE NANYA BAIK-BAIK!"

"Dan gue jawab baik-baik," sahut Christian.

Mereka berjalan melewati koridor samping menuju gedung utama. Christian sempat mengecek ponselnya. Tidak ada pesan baru dari Kathrina.

Dia tidak merasa perlu menghubunginya lagi. Tadi mereka sudah sepakat Kathrina akan berangkat bersama Marsha dan Indah.

Namun, saat melintasi lorong menuju kelas, Christian melihat tiga sosok yang cukup dikenalnya baru saja turun dari mobil putih di depan gedung.

Marsha menutup pintu mobil Indah merapikan tas di bahu Kathrina berdiri di antara mereka sambil membenarkan rambutnya.

Christian mengangkat tangan. "Tin!"

Kathrina yang sedang berbicara dengan Marsha langsung menoleh. Ekspresinya berubah cerah. "Chris!"

Dia melambaikan tangan, lalu berjalan mendekat bersama kedua sahabatnya. "Udah selesai briefing?" tanyanya.

"Udah."

"Lama banget?"

"Biasa aja. Lo berangkat sama mereka?"

Kathrina mengangguk. "Iya. Makasih, ya, udah ngabarin tadi."

Christian mengangkat bahu. "Ya masa gue tinggal tanpa kabar."

Kathrina tersenyum kecil jawaban itu sederhana sekali. Bagi Christian, tentu saja dia akan memberi tahu Kathrina kalau ada perubahan rencana. Mereka sudah terbiasa saling mengabari soal hal-hal kecil seperti ini.

Bagi Kathrina, entah kenapa, kalimat itu membuatnya merasa sedikit lebih tenang. Mereka kemudian berjalan menuju kelas bersama.

Tidak ada yang menyadari bahwa dari arah tangga, Gito dan Daniel baru saja melihat mereka.

Gito melirik Kathrina.

Lalu, seolah teringat sesuatu, dia mempercepat langkah. "Kath!"

Kathrina yang sedang berjalan bersama Marsha, Indah, dan Christian langsung berhenti.

Gito dan Daniel menghampiri mereka hingga Gito berhenti tepat di depan Kathrina. "Lo udah bawa catatan sejarah yang kemarin?"

Pertanyaan itu membuat Kathrina berkedip. "Oh, iya. Ada di-"

"Gito," potong Indah. Suaranya tidak terlalu keras, tetapi cukup membuat semua orang menoleh.

Gito mengalihkan pandangan kepadanya. "Kenapa?"

Indah menatapnya dengan ekspresi datar. "Lo nggak bisa gitu basa-basi dulu?"

Gito mengerutkan kening. "Maksud lo?"

"Ya, tanya kek, Kath udah sarapan belum. Lo sehat atau apa gitu?. Lo dateng selalu cuma buat tugas."

Suasana mendadak hening. Marsha yang berdiri di antara mereka perlahan menurunkan tangannya dari tali tas.

Kathrina langsung panik. "Indah, udah-"

"Gue cuma nanya catatan," kata Gito, suaranya tetap tenang meskipun terlihat bingung.

"Nah, itu. Lo selalu cuma nanya catatan."

"Indah," Kathrina mencoba menyela, "gue nggak apa-apa. Gito juga cuma-"

"Gue tahu lo nggak apa-apa, Tin." Indah mengalihkan pandangan kepadanya. "Gue juga nggak bilang dia nggak boleh minta bantuan."

Kathrina terdiam sesaat. "Tapi cara lo ngomong-"

"Gue cuma pengin dia sadar kalau lo juga orang yang bisa ditanyain kabarnya, bukan cuma orang yang bisa dimintain catatan."

Kali ini, Gito benar-benar tidak langsung menjawab.

Daniel yang berdiri di sampingnya ikut terdiam. Dia melirik Gito, lalu Kathrina, seolah berusaha memahami situasi yang mendadak berubah canggung.

Kathrina merasakan wajahnya mulai panas. Bukan karena marah kepada Indah sepenuhnya. Dia tahu sahabatnya itu tidak bermaksud mempermalukannya.

Tetapi tetap saja, rasanya tidak nyaman ketika sesuatu yang selama ini dia simpan sendiri tiba-tiba dibicarakan terang-terangan di depan orang yang disukainya.

"Indah, gue bisa jelasin ke Gito," kata Kathrina pelan.

Indah menghela napas.

Dia sudah cukup lama melihat Kathrina berusaha membela Gito setiap kali ada sesuatu yang membuatnya kecewa.

Bukan berarti Gito selalu melakukan kesalahan.

Bukan berarti Gito sengaja mempermainkan perasaan Kathrina.

Tetapi pola yang sama terus berulang. Gito datang dengan pertanyaan tentang tugas. Kathrina membantu. Gito berterima kasih. Kathrina pulang dengan hati senang, berharap perhatian kecil berikutnya akan menjadi sesuatu yang lebih.

Lalu semuanya kembali seperti semula.

Indah tidak tahu apakah Gito menyadari hal itu. Dia juga tidak tahu apakah cowok itu sebenarnya punya ketertarikan kepada Kathrina.

Yang dia tahu, Kathrina semakin sering mencari arti dari setiap interaksi mereka, sementara Gito tampak menjalani semuanya dengan santai.

Dan Indah mulai lelah melihat sahabatnya sendiri terus berusaha meyakinkan diri bahwa semuanya akan baik-baik saja.

"Kathrin, ayo masuk." Nada suaranya berubah tidak keras, tidak membentak. Tetapi cukup tegas untuk membuat Kathrina berhenti bicara.

Kathrina menatapnya. "Indah, tapi-"

"Kathrina?"

Hanya satu kata namun, kali ini ada sesuatu dalam nada Indah yang membuat Kathrina mengatupkan mulut. Indah jarang memanggilnya dengan nada seperti itu.

Biasanya, dia akan membiarkan Kathrina bercerita panjang lebar, membantah nasihatnya, lalu kembali tertawa seolah tidak ada masalah.

Kalau sekarang Indah sudah memanggilnya seperti itu, berarti kesabarannya benar-benar sedang diuji.

Kathrina menunduk sebentar kemudian mengembuskan napas. "Ya udah."

Dia berbalik dan mulai berjalan menuju gedung utama. Marsha segera menyusul, sementara Indah berjalan di belakang mereka.

Sebelum melewati Daniel, Indah sempat berhenti sepersekian detik. Dia menoleh kepada cowok itu. "Omongin temen lo. Kalo dikasih penjelasan sama guru, otaknya dipake biar nggak ngeribetin orang."

Daniel terdiam.

Gito menoleh kepadanya, lalu kembali melihat Indah yang sudah berjalan menjauh.

"Indah," panggil Gito.

Indah tidak menoleh.

Daniel mengembuskan napas pelan. "Git," katanya akhirnya, "kayaknya kita mending masuk dulu."

Gito masih memandang ke arah Kathrina yang kini berjalan bersama kedua sahabatnya.

Dia tidak terlihat marah lebih seperti seseorang yang baru saja ditegur karena sesuatu yang tidak dia sadari.

"Apa gue salah?" tanyanya pelan.

Daniel tidak langsung menjawab. Dia mengenal Gito cukup lama untuk tahu bahwa temannya itu bukan orang yang sengaja mencari masalah.

Gito juga bukan tipe yang pandai menunjukkan perhatian dengan cara yang mudah dipahami orang lain.

Kalau membutuhkan bantuan, dia akan bertanya. Kalau merasa berterima kasih, dia akan mengucapkannya.

Baginya, itu hal yang wajar.

Namun, Daniel juga tahu bahwa sesuatu yang terasa biasa bagi satu orang belum tentu terasa sama bagi orang lain.

"Gue nggak tahu," jawab Daniel jujur. "Tapi mungkin lo perlu mikir dulu."

Gito mengernyit. "Mikir apa?"

Daniel menggeleng kecil. "Udah. Masuk dulu."

Mereka akhirnya berjalan menuju kelas.
Namun, sepanjang perjalanan, Gito beberapa kali teringat ekspresi Kathrina tadi.

Kathrina tidak terlihat marah kepadanya.
Tetapi dia juga tidak sempat menjawab pertanyaannya.

Dan untuk pertama kalinya, Gito bertanya-tanya apakah selama ini ada sesuatu yang luput dari perhatiannya.

Sementara itu di koridor lantai dua suasana yang tegang masih terasa.

"Indah, tunggu dulu."

Kathrina mempercepat langkah untuk menyusul sahabatnya Indah tetap berjalan. "Indah."

"Apa?"

"Lo nggak bisa ngomong begitu ke Gito."

Indah berhenti Marsha yang berjalan di belakang mereka ikut berhenti, lalu memandang keduanya bergantian. Indah menatap Kathrina. "Kenapa nggak bisa?"

"Karena dia nggak salah apa-apa!"

"Lo yakin?"

Kathrina membuka mulut, tetapi Indah sudah melanjutkan. "Gue nggak bilang Gito jahat. Gue nggak bilang dia sengaja memanfaatkan lo. Gue juga nggak pernah melarang lo suka sama dia."

"Terus kenapa lo ngomong kayak gitu?"

"Karena gue capek lihat lo terus-terusan menunggu sesuatu yang bahkan belum tentu dia tahu apa yang sedang lo tunggu."

Kathrina terdiam, kalimat itu terasa lebih menyakitkan daripada yang ingin dia akui.

"Lo nggak tahu apa yang ada di pikiran Gito," katanya akhirnya.

"Betul. Gue nggak tahu." Indah mengangguk tanpa membantah. "Makanya gue nggak pernah bilang dia pasti nggak suka sama lo. Gue cuma melihat apa yang terjadi selama ini."

Kathrina menggenggam tali tasnya lebih erat. "Dia mungkin emang nggak terbiasa basa-basi."

"Bisa jadi."

"Dia juga nggak terlalu banyak ngomong sama orang lain."

"Gue tahu."

"Terus kenapa lo harus bikin semuanya seolah-olah dia salah?"

Indah terdiam sebentar lalu suaranya melembut. "Tin, gue nggak marah karena lo suka sama Gito."

Kathrina menatapnya. "Gue cuma nggak suka melihat lo selalu mencari alasan buat membenarkan sesuatu yang bahkan belum jelas."

Kalimat itu membuat Kathrina kehilangan jawaban untuk beberapa detik.

Marsha yang sejak tadi diam akhirnya melangkah mendekat. "Udah, yuk. Kita masuk dulu. Nanti bel."

Namun, Kathrina belum bergerak. "Gue cuma nggak mau lo ngomong kayak tadi lagi," katanya kepada Indah. "Kalau lo punya masalah sama Gito, ngomong sama gue dulu."

Indah mengangguk pelan. "Oke."

Jawaban yang terlalu cepat itu justru membuat Kathrina sedikit kesal. "Lo jangan cuma bilang oke!"

"Terus gue harus bilang apa?"

Kathrina berhenti sendiri. Dia tidak tahu harus meminta apa. Dia ingin Indah memahami bahwa Gito tidak seburuk yang dibayangkannya. Namun, di saat yang sama, dia juga tahu bahwa sebagian dari apa yang dikatakan Indah memang benar.

Gito lebih sering menghubunginya untuk tugas Gito memang jarang menanyakan kabarnya. Dan dia memang sering menafsirkan hal-hal kecil sebagai kemungkinan bahwa Gito menyukainya.

Hanya saja, mengakui semua itu terasa seperti mengakui bahwa harapannya selama ini mungkin terlalu jauh.

"Aku cuma..." Kathrina mengoreksi dirinya sendiri, lalu menghela napas. "Gue cuma pengin lo percaya sama gue."

Ekspresi Indah sedikit berubah. "Gue percaya sama lo, Tin."

"Kalau gitu, jangan bikin gue merasa bodoh karena suka sama dia."

Indah terdiam. Kali ini, dia tidak langsung membalas. Karena itulah yang sebenarnya dia khawatirkan sejak awal.

Dia tidak ingin Kathrina merasa bodoh karena jatuh cinta. Dia hanya tidak ingin Kathrina kehilangan kepercayaan kepada dirinya sendiri karena terlalu sibuk mempertahankan harapan.

"Gue nggak pernah nganggep lo bodoh," jawab Indah pelan.

Kathrina menunduk. "Ya udah."

Dia kembali berjalan menuju kelas. Indah berdiri beberapa saat sebelum menyusulnya. Marsha tertinggal di tengah, menatap satu sahabat yang berjalan lebih cepat dan satu lagi yang kini diam dengan wajah muram.

Dia mengembuskan napas.

Pagi ini seharusnya menjadi pagi biasa.

Namun, entah bagaimana, mereka malah berakhir dengan pertengkaran sebelum pelajaran pertama dimulai. Marsha mempercepat langkah agar bisa berjalan di antara Kathrina dan Indah.

Ketiganya kini sama-sama diam.

Kathrina masih terlihat kesal. Indah menatap lurus ke depan, sementara Marsha sesekali melirik keduanya seperti sedang mencari cara agar tidak salah bicara.

Akhirnya, dia menarik napas pelan. "Kath."

Kathrina menoleh. "Apa?"

Marsha menelan ludah. "Lo boleh suka sama Gito, tapi... jangan bodoh."

Langkah Kathrina langsung melambat Indah juga menoleh kepada Marsha. Marsha buru-buru melanjutkan, suaranya sedikit tidak enak. "Bukan maksud gue lo bodoh karena suka sama dia. Bukan begitu, Tin. Suer"

Kathrina tidak menjawab.

"Gue cuma... gue nggak mau lo terus-terusan sakit hati sendiri gara-gara berharap terlalu banyak. Lo boleh suka sama dia. Lo boleh seneng setiap kali dia nyapa lo atau minta bantuan. Gue juga nggak mau ngelarang lo."

Marsha meremas tali tasnya.

"Tapi jangan sampai lo lupa kalau lo juga pantas diperhatiin. Bukan cuma dicari pas orang butuh sesuatu."

Koridor terasa lebih sunyi bagi Kathrina, meskipun murid-murid lain masih berlalu-lalang. Dia tahu Marsha tidak sedang berusaha menyakitinya.

Justru karena itu, kata-katanya terasa sulit dibantah.

"Gue tahu," jawab Kathrina lirih.

Marsha menggeleng kecil. "Gue nggak yakin lo benar-benar tahu."

Kathrina menatapnya Marsha segera menambahkan, "Maaf. Gue nggak bermaksud bikin lo tambah kesal."

Kathrina mengembuskan napas. "Gue cuma nggak tahu harus gimana, Sha."

Itulah kalimat paling jujur yang keluar darinya pagi itu. "Gue suka sama dia. Kalau dia ngajak ngobrol, gue seneng. Kalau dia minta bantuan, gue juga nggak keberatan. Gue nggak merasa dipaksa."

Marsha mengangguk. "Gue tahu."

"Jadi, kenapa semua orang kayak nganggep gue lagi melakukan kesalahan?"

"Karena mungkin mereka takut lo terlalu sibuk menyenangkan orang yang lo suka sampai lupa memikirkan diri sendiri."

Kathrina terdiam.

Indah yang sejak tadi mendengarkan akhirnya berbicara. "Gue minta maaf karena tadi ngomong di depan Gito. Harusnya gue nggak mempermalukan lo begitu."

Kathrina menoleh.

Indah melanjutkan, "Tapi soal yang gue bilang, gue masih mikir begitu."

Kathrina menghela napas panjang. "Ya udah. Gue dengar."

Itu bukan berarti dia setuju. Bukan juga berarti dia akan berhenti menyukai Gito. Dia hanya sudah terlalu lelah untuk terus berdebat.

Marsha merangkul bahunya. "Udah, yuk. Kita masuk."

Kathrina membiarkan dirinya dirangkul. Mereka bertiga melanjutkan perjalanan menuju kelas. Namun, tepat sebelum masuk, Kathrina sempat berhenti di depan jendela koridor.

Di halaman sekolah, beberapa murid sedang berjalan menuju gedung olahraga. Di antara mereka, dia melihat Gito yang sedang berbicara dengan Daniel.

Gito tertawa kecil karena sesuatu yang dikatakan temannya Kathrina memperhatikan pemandangan itu selama beberapa detik.

Kemudian dia menarik napas, membenarkan tali tas, dan masuk ke kelas.

Dia masih menyukai Gito. Nasihat kedua sahabatnya tidak akan langsung mengubah perasaan itu. Namun, untuk pertama kalinya, Kathrina mulai bertanya kepada dirinya sendiri apakah selama ini dia benar-benar bahagia karena mengenal Gito...

Atau karena terus berharap suatu hari nanti Gito akan melihatnya dengan cara yang sama.

Hari sudah menunjukkan pukul 07.35 WIB. Christian sudah duduk di kursinya ketika Kathrina masuk.

Cowok itu sedang mengeluarkan buku fisika dari tas, tetapi begitu melihat Kathrina, dia mengangkat kepala. "Tin."

Kathrina menghampiri mejanya. "Apa?"

Christian membuka tasnya, lalu mengeluarkan sebuah kotak kecil yang dibungkus plastik bening. Dia meletakkannya di atas meja Kathrina. Kathrina menatap benda itu dengan bingung. "Apaan?"

"Buat lo."

"Buat gue?"

Kathrina mengambil kotak itu dengan hati-hati. Di dalamnya terdapat sebuah puzzle kecil dengan gambar ilustrasi langit malam dan bangunan-bangunan perkotaan. Bentuknya sederhana, tetapi desainnya cantik.

Ada beberapa potongan berbentuk bintang dan bulan yang membuatnya terlihat berbeda dari puzzle biasa.

Mata Kathrina langsung membesar. "Chris..."

Christian menarik kursinya. "Hm?"

"Ini yang waktu itu?"

Kathrina masih memandangi kotak tersebut.

Beberapa hari lalu, sepulang sekolah, mereka sempat mampir ke sebuah toko alat tulis dan barang-barang lucu di dekat pusat perbelanjaan. Kathrina berhenti cukup lama di depan rak puzzle, mengagumi salah satu desainnya.

Dia bahkan sempat membalik kotaknya untuk melihat gambar di bagian belakang. Namun, setelah melihat harganya, dia meletakkannya kembali.

Waktu itu Christian tidak mengatakan apa-apa.

Dia hanya menunggu Kathrina selesai melihat-lihat, kemudian mengajaknya pulang karena hari sudah sore.

Kathrina tidak pernah menyangka Christian masih mengingat benda itu.

"Lo beli ini?" tanyanya.

Christian mengangguk sambil membuka buku fisika. "Kemarin sempat lewat sana lagi."

"Terus lo inget?"

Christian mengangkat bahu. "Ya, lo waktu itu berdiri di depannya lama banget. Gue kira lo mau ngajak ngobrol puzzle-nya."

Kathrina tertawa kecil. "Apaan, sih!"

"Gue tungguin sampai hampir hafal harga barang di rak sebelah."

Kathrina memukul pelan lengan Christian. "Makasih, Chris."

"Sip."

Dia hendak kembali membaca buku ketika tiba-tiba teringat sesuatu. Christian menoleh lagi kepada Kathrina. "Udah sarapan?"

Kathrina berkedip. "Hah?"

"Lo udah sarapan belum?"

"Udah. Tadi di rumah."

"Oke." Christian kembali menunduk ke bukunya, seolah percakapan mereka sudah selesai.

Sementara Kathrina masih memegang kotak puzzle itu dengan senyum kecil yang tidak bisa disembunyikan.

Bukan karena harganya, bukan karena Christian memberinya hadiah. Melainkan karena Christian mengingat sesuatu yang bahkan dirinya sendiri tidak terlalu yakin masih akan diingat orang lain.

Hal kecil sangat kecil, sebenarnya.

Namun, bagi Kathrina, hal-hal seperti itu selalu punya tempat tersendiri.

Beberapa langkah dari meja Kathrina.
Justin, Zean, dan Ollan baru saja masuk kelas ketika menyaksikan adegan tersebut.

Ketiganya berhenti hampir bersamaan.

Justin menunjuk kotak di meja Kathrina. "WOI."

Christian tidak mengangkat kepala. "Apa?"

"ITU APA?"

"Puzzle."

"GUE TAHU ITU PUZZLE!"

"Terus kenapa nanya?"

Justin mendekat dengan ekspresi tidak percaya. "Lo beliin Kathrina puzzle?"

Christian mengangguk santai. "Iya."

Zean langsung menyela, "Lah, kok kita kagak pernah lo kasih apa-apa?"

Ollan menepuk meja Christian. "BETUL! SEJAK KAPAN PERTEMANAN KITA TIDAK LAGI DIHARGAI?"

Christian akhirnya mengangkat kepala. "Sejak kalian berisik."

Justin memegang dadanya. "Chris, gue sahabat lo."

"Gue tahu."

"Gue selalu ada buat lo."

"Kadang-kadang."

"Gue pernah bantu lo ngerjain tugas!"

"Lo pernah minjem tugas gue."

"Itu bentuk kerja sama!"

Zean menarik kursi dan duduk terbalik di sebelah meja Christian. "Gue juga mau hadiah."

Christian kembali membuka buku. "Beli."

"Gue mau puzzle juga."

"Beli sendiri."

"Lo nggak mau beliin?"

"Nggak."

Ollan menyilangkan tangan di dada. "Diskriminasi."

Christian mengangguk. "Iya."

Ketiganya terdiam Kathrina yang menyaksikan percakapan itu akhirnya tertawa sampai harus menutup mulutnya dengan tangan.

Justin menunjuknya. "Tin, lo jangan ketawa! Lo sekarang bagian dari masalah!"

"Masalah apaan?"

"Lo dapat hadiah, kita nggak!"

Kathrina mengangkat kotak puzzle-nya. "Ya, terus?"

"Harusnya ada pemerataan!"

Zean mengangguk serius. "Betul. Kita hidup di negara yang menjunjung tinggi keadilan."

Indah yang baru masuk kelas langsung berhenti di dekat pintu. "Pagi-pagi udah demo?"

Marsha menyusul dari belakangnya dan melihat kotak di meja Kathrina. "Eh, lucu banget! Itu puzzle baru?"

Kathrina mengangguk dengan wajah cerah. "Christian beliin."

Marsha menoleh kepada Christian. "Wah, Chris. Ternyata lo perhatian juga, ya."

Christian mengangkat alis. "Emang selama ini gue apa?"

"Ya... kulkas berjalan, kata Zean."

Zean langsung menunjuk Marsha dengan bangga. "NAH! DIA PAHAM!"

Christian mengambil penghapus dan melemparkannya ke arah Zean.

Zean menangkapnya sambil tertawa. "WOI, KEKERASAN!"

"Balikin."

"Gue korban!"

"Penghapus gue."

"Baik."

Zean mengembalikan penghapus itu ke meja Christian dengan gerakan berlebihan.

Kelas kembali ramai oleh tawa dan protes mereka. Kathrina menunduk memandangi puzzle di tangannya. Di antara suara teman-temannya yang saling mengejek, dia kembali teringat pada pertanyaan Marsha kemarin.

*"Kalau suatu hari gue beneran suka, lo bakal dukung gue, kan?"* Kathrina sudah menjawab iya. Dan dia memang bersungguh-sungguh, dia tidak punya alasan untuk melarang Marsha menyukai Christian.

Namun, ketika melihat Christian duduk di tengah keributan itu, mengabaikan protes teman-temannya sambil sesekali menyuruh mereka diam, Kathrina mendapati dirinya memperhatikan sesuatu yang sebelumnya terasa terlalu biasa untuk dipikirkan.

Christian selalu seperti itu. Tidak banyak bicara kalau tidak perlu, tidak suka menunjukkan perhatian secara berlebihan. Tetapi dia mengingat hal-hal kecil.

Dia ingat puzzle yang Kathrina inginkan,dia ingat kebiasaan Kathrina yang suka melewatkan sarapan ketika terburu-buru. Dia bahkan mengingat buku yang dipinjamkan kepada Kathrina tanpa perlu diingatkan berkali-kali.

Semua itu sudah terjadi sejak lama. Dan selama ini, Kathrina menerimanya tanpa pernah bertanya apa artinya.

Karena Christian adalah sahabatnya. Bukankah sahabat memang seharusnya begitu?

"Tin?"

Kathrina tersentak.

Christian menatapnya dari seberang meja. "Lo kenapa senyum-senyum?"

Kathrina segera menggeleng. "Nggak kenapa-kenapa."

Christian menyipitkan mata. "Jangan-jangan lo seneng banget sampai nggak bisa ngomong?"

"Pede banget, sih!"

"Ya udah, kalau nggak seneng, balikin." Christian mengulurkan tangan.

Kathrina langsung menarik kotak puzzle itu ke dadanya. "ENAK AJA! UDAH GUE TERIMA!"

Christian tertawa. "Nah, gitu dong."

Kathrina ikut tertawa, kemudian menyimpan puzzle itu dengan hati-hati di dalam tasnya. Dia tidak ingin kotaknya terlipat atau rusak.

Hari itu, dia berniat membawanya pulang dan mulai menyusunnya malam nanti. Mungkin dia akan mengirim foto hasilnya kepada Christian. Mungkin juga dia akan mengajaknya menyusun puzzle bersama suatu hari nanti.

Pikiran-pikiran kecil itu membuatnya tersenyum lagi.

Dan di tengah semua itu, Christian sudah kembali sibuk berdebat dengan Justin tentang jadwal futsal.

Dia tidak menyadari bahwa hadiah kecil yang diberikannya pagi itu telah menjadi sesuatu yang akan diingat Kathrina jauh lebih lama daripada yang dia bayangkan.

Pelajaran pertama dimulai beberapa menit kemudian. Guru matematika mereka masuk membawa setumpuk kertas latihan. Satu kelas langsung mengeluh, terutama Justin yang bahkan belum sempat menyelesaikan sarapannya.

"Pagi-pagi udah latihan soal," gumamnya.

Ollan menepuk bahunya. "Anggap aja olahraga otak."

"Gue nggak minta otak gue olahraga."

"Makanya jarang gerak."

Zean tertawa kecil dan Christian sudah membuka buku catatan ketika Kathrina menyodorkan secarik kertas ke mejanya.

Christian membacanya.

*"MAKASIH PUZZLE-NYA. NANTI KALAU UDAH JADI, GUE KIRIM FOTO."*

Christian menoleh kepada Kathrina. Dia mengangkat kedua alis, lalu membalas di kertas yang sama.

*"Kalau nggak jadi sampai besok, gue ambil lagi."*

Kathrina membaca balasan itu dan langsung menahan tawa. Dia menulis lagi. *"NGGAK AKAN!"*

Christian membalas singkat. *"Oke."*

Kathrina menggigit bibir menahan senyum, kemudian menyimpan kertas itu di dalam buku.

Mereka kembali memperhatikan guru. Bagi keduanya, kejadian itu tidak lebih dari percakapan kecil di sela pelajaran.

Tidak ada yang istimewa, tidak ada yang perlu dibicarakan lebih jauh. Namun, dari bangku belakang, Zean sempat memperhatikan pertukaran kertas tersebut.

Dia tidak bisa membaca isinya, tetapi dia mengenal dua orang itu cukup baik untuk tahu bahwa mereka sering berkomunikasi dengan cara-cara kecil seperti itu.

Kadang melalui pesan singkat. Kadang lewat ocehan Kathrina yang tidak ada habisnya. Kadang hanya dengan saling melempar komentar pendek.

Zean teringat pertanyaan yang pernah dia ajukan kepada Christian beberapa waktu lalu.

*"Lo percaya nggak kalau cewek sama cowok tuh bisa berteman tanpa melibatkan perasaan?"*

Waktu itu, Christian menjawab iya tanpa berpikir panjang dan Zean tidak pernah benar-benar membantahnya.

Dia sendiri juga tidak punya jawaban pasti. Namun, setiap kali melihat Christian dan Kathrina, dia semakin penasaran tentang satu hal.

Bukan apakah mereka saling menyukai.

Melainkan apakah keduanya benar-benar menyadari betapa banyak ruang yang sudah mereka sediakan untuk satu sama lain.

Zean mengalihkan pandangan ke papan tulis ketika guru mulai menjelaskan soal. Dia tidak akan menanyakan hal itu lagi hari ini.

Belum.

Beberapa hal memang tidak bisa dipahami hanya dengan satu pertanyaan.

Dan kalau dia ingin Christian memikirkan jawabannya sendiri, Zean harus membiarkan waktu melakukan bagiannya.

────────── ⋆｡°✩°｡⋆ ──────────

Waktu istirahat siang, Kathrina kembali duduk bersama Marsha dan Indah. Kotak puzzle sudah aman di dalam tasnya.

Sesekali dia masih tersenyum sendiri setiap kali mengingat bahwa Christian membelikannya benda yang sempat dia inginkan.

Marsha yang sedang membuka minuman memperhatikan ekspresinya. "Tin."

"Hm?"

"Lo seneng banget, ya?"

Kathrina mengangguk. "Banget."

Marsha tersenyum. "Bagus, dong."

Indah meliriknya. "Setidaknya ada yang bikin dia seneng hari ini."

Kathrina mendengus. "Emang biasanya gue nggak seneng?"

"Biasanya lo seneng kalau Gito nyapa."

Kalimat itu membuat Kathrina terdiam sebentar. Marsha buru-buru menyela. "Indah, jangan mulai lagi."

Indah mengangkat kedua tangan. "Gue nggak mulai. Gue cuma ngomong."

Kathrina menunduk, memainkan sedotan minumannya.

Dia tahu Indah masih kesal dengan kejadian pagi tadi. Dan dia sendiri masih belum sepenuhnya bisa menerima cara Indah menegur Gito.

Namun, dia juga tidak ingin pertengkaran itu berlanjut.

"Indah," katanya akhirnya, "gue tahu lo khawatir."

Indah menatapnya.

Kathrina melanjutkan, "Gue nggak janji bakal langsung berhenti berharap. Tapi gue juga nggak mau kita berantem terus gara-gara ini."

Ekspresi Indah melunak. "Gue juga nggak mau berantem sama lo."

"Ya udah."

"Tapi kalau lo mulai menyiksa diri sendiri karena Gito, gue bakal ngomel lagi."

Kathrina tertawa kecil. "Ya ampun."

"Gue serius."

"Iya, Bu."

Marsha mengangkat gelasnya. "Untuk persahabatan yang tidak akan runtuh hanya karena cowok."

Indah menatap gelas itu. "Lo bisa ngomong normal nggak?"

"Ini normal."

Kathrina tertawa dan ikut mengangkat gelasnya. Mereka bertiga menyentuhkan gelas sebelum kembali makan. Untuk beberapa saat, semuanya terasa baik-baik saja.

Kathrina masih menyukai Gito Indah masih khawatir. Marsha masih menjadi orang yang berusaha menjaga keduanya agar tidak saling menjauh.

Dan Christian, di meja lain, sedang sibuk mendengarkan Justin mengeluh tentang latihan futsal.

Dunia mereka terus bergerak seperti biasa. Namun, di antara hal-hal yang terasa biasa itu, perlahan-lahan muncul pertanyaan-pertanyaan kecil yang belum siap dijawab siapa pun.

Pagi itu, Kathrina belajar bahwa tidak semua orang yang membuatnya bahagia harus menjadi orang yang dia sukai. Ada yang datang membawa harapan, ada yang bertahan tanpa banyak bicara dan ada pula yang memperhatikan hal-hal kecil tanpa pernah meminta untuk dianggap istimewa.

Christian belum merasa dirinya melakukan sesuatu yang luar biasa. Bagi dia, membelikan puzzle untuk Kathrina sama wajarnya dengan menanyakan apakah sahabatnya sudah sarapan. Sementara itu, Kathrina masih berusaha memahami perasaannya dia belum siap melepaskan harapannya kepada Gito. Namun, untuk pertama kalinya, dia mulai menyadari bahwa perhatian tidak selalu datang dalam bentuk yang selama ini dia tunggu.
`},
      {title: "YANG MENANGGUNG AKIBATNYA",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Kadang, membela seseorang terasa seperti hal paling benar untuk dilakukan. Sampai kita sadar, orang yang kita bela belum tentu berani melakukan hal yang sama untuk kita."


Jam pulang sekolah, Kathrina berjalan sendirian menuju parkiran sambil sibuk memasukkan ponselnya kedalam tas setelah menerima pesan dari Christian.

Christian sudah pergi bersama anak-anak futsal untuk membicarakan jadwal latihan tambahan sehingga Kathrina akan menunggu di parkiran.

"Kath." Dia menoleh. Gito berjalan menghampirinya dengan tas tersampir di satu bahu.

"Eh, Git. Kenapa?"

"Lo bawa buku sejarah yang kemarin?"

Kathrina mengangguk. "Bawa. Kenapa?"

"Boleh gue pinjam sampai besok? Gue mau nyamain jawaban tugas. Takut ada yang kelewat."

Tanpa ragu, Kathrina membuka tas dan mengeluarkan buku catatannya.

"Oh, boleh. Besok jangan lupa balikin, ya. Tugasnya kan dikumpulin."

"Iya. Tenang aja." Gito menerima buku itu, lalu tersenyum tipis. "Makasih, Kath."

Kathrina membalas senyumnya. "Nggak masalah."

Gito berpamitan setelah mengucapkan terima kasih sekali lagi. Kathrina memperhatikannya pergi, kemudian kembali merapikan isi tasnya. Mungkin benar kata Marsha dan Indah. Gito memang sering menghubunginya karena tugas. Tapi, baginya, membantu Gito bukanlah sesuatu yang memberatkan. Lagi pula, Gito sudah berjanji akan mengembalikannya besok. Kathrina memilih percaya.


Keesokkan harinya Kathrina dan Christian berjalan menyusuri Koridor lantai dua menuju kelas.

"Chris, gue bilang juga apa. Kalau gue jadi ketua kelas, sekolah ini pasti lebih tertib."

Christian melirik Kathrina yang berjalan di sampingnya. "Lo jadi ketua kelas, kelasnya malah bubar."

"Jahat banget!"

"Realistis."

Kathrina mencubit pelan lengan Christian. Cowok itu hanya tertawa kecil, sama sekali tidak terlihat merasa bersalah. Mereka masih saling meledek ketika Gito tiba-tiba menghampiri. "Kath, bentar."

Kathrina berhenti. "Kenapa, Git?"

"Buku sejarah lo..." Gito mengusap tengkuknya. "Gue lupa bawa."

Senyum Kathrina memudar sedikit. "Lupa bawa?"

"Iya. Ketinggalan di rumah."

Christian yang sejak tadi berdiri di samping Kathrina langsung mengernyit. "Lah, bukannya lo pinjam buat tugas yang dikumpulin hari ini?"

Gito menoleh kepadanya. "Iya, gue lupa."

"Terus lo nggak ngecek tas sebelum berangkat?"

"Chris," potong Kathrina cepat. "Udah, nggak apa-apa."

Christian menatapnya tak percaya. "Gimana nggak apa-apa, Tin? Buku lo yang dia pinjam ketinggalan. Sekarang lo yang bisa kena masalah."

"Gue bisa jelasin ke Pak Adrian."

Christian langsung menoleh kearah Kathrin, dengan tatapan tak percaya. "Lo yang jelasin? Padahal yang lupa dia."

Kathrina menarik napas kecil. "Gito udah bilang dia bakal tanggung jawab. Iya, kan, Git?"

Gito langsung mengangguk. "Iya. Nanti gue jelasin sendiri ke Pak Adrian."

Christian masih terlihat tidak puas, tetapi Kathrina menyentuh lengannya sebentar. "Udah, Chris. Gue percaya sama dia."

Christian akhirnya mengembuskan napas. "Terserah lo."

Dia kembali berjalan menuju kelas, sementara Kathrina menyusul setelah berpamitan kepada Gito.

Gito berdiri beberapa detik di tempatnya. Janji tadi sudah terlanjur keluar dari mulutnya. Dan dia sendiri belum tahu apakah benar-benar sanggup menepatinya.

────────── ⋆｡°✩°｡⋆ ──────────

Setelah bel berbunyi, para murid sudah berada di kelas masing-masing. Pak Adrian bukan guru yang disukai murid-murid untuk urusan keterlambatan tugas.

Bukan karena beliau suka memarahi murid tanpa alasan, tetapi karena aturannya jelas: kalau tugas harus dikumpulkan hari itu, berarti tugas harus dikumpulkan hari itu. Tidak ada alasan yang bisa diterima begitu saja.

"Buku tugas kalian, silakan dikumpulkan ke depan."

Satu per satu murid maju menyerahkan buku. Kathrina duduk gelisah sambil melirik Gito yang berada dua baris di sebelahnya.

Gito tidak membawa buku, miliknya. Dan ketika namanya dipanggil, dia hanya menunduk.

"Kathrina Airine."

Kathrina berdiri. "Ya, Pak."

"Bukunya mana?"

Kathrina menggenggam ujung seragamnya. "Maaf, Pak. Buku saya sedang dipinjam teman untuk menyamakan jawaban. Tapi teman saya lupa membawanya hari ini."

Pak Adrian menatapnya tajam. "Jadi kamu tidak mengerjakan tugas?"

"Saya mengerjakan, Pak. Semuanya ada di buku itu."

"Kalau begitu, mana buktinya?"

Kathrina terdiam. Dia melirik Gito lagi sementara Gito masih duduk diam. Tidak ada suara. Tidak ada gerakan untuk berdiri. Bahkan ketika Pak Adrian kembali bertanya, cowok itu hanya menatap meja.

Padahal tadi pagi dia sendiri yang berjanji akan menjelaskan.

"Siapa teman yang kamu maksud?" tanya Pak Adrian.

Kathrina membuka mulut, tetapi ragu. Dia tidak ingin membuat Gito terlihat buruk di depan kelas. "Pak, saya-"

"Gito yang salah, Pak." Suara Christian terdengar dari bangkunya.

Satu kelas langsung menoleh.

Christian mengangkat satu tangan, lalu berdiri.

"Gito yang pinjam buku Kathrina kemarin. Dia bilang mau menyamakan jawaban, tapi hari ini bukunya ketinggalan."

Pak Adrian mengalihkan pandangan kepada Gito. "Benar, Gito?"

Gito perlahan berdiri. "Iya, Pak."

"Lalu, kenapa kamu diam saja sejak tadi?"

Gito tidak menjawab. Ketegangan memenuhi ruang kelas. Kathrina menoleh kepada Christian dengan wajah cemas, sementara Christian tetap berdiri tanpa menarik kembali ucapannya.

Pak Adrian menghela napas. "Gito, setelah pelajaran ini kamu temui saya."

Lalu Pak Adrian menatap Kathrina "Kathrina, tugasmu tetap harus ditunjukkan. Besok kamu bawa bukunya dan jelaskan kembali kepada saya."

"Baik, Pak," jawab Kathrina pelan.

Pelajaran berlanjut, tetapi suasana kelas terasa berbeda. Kathrina berusaha memperhatikan papan tulis. Namun, pikirannya terus kembali kepada Gito yang tidak berani mengakui kesalahannya sebelum Christian ikut campur.

Sementara itu, Christian tidak mengatakan apa-apa lagi dia hanya melirik Kathrina sekali, lalu kembali mencatat.Dia tidak berniat mempermalukan Gito. Dia hanya tidak suka melihat Kathrina harus menanggung akibat dari sesuatu yang bukan kesalahannya.

Waktu terus berputar hingga tepat jam 11:54 bel istirahat berbunyi, Pak Adrian keluar kelas setelah memberikan beberapa tugas tambahan.

Murid-murid langsung bergerak, sebagian merapikan buku dan sebagian lainnya sudah sibuk membicarakan menu makan siang.

Tepat ketika pintu tertutup, Ollan berseru dari bangkunya sambil meregangkan badannya. "Si Ucup beli burung perkutut!"

Justin yang masih sibuk memasukkan buku kedalam tas miliknya langsung menyambung, "Ups... pengecut!"

Tawa pecah di beberapa sudut kelas.

Christian menoleh ke belakang. Zean yang duduk di sebelah Ollan langsung menutup wajahnya, berusaha menahan tawa.

Namun, suasana berubah ketika Gito tiba-tiba menggebrak meja.

*BRAKKK!*

"MAKSUD KALIAN APA?"

Justin dan Ollan refleks menoleh, lalu saling pandang. Ollan mengerutkan dahi sebelum kembali menatap Gito. "Lau, kenape mpruy?"

Beberapa murid kembali tertawa, tetapi kali ini lebih pelan.

Gito berdiri dengan rahang mengeras. "Kalau mau ngomong, ngomong langsung!"

Justin mengangkat kedua tangan. "Lah, siapa yang nyebut nama lo?"

"Lo nyindir gue!"

Ollan berkedip, lalu menunjuk dirinya sendiri. "Gue? Nyindir? Perasaan gue cuma lagi pantun."

"Udah, Lan," sela Zean, meski sudut bibirnya masih terangkat.

Gito mengalihkan pandangan kepada Christian dan menunjuknya dengan tajam. "Dan lo juga. Nggak usah ikut campur urusan gue sama Kathrina."

Christian yang sejak tadi duduk santai akhirnya mengangkat kepala. "Kalau lo bisa tanggung jawab dari awal, gue juga nggak perlu ikut campur."

Kelas kembali hening Gito masih menatap Christian tajam. "Emang lo pikir lo siapanya Kathrina?"

Christian menghela nafas lalu berdiri tanpa mengalihkan pandangannya. "Gue? gue emang bukan siapa-siapa, gue cuma temennya Kathrina"

Christian duduk sedikit diujung meja sambil memasukkan kedua tangannya kedalam saku celana, kali ini dia berbicara dengan penekanan. "Dan gue, nggak suka temen gue harus dapat masalah karena kesalahan orang lain."

Gito terdiam dengan rahang yang masih mengeras sambil menatap tajam Christian, hingga dia ditarik keluar oleh Daniel. "Udah Git, nggak usah diperpanjang."

Sementara Kathrina, yang duduk tak jauh dari mereka, perlahan menutup bukunya. Dia tidak tahu harus membela siapa kali ini.

Sebab, untuk pertama kalinya, orang yang selama ini selalu dia bela justru membuatnya bertanya-tanya:

Kalau Christian tidak ikut bicara tadi, apakah Gito akan membiarkannya menanggung kesalahan itu sendirian?

Dan yang lebih menyakitkan, Kathrina belum yakin dirinya siap mendengar jawabannya.

Kadang, kita baru melihat perbedaan antara janji dan keberanian ketika keduanya benar-benar diuji.

Gito mungkin tidak berniat membuat Kathrina kesulitan. Namun, niat baik saja tidak selalu cukup untuk memperbaiki akibat dari kelalaian.

Dan Christian?

Dia masih belum tahu mengapa melihat Kathrina berada dalam situasi seperti itu membuatnya tidak bisa tinggal diam.

Yang dia tahu, kali ini dia tidak menyesal sudah bicara.
`},
    
      {title: "SELALU ADA JALANNYA",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Beberapa orang tidak pandai mengucapkan kalimat penghiburan. Mereka hanya akan mencari jalan keluar, memastikan semuanya baik-baik saja, lalu bertingkah seolah tidak pernah melakukan sesuatu yang istimewa."


Diruang kelas itu, Christian masih menatap punggung Gito yang dibawa Daniel keluar kelas. "Udah, Git. Keluar dulu," terdengar suara Daniel dari ambang pintu.

Gito sempat menoleh sekilas ke arah Christian sebelum akhirnya menghilang di balik pintu.

Christian mengembuskan napas, lalu mengalihkan pandangannya ke Kathrina. Gadis itu masih duduk di bangkunya, memainkan ujung pulpen sambil menatap buku di hadapannya. Wajahnya tidak benar-benar menunjukkan kesedihan, tetapi Christian cukup mengenalnya untuk tahu kalau ada sesuatu yang sedang mengganggu pikirannya.

Christian bangkit dari kursi dan berjalan menghampirinya. "Tin."

Kathrina mendongak. "Apa?"

"Udah, nggak usah dipikirin terus."

"Gue nggak mikirin apa-apa."

"Oh, ya? Terus kenapa pulpen lo dari tadi dipegang kuat sampai hampir patah?"

Kathrina buru-buru meletakkan pulpennya. "Apaan, sih. Ini pulpen emang murah."

Christian menahan tawa. "Iya, deh." Dia menarik kursi di depan Kathrina, lalu duduk terbalik dengan kedua tangan bertumpu pada sandarannya. "Pokoknya, nanti pulang kita mampir ke rumah Gito."

Kathrina mengernyit. "Buat apa?"

"Ambil buku lo."

"Lah, katanya dia mau bawa besok."

"Ya, terus?"

"Ya udah, besok aja."

Christian langsung menggeleng. "Nggak. Nanti pulang kita ambil."

"Chris, nggak usah repot-repot. Gue bisa jelasin ke Pak Adrian kalau bukunya ketinggalan."

"Terus kalau besok ternyata bukunya nggak dibawa juga, lo mau jelasin apa lagi?" Kathrina terdiam. Christian mengangkat alis. "Nggak ada alasan kan?"

"Tapi, kan, Gito udah janji."

"Gue nggak bilang dia bakal sengaja nggak bawa. Gue cuma nggak mau lo kena masalah dua kali gara-gara barang yang bahkan bukan lagi di tangan lo."

Nada Christian tetap santai, tetapi kalimatnya membuat Kathrina tidak bisa langsung membantah.

Dia tahu Christian tidak sedang menjelek-jelekkan Gito. Cowok itu hanya ingin memastikan tugasnya aman.

"Kalau nanti Gito bilang mau nganterin sendiri?" tanya Kathrina.

"Bilang aja gue udah terlanjur mau mampir."

"Kalau dia keberatan?"

"Ya, kita mampir sebentar. Nggak bakal bikin rumahnya pindah tempat."

Kathrina akhirnya tertawa kecil. "Lo tuh, ya."

Christian ikut tersenyum. "Gue apaan?"

"Nyebelin."

"Terima kasih."

"Bukan pujian!"

"Gue anggap pujian." Christian bangkit dari kursi, kemudian mengacak pelan rambut Kathrina dua kali. "Udah. Yuk, ke kantin. Jangan sampai lo pingsan gara-gara kebanyakan mikir."

Kathrina langsung bersedekap. "Ih, Christian! Rambut gue!"

Christian hanya tertawa pelan sambil berjalan menuju pintu. "Udah, ayo. Nanti makanannya habis."

"Ya tungguin!" Kathrina buru-buru memasukkan buku dan alat tulis ke dalam tasnya, kemudian menyusul Christian.

Begitu sampai di sampingnya, tanpa berpikir panjang, dia menggandeng lengan Christian. "Ayo."

Langkah Christian mendadak terhenti.

Hanya sebentar.

Cukup sebentar sampai Kathrina sempat menoleh dengan bingung. "Kenapa?"

Christian menatap tangan Kathrina yang melingkar di lengannya, lalu memandang wajah gadis itu. "Nggak." Dia segera kembali berjalan seperti biasa. "Jalan aja."

Kathrina mengangguk dan kembali mengoceh tentang betapa susahnya soal matematika tadi pagi. Christian mendengarkan sambil sesekali menyahut.

Sementara itu, di belakang mereka, Ollan yang menyaksikan kejadian tersebut langsung mengeluarkan siulan panjang. *"Wihiiiiit!"*

Christian menoleh. "Apa lagi, sih, Lan?"

Ollan mengangkat kedua tangan. "Nggak ada. Cuma angin lewat."

Justin menutup mulutnya, berusaha menahan tawa. Zean hanya menggeleng sambil menepuk bahu Ollan, sedangkan Marsha dan Indah yang baru keluar kelas saling bertukar pandang.

Tidak ada yang mengatakan apa-apa. Namun, entah kenapa, mereka semua seolah memahami arah pikiran masing-masing.

Kecuali satu orang yang masih berjalan santai sambil mendengarkan Kathrina mengeluh tentang matematika. Christian Aditama. Si paling tidak merasa sedang melakukan sesuatu yang aneh.

Christian dan Kathrina duduk berhadapan di salah satu meja dekat jendela. Di hadapan mereka terdapat dua porsi makanan dan dua gelas minuman. Kathrina baru saja selesai mengaduk es tehnya ketika dia teringat sesuatu. "Eh, Chris."

"Hm?"

"Puzzle yang kemarin itu..."

Christian mengangkat pandangan dari makanannya. "Kenapa?"

"Kayaknya susah banget."

"Lo udah nyoba?"

"Dikit."

Christian berhenti mengunyah. "Lah?"

Kathrina menunjuk dirinya sendiri dengan ekspresi tidak bersalah. "Gue baru lihat gambarnya lagi semalam. Terus gue pikir, kok kayaknya banyak banget potongannya yang sama."

"Tin, itu namanya puzzle."

"Ya gue tahu!"

"Terus masalahnya apa?"

"Masalahnya, gue takut nggak selesai-selesai."

Christian tertawa kecil. "Baru juga dimulai udah ngeluh aja."

"Makanya gue udah mengantisipasi kesulitan."

"Bahasa lo."

Kathrina mengambil satu potong ayam dari piringnya. "Pokoknya, kalau susah, gue telepon lo."

Christian mengangguk santai. "Ya, telepon aja."

"Serius?"

"Iya."

"Kalau malam?"

"Kalau gue belum tidur."

"Kalau lo udah tidur?"

"Ya jangan telepon."

Kathrina mendelik. "Nyebelin banget!"

Christian tertawa, lalu menyodorkan segelas air putih yang tadi dia ambil dari dispenser kantin. "Minum dulu. Ngomel mulu."

Kathrina menerima gelas itu sambil cemberut. "Gue serius ngomongin puzzle."

"Gue juga serius."

Christian menyandarkan punggung ke kursi. "Kenapa nggak sekalian lo bawa ke sekolah? Biar pas istirahat kita kerjain rame-rame."

Kathrina terdiam terlihat berpikir. Kemudian wajahnya perlahan cerah. "Eh, iya juga!"

Christian mengangguk seolah baru saja memberikan solusi paling sederhana di dunia. "Kan?"

"Bisa, ya?"

"Bisa. Tinggal bawa puzzle-nya."

Kathrina langsung mengambil ponsel, membuka catatan, lalu mengetik sesuatu. Christian melirik layar ponselnya. "Lo ngapain?"

"Bikin pengingat."

"Pengingat buat bawa puzzle?"

"Iya. Takut lupa."

Christian memandangnya beberapa detik, kemudian menggeleng sambil tersenyum. "Ya ampun, Kathrina Airine."

"Apa lagi?"

"Nggak. Lanjutin aja."

Kathrina kembali sibuk dengan ponselnya. Di meja lain, lima pasang mata sedang mengawasi mereka dengan penuh minat.

Ollan, Justin, Zean, Marsha, dan Indah duduk berdekatan di meja yang cukup jauh untuk membuat mereka merasa aman dari pendengaran Christian.

Sayangnya, mereka terlalu sibuk mengamati sampai lupa kalau sesekali kepala mereka muncul bersamaan dari balik tiang pembatas.

"Geser dikit, gue nggak kelihatan," bisik Justin.

"Lo gede sendiri, ya geser badan lo," balas Ollan.

"Lah, kepala lo yang nutupin!"

Marsha mendesah. "Bisa nggak kalian berdua diam?"

Indah tetap mengaduk makanannya, tidak terlalu tertarik pada keributan kecil itu.

Zean menyuap makanannya sambil melirik Christian dan Kathrina dari kejauhan. Lalu dia berkata pelan, hampir seperti berbicara kepada dirinya sendiri. "Dia itu nggak peka sama diri sendiri."

Marsha menoleh. "Maksud lo Christian?"

Zean mengangguk tipis. "Menurut lo?"

Justin ikut melirik ke meja seberang. "Gue kadang bingung sama dia. Kalau sama orang lain, disuruh nemenin beli minum aja males. Sama Kathrina, malah nawarin ngerjain puzzle bareng."

"Karena mereka sahabatan," jawab Indah singkat.

"Gue tahu," kata Justin. "Gue juga nggak bilang mereka pacaran."

Ollan menyeringai. "Tapi kalau gue jadi Christian, gue udah minta bayaran buat jadi tukang ojek, tukang antar makanan, sekaligus teknisi puzzle."

Marsha langsung menatapnya datar. "Untung lo bukan Christian."

"Kenapa?"

"Kasihan Kathrina."

Justin terbahak, sementara Ollan pura-pura tersinggung. Zean tidak ikut tertawa. Dia kembali memperhatikan Christian yang sedang mengambil tisu dan menyerahkannya kepada Kathrina tanpa diminta.

Hal kecil lagi. Sesuatu yang mungkin bahkan tidak disadari Christian sendiri. Zean menunduk, kembali menyuap makanannya.

Dia belum ingin mengusik temannya itu dengan pertanyaan-pertanyaan aneh lagi. Untuk sekarang, dia hanya akan melihat sampai sejauh mana Christian bisa terus menyebut semua itu sebagai kebiasaan.

"Gue penasaran," bisik Marsha.

Justin langsung menoleh. "Penasaran apa?"

"Kalau suatu hari Kathrina punya pacar, Christian bakal gimana?"

Ollan mengangkat alis. "Ya gimana? Paling dia tetap jadi tukang antar-jemput."

"Gue serius, Lan."

"Gue juga serius. Dia kan udah kebiasaan."

Indah meletakkan sendoknya. "Belum tentu. Kalau Kathrina punya pacar, jadwalnya mungkin berubah. Mereka nggak bakal selalu berangkat atau pulang bareng."

Zean mengangguk pelan. "Itu yang gue pikirin."

Justin menatapnya. "Lo pernah nanya ke Christian soal beginian, kan?"

"Pernah."

"Jawabannya?"

"Katanya wajar kalau orang punya kehidupan masing-masing."

Ollan mengangguk-angguk. "Masuk akal."

"Tapi," lanjut Zean, "dia belum pernah benar-benar mikirin apa yang berubah kalau kebiasaan itu berhenti."

Marsha terdiam sebentar. Dia teringat percakapan singkatnya dengan Kathrina beberapa hari lalu, ketika dia asal berkomentar bahwa Christian ternyata cukup menarik.

Saat itu, dia hanya bercanda. Namun, semakin sering dia memperhatikan Christian, semakin dia memahami kenapa Kathrina bisa begitu nyaman berada di dekat cowok itu.

Christian memang tidak banyak menunjukkan perhatian. Tetapi dia selalu menyediakan ruang untuk Kathrina, bahkan ketika dirinya sendiri tidak pernah memikirkan alasan di balik kebiasaan tersebut.

Marsha mengembuskan napas. "Semoga aja mereka nggak saling nyakitin tanpa sadar."

Indah meliriknya. "Kenapa harus saling nyakitin?"

"Karena kadang orang baru sadar ada sesuatu yang penting setelah sesuatu itu berubah."

Zean tidak menjawab.

Di meja seberang, Kathrina baru saja tertawa karena Christian menirukan gaya guru matematika mereka.

Tawa Kathrina terdengar lepas Christian ikut tersenyum, lalu kembali makan seolah tidak ada yang perlu dipikirkan.

Tidak ada tatapan panjang, tidak ada sikap canggung dan tidak ada tanda-tanda bahwa salah satu dari mereka sedang menyimpan sesuatu yang lebih dari persahabatan.

"Eh, mereka mau berdiri!" seru Justin mendadak.

Kelima orang itu serempak menunduk di balik meja. Hening beberapa detik berlalu.

Kemudian terdengar suara Christian dari arah belakang mereka. "Ngapain kalian jongkok semua?"

Kelima kepala langsung terangkat.

Christian berdiri dengan nampan kosong di tangan, menatap mereka satu per satu dengan wajah bingung. Kathrina muncul di sampingnya sambil membawa gelas minuman.

Ollan menjadi orang pertama yang bereaksi. "Peregangan."

Christian mengerutkan dahi. "Di kantin?"

Justin langsung menyambung, "Iya. Buat kesehatan."

Indah memejamkan mata sebentar, menahan rasa malu. Marsha buru-buru berdiri. "Udah, yuk, balik kelas. Bel bentar lagi."

Christian menatap mereka curiga, tetapi akhirnya mengangkat bahu. "Ya udah."

Kathrina melambaikan tangan kepada Marsha dan Indah. "Nanti ketemu di kelas, ya!"

Mereka berdua pergi lebih dulu. Christian mengikuti Kathrina sambil mengingatkan gadis itu agar tidak lupa membawa puzzle besok.

"Iya, Pak!"

"Beneran, jangan sampai lupa."

"Bawel banget!"

"Kalau lupa, jangan telepon gue tengah malam."

Kathrina tertawa. "Lihat nanti!"

Mereka menghilang di balik pintu kantin. Ollan perlahan berdiri tegak, kemudian menatap teman-temannya. "Menurut kalian, kalau kita bilang mereka cocok, Christian bakal ngerti nggak?"

Justin menjawab tanpa berpikir panjang. "Nggak."

Zean menjadi yang terakhir berdiri. Dia memandang ke arah pintu tempat Christian dan Kathrina menghilang. "Ya udah," gumamnya. "Kita lihat aja nanti."

Karena terkadang, jawaban yang paling sulit ditemukan bukanlah jawaban tentang orang lain. Melainkan jawaban tentang diri sendiri.

Hari itu, Christian hanya berniat memastikan tugas Kathrina aman dan membuat sahabatnya kembali tersenyum. Tidak lebih.

Dia belum memahami mengapa melihat Kathrina murung membuatnya ingin segera mencari solusi. Belum pula menyadari bahwa di antara sekian banyak orang yang bisa dia abaikan, selalu ada satu orang yang tidak pernah benar-benar bisa dia biarkan menghadapi masalah sendirian.

Dan sementara Christian terus menganggap semuanya sebagai hal biasa, teman-temannya mulai melihat sesuatu yang bahkan belum terpikirkan olehnya.
`},
      
      {title: "YANG BIASANYA BERSAMAKU",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
"Kadang, yang membuat sesuatu terasa berbeda bukanlah kehadiran seseorang yang baru, melainkan ketika seseorang yang biasanya bersama kita mulai memiliki rencana lain."


Kamis, 15.10 WIB, suara familiar itu kembali terdengar di koridor sekolah.

"CHRIS, TUNGGUIN! KAKI LO KENAPA PANJANG BANGET, SIH?!"

Christian yang sudah beberapa langkah di depan menoleh sambil berjalan mundur. Tasnya tersampir di satu bahu, sementara tangan kanannya sibuk memainkan kunci motor. "Emang kaki gue yang salah apa kaki lo yang kependekan?"

"CHRISTIAN ADITAMA!"

"Kenapa? Mau gue panggilin guru olahraga?"

Kathrina melotot. Langkahnya semakin cepat, nyaris berlari mengejar Christian yang sengaja mempercepat jalannya setiap kali gadis itu hampir menyusul. "ANAK ORANG TUH DARI KECIL DIAJARIN SOPAN SANTUN, BUKAN MALAH JADI MAKHLUK MENYEBALKAN KAYAK LO!"

"Berarti orang tua gue berhasil ngajarin gue jadi makhluk hidup. Kalau lo masih perlu belajar, gue bisa bantu."

"GUE TAMPAR JUGA LO!"

"Pakai tangga dulu, Tin. Tangan lo nggak nyampe."

"YA TUHAN!"

Christian tertawa ketika Kathrina akhirnya berhasil meraih tali tasnya. Gadis itu menariknya ke belakang sampai Christian terpaksa menghentikan langkah.

"Jalan yang bener!" omel Kathrina.

"Lo yang ngajak balapan."

"SIAPA YANG BALAPAN?!"

"Lo. Dari tadi ngejer gue."

"Gue ngejar lo karena lo ninggalin gue!"

"Ya, berarti lo yang ngejar. Gue nggak pernah ngajak balapan."

Kathrina menatapnya selama beberapa detik, mencoba mencari jawaban yang bisa membuat Christian kalah berdebat. Sayangnya, menghadapi Christian Aditama memang membutuhkan kesabaran tingkat tinggi.

Dan Kathrina tidak punya itu. "Nyebelin banget, sumpah."

"Terima kasih."

"Gue nggak muji!"

"Gue anggap aja doa baik."

Christian kembali berjalan, kali ini dengan langkah lebih lambat. Kathrina menyusul sambil mengomel tentang betapa menyebalkannya laki-laki itu, betapa tidak bergunanya hidup kalau setiap hari harus berurusan dengan Christian, dan betapa suatu hari nanti dia akan berhenti berteman dengannya.

Kalimat terakhir itu sudah didengar Christian setidaknya seratus kali. Biasanya, lima menit kemudian Kathrina akan kembali bertanya apakah dia mau dibelikan minuman.

Hari ini mungkin tidak akan berbeda.

"Eh, Chris."

"Hm?"

"Besok lo bawa motor, kan?"

Christian meliriknya. "Emang biasanya gue berangkat naik kuda?"

"Gue nanya baik-baik, tahu!"

"Iya, gue bawa motor. Kenapa?"

"Nggak apa-apa. Nanya doang."

Christian mengangguk seadanya. Mereka melewati lorong menuju parkiran. Beberapa siswa masih berkumpul di depan gedung, sebagian menunggu jemputan, dan sebagian lain baru keluar dari ruang kegiatan ekstrakurikuler.

Kathrina sedang sibuk mencari sesuatu di dalam tasnya ketika langkah mereka melambat.

Di dekat mobil yang terparkir tidak jauh dari gerbang samping, Gito sedang berbicara dengan Daniel. Begitu melihatnya, wajah Kathrina langsung berubah.

Bukan perubahan yang besar, tetapi cukup jelas untuk seseorang yang sudah bertahun-tahun mengenalnya.

Punggungnya mendadak tegak. Tangannya yang tadi sibuk mengaduk isi tas berhenti. Bahkan cara dia berjalan pun berubah, seolah-olah seluruh energi yang beberapa detik lalu dipakai untuk mengomeli Christian kini berpindah ke satu orang.

Christian memperhatikan perubahan itu sambil mengangkat sebelah alis. Nah, mulai lagi.

"Git!" panggil Kathrina.

Gito menoleh. "Oh. Kath."

Satu kata hanya satu kata. Namun, Kathrina tersenyum seolah-olah Gito baru saja memberikan sesuatu yang sangat berharga.

Christian menghela napas kecil, lalu mengikuti Kathrina mendekati mereka.

"Lo mau pulang sekarang?" tanya Kathrina.

"Iya. Kenapa?"

"Eh, buku sejarah gue yang tadi gimana?"

Gito mengangguk. "Ada di rumah. Tadi pagi gue udah bilang, kan? Besok gue bawa."

"Iya, sih, tapi-"

"Tenang aja, Kath. Besok pasti gue bawa. Nggak usah khawatir."

Gito mengatakannya dengan santai, seolah-olah masalah buku yang sempat membuat Kathrina kerepotan itu bukan sesuatu yang perlu dipikirkan lagi.

Dan seperti yang sudah diduga, Kathrina langsung terlihat lebih lega. "Oh, ya udah. Gue kira lo lupa lagi."

"Enggak."

"Beneran, ya? Jangan sampai-"

"Kath."

"Iya?"

"Besok gue bawa."

Kathrina mengangguk cepat. "Oke. Gue percaya sama lo."

Christian yang berdiri di sebelahnya melirik Gito, kemudian melirik Kathrina. Ada jeda singkat sebelum akhirnya dia membuka mulut. "Waktu kita hari ini masih cukup panjang jadi masih ada waktu luang. Biar aman langsung mampir aja."

Senyum Kathrina berhenti selama setengah detik. Gito menoleh ke arah Christian. "Sekarang?"

"Iya." Christian mengangkat bahu. "Rumah lo nggak jauh dari sini, kan? Sekalian ambil bukunya. Biar besok nggak perlu repot-repot lagi."

Kathrina perlahan memalingkan wajah ke arah Christian. Tatapannya menyipit Christian tahu tatapan itu.

Tatapan yang biasanya muncul ketika Kathrina sedang berusaha menyampaikan sesuatu tanpa perlu mengucapkannya keras-keras.

Sayangnya, Christian juga tahu cara paling menyebalkan untuk menanggapi tatapan tersebut. Dia tersenyum. "Apa?"

Kathrina menginjak pelan ujung sepatunya.

Christian langsung meringis. "Anjir, Tin!"

"Ups." Kathrina memasang wajah tidak bersalah. "Nggak sengaja."

"Sepatu gue salah apa?"

"Berdiri di tempat yang salah."

"Logika dari mana?"

"Dari otak gue."

"Pantesan."

Kathrina kembali menginjak sepatunya, kali ini sedikit lebih kuat. "CHRIS!"

Gito tertawa kecil melihat mereka. "Ya udah, kalau kalian nggak keberatan, mampir aja. Buat ambil bukunya sekalian."

"Nah, gitu dong," jawab Christian.

Kathrina langsung menoleh kepadanya. "Siapa yang bilang gue mau mampir?"

Christian memandangnya datar. "Lo."

"Kapan?"

"Barusan."

"Gue nggak pernah bilang!"

"Belum. Tapi muka lo udah bilang iya."

"Gue benci banget sama lo."

"Besok juga lupa."

Daniel yang sejak tadi memperhatikan mereka akhirnya ikut bicara. "Kalau kalian mau mampir, nanti masuk aja. Gue juga masih di rumah Gito nanti."

"Boleh, ya, Niel?" tanya Kathrina.

Daniel tersenyum. "Boleh. Memangnya kenapa? Lagian itu rumahnya Gito, bukan rumah gue"

"Nggak. Takut ganggu aja."

"Kalau ganggu, dari tadi gue udah usir Christian duluan."

"Lah, kenapa gue?" protes Christian.

"Karena kayaknya yang paling berisik di antara kalian itu lo."

Christian mendecakkan lidah. "Dua lawan satu. Curang."

"Makanya jangan nyebelin," balas Kathrina.

Gito membuka pintu mobilnya untuk mengambil sesuatu yang tertinggal di kursi belakang sebelum akhirnya menutupnya kembali. "Kalau gitu, ikutin gue aja atau mau naik mobil gue?"

Christian menggeleng. "Nggak usah. Gue bawa motor."

"Gue juga bawa motor," kata Kathrina cepat.

Christian menatapnya. "Bawa motor?"

"Ya, gue kan ikut lo."

"Emang gue ngajak lo?"

"CHRIS!"

Gito tertawa lagi. "Ya udah. Kalian ikutin gue aja. Nanti sampai rumah gue kasih minum dulu."

Kathrina mengangguk antusias Christian hanya menghela napas. Lima menit lalu, gadis itu hampir memutuskan pertemanan mereka hanya karena dia berjalan terlalu cepat.

Sekarang, demi Gito, dia rela mampir ke rumah orang tanpa banyak pertimbangan. Benar-benar konsisten. Setidaknya dalam hal yang berkaitan dengan Gito.

Setelah beberapa menit perjalanan akhirnya mereka sampai didepan rumah Gito. Christian sudah memarkirkan motornya dan berjalan menyusul Kathrina, Gito dan Daniel.

"Duduk aja. Gue ambil bukunya dulu." Gito menghilang ke arah lantai dua setelah mengantar mereka masuk ke ruang tamu.

Kathrina duduk di sofa dengan tas di pangkuan. Christian memilih kursi tunggal di sebelahnya, sementara Daniel yang baru selesai mengambil minum dari dapur kembali membawa tiga gelas.

"Ini," katanya sambil menyerahkan gelas kepada Kathrina dan Christian.

"Makasih, Niel," ujar Kathrina.

Christian menerima gelasnya. "Makasih."

Daniel duduk di sofa seberang mereka.

Untuk beberapa saat, ruang tamu itu hanya diisi suara televisi yang menyala pelan dan bunyi kendaraan dari luar rumah.

Kathrina sibuk melihat-lihat pajangan di meja. Sesekali dia melirik tangga, seolah-olah berharap Gito segera muncul.

Christian menyadarinya. "Lo mau naik sekalian nyariin?"

Kathrina langsung menoleh. "Apaan, sih?"

"Dari tadi ngeliatin tangga mulu."

"Gue cuma lihat jam."

Christian melirik jam dinding. "Jamnya di sebelah sana, Kath."

Kathrina mengikuti arah telunjuknya, lalu buru-buru mengambil gelas. "Bacot."

Christian tertawa kecil. Daniel memperhatikan interaksi mereka dengan ekspresi yang sulit ditebak. Pandangannya berpindah dari Kathrina ke Christian, kemudian kembali lagi ke Kathrina.

Sepertinya ada sesuatu yang sedang dipikirkannya. Dan ketika Daniel akhirnya membuka mulut, pertanyaannya membuat Kathrina hampir tersedak.

"Kalian pacaran?"

Christian yang sedang minum berhenti di tengah gerakan. Kathrina langsung menoleh begitu cepat sampai rambutnya ikut bergerak.

"HAH?!"

Daniel berkedip santai. "Pacaran."

"APANYA YANG PACARAN?!"

"Ya, kalian."

"ENGGAK!" Jawaban Kathrina keluar begitu cepat sampai Christian menoleh kepadanya. Bukan karena tersinggung. Dia cuma heran kenapa gadis itu menjawab seolah-olah Daniel baru saja menuduhnya melakukan tindak kriminal.

"Buset," gumam Christian. "Nggak usah teriak juga kali."

"LO DIAM!"

"Gue nggak ngomong apa-apa."

"Dari tadi muka lo udah ngomong!"

Christian mengerutkan kening. "Muka gue salah lagi?"

Daniel tertawa pelan. "Gue cuma nanya. Soalnya kalian kelihatan deket banget."

"Ya emang deket!" jawab Kathrina. "Kita sahabatan dari lama!"

"Iya," sambung Christian, mengangguk. "Dia temen gue."

Daniel menatap Christian beberapa detik. "Temen?"

"Iya. Kenapa?"

"Nggak apa-apa." Jawaban Daniel justru membuat Christian semakin penasaran.

"Terus kenapa nanya?"

"Karena penasaran."

"Penasaran apanya?"

"Penasaran aja."

Christian mendecakkan lidah. "Jawaban lo kayak guru BK."

Kathrina yang mulai tenang akhirnya ikut bicara. "Lagipula, gue suka sama orang lain."

Kalimat itu membuat Daniel mengalihkan pandangannya kepada Kathrina.

Christian, yang tadinya hendak mengambil gelas lagi, berhenti sebentar sebelum kembali bersandar.

"Oh, iya," kata Daniel. "Gito, kan?"

Kathrina langsung tersenyum malu-malu. "Iya."

"Udah sejauh mana?"

"Apanya?"

"Hubungan kalian."

Kathrina menggaruk pipinya. "Ya... belum ada hubungan apa-apa, sih."

"Terus dia tahu lo suka sama dia?"

Kathrina terdiam, senyumnya perlahan memudar. Christian memperhatikan perubahan itu sekilas, tetapi tidak menyela.

"Kayaknya belum," jawab Kathrina akhirnya. "Maksud gue, gue juga nggak pernah bilang langsung."

"Kenapa?"

"Ya, belum berani aja."

Daniel mengangguk pelan. "Oh."

Kathrina kembali memainkan ujung tali tasnya. "Tapi kita lumayan deket, kok."

Daniel tidak langsung menjawab. "Kalau menurut lo begitu, ya bagus."

Entah kenapa, jawaban itu terdengar sedikit berbeda dari respons yang diharapkan Kathrina.

Namun, sebelum gadis itu sempat memikirkan lebih jauh, Christian sudah menyodorkan gelasnya ke arah Daniel.

"Niel, boleh tambah air?"

Daniel menoleh. "Ambil sendiri, Chris. Dapurnya di sana."

"Lah, tamu disuruh kerja."

"Lo bukan tamu. Lo udah kayak penghuni rumah."

"Ya berarti harusnya dilayanin."

"Dasar nggak tahu malu."

Kathrina tertawa zuasana yang sempat terasa canggung kembali mencair.

Tidak lama kemudian, terdengar langkah kaki dari tangga. Gito muncul sambil membawa buku sejarah milik Kathrina dan sebuah buku catatan lain. "Nih, Kath."

Kathrina langsung berdiri. "Buku gue!"

Gito menyerahkannya. "Maaf, ya, tadi pagi jadi bikin lo repot."

Kathrina menerima buku itu dengan kedua tangan. "Nggak apa-apa! Yang penting udah ketemu."

"Gue tadi sempat nyari di kamar, ternyata ketumpuk buku lain."

"Gapapa, Git. Serius."

Gito tersenyum kecil. "Makasih udah mau ngerti."

Kathrina balas tersenyum. Dan lagi-lagi, hanya karena sebuah senyuman sederhana, gadis itu terlihat seperti baru mendapatkan kabar baik yang sudah ditunggu-tunggu sejak lama.

Christian mengamati sebentar, kemudian mengalihkan pandangan ke arah jam dinding. "Udah jam empat lewat," katanya. "Kita pulang, Tin?"

Kathrina menoleh. "Sebentar, dong."

Christian mengangkat alis. "Ngapain lagi?"

"Ya ngobrol dulu. Masa datang langsung pulang?"

"Bukunya udah ada."

"Chris!"

Gito tertawa. "Udah, ngobrol aja dulu. Gue juga belum ngapa-ngapain."

Christian mengangkat kedua tangannya. "Terserah."

Dia kembali duduk, sementara Kathrina melanjutkan percakapan dengan Gito tentang buku sejarah, tugas yang belum selesai, dan beberapa hal lain yang menurut Christian sebenarnya bisa dibicarakan lewat pesan singkat. Namun, Christian tidak mengatakan apa-apa.

Dia hanya membuka ponselnya dan membaca beberapa pesan di grup kelas.

Sampai beberapa menit kemudian, Gito mendadak berkata, "Oh iya, Kath."

"Hm?"

"Besok gue jemput mau?"

Jempol Christian berhenti bergerak di atas layar ponselnya. Dia reflek mengangkat kepala.

Kathrina sendiri terlihat terkejut. "Jemput?"

"Iya. Pagi-pagi. Sekalian berangkat sekolah bareng."

Senyum Kathrina muncul perlahan. "Serius, Git?"

"Iya. Rumah lo searah sedikit dari rumah gue, kan? Daripada lo repot."

"MAU!" Jawabannya terlalu cepat.

Bahkan Gito sempat tertawa melihat antusiasmenya. "Oke. Nanti gue kabarin jam berapa."

"Oke, oke! Gue tunggu!"

Christian mengerutkan dahi. Gerakan itu terjadi begitu saja. Alisnya bertaut, dahinya berkerut, dan pandangannya sempat berpindah dari Gito ke Kathrina.

Dia sendiri tidak terlalu memikirkannya. Mungkin karena besok mereka tidak akan berangkat bersama seperti biasanya.

Mungkin karena Kathrina pasti akan mengirim pesan sejak pagi, menanyakan hal-hal yang sebenarnya bisa dia cari sendiri.

Atau mungkin karena dia sudah terbiasa mengatur waktu berangkat bersama gadis itu, sehingga perubahan jadwal mendadak terasa merepotkan.

"Chris?" Suara Daniel membuatnya tersadar.

"Apa?"

"Lo kenapa?"

"Nggak kenapa-kenapa."

Daniel melirik dahinya. "Dahi lo kayak orang lagi mikirin utang."

Christian langsung mengusap dahinya. "Apaan, sih. Kepanasan kali."

"Di ruangan ber-AC?"

"AC-nya kurang dingin."

Daniel menatapnya dengan ekspresi datar Christian membalas tatapan itu. "Kenapa?"

"Nggak."

"Jangan ikutan aneh kayak yang lain, deh."

Daniel tertawa kecil.

Sementara itu, Kathrina masih sibuk membicarakan rencana penjemputan besok dengan Gito.

Christian kembali menunduk menatap ponselnya.

Anehnya, pesan di layar yang tadi masih bisa dibaca dengan jelas sekarang terasa tidak menarik sama sekali. Dia mengunci layar ponsel kemudian memasukkannya ke saku. Lalu mengambil gelas dan meminum sisa airnya.

Tidak ada yang istimewa besok Kathrina berangkat dengan Gito. Lalu dia berangkat sendiri. Sederhana. Seharusnya tidak ada yang perlu dipikirkan.

────────── ⋆｡°✩°｡⋆ ──────────

Diperjalanan pulang suara Kathrina kembali terdengar. "CHRIS, PELAN-PELAN!"

"Lo yang nyuruh buru-buru!"

"BUKAN BERARTI LO HARUS KAYAK PEMBALAP!"

Kathrina duduk di belakang Christian sambil memegangi sisi jaketnya. Motor Christian melaju dengan kecepatan normal, tetapi bagi Kathrina, setiap kendaraan yang sedikit lebih cepat dari biasanya selalu terasa seperti ancaman bagi keselamatan hidupnya.

Christian meliriknya melalui spion. "Pegangan yang bener, Tin."

"INI UDAH!"

"Terus jangan teriak di kuping gue."

"YA KALAU LO NGGAK NYETIR KAYAK ORANG KESURUPAN—"

"Gue turunin di sini, ya?"

Kathrina langsung diam. Dua detik kemudian, dia kembali bicara. "Chris."

"Apa lagi?"

"Besok lo berangkat jam berapa?"

Christian terdiam sejenak. "Ya kayak biasanya."

"Oh."

"Kenapa?"

"Nggak apa-apa." Christian mengangguk.

Beberapa meter kemudian, Kathrina kembali membuka mulut. "Kalau gue nggak bareng lo besok, lo berangkat sama siapa?"

"Sendiri."

"Lah, nggak bareng Zean?"

"Mungkin."

Kathrina mencubit pelan sisi jaketnya. "Jawab yang bener, napa!"

"Ya, gue berangkat sendiri kalau nggak ada yang bisa diajak."

Entah kenapa itu membuat Kathrina terdiam. Christian tidak melihat wajahnya, tetapi dari spion dia bisa melihat gadis itu sedang memikirkan sesuatu.

Beberapa saat kemudian, Kathrina tertawa kecil. "Tumben lo nggak protes gue berangkat sama Gito."

Christian mengerutkan dahi. "Emang gue harus protes?"

"Biasanya lo suka bilang gue bakal telat kalau berangkat sama orang lain."

"Karena lo emang sering telat."

"HEH!"

"Nggak usah marah-marah ya, gue ngomongin fakta."

Kathrina mendengus. "Pokoknya besok gue berangkat sama Gito."

"Iya."

"Dia yang jemput gue."

"Iya, Kath. Gue dengar."

"Lo nggak kaget?"

Christian melirik spion lagi. "Kenapa harus kaget? Bagus, dong. Lo kan suka sama dia."

Kalimat itu diucapkan dengan nada biasa. Tidak ada sindiran, tidak ada penekanan. Christian memang menganggapnya hal yang sesederhana itu.

Kathrina tersenyum sendiri. "Iya, sih."

Kemudian, setelah beberapa detik, dia kembali bicara. "Menurut lo, dia ngajak jemput gue karena apa?"

Christian menghela napas. Mulai. "Karena mau jemput lo?"

"Chris!"

"Terus gue harus jawab apa?"

"Ya, menurut lo kenapa?"

Christian berpikir sebentar. "Mungkin karena rumah kalian searah."

Kathrina langsung mencubit jaketnya lebih keras. "Lo tuh nggak romantis banget, ya!"

"Lah, emang gue siapa? Penulis novel?"

"Gue serius!"

"Gue juga serius. Dia sendiri yang bilang rumah kalian searah." Kathrina terdiam beberapa saat. Christian kembali melanjutkan perjalanan.

Di belakangnya, gadis itu mulai berbicara tentang kemungkinan-kemungkinan lain.

Mungkin Gito memang ingin menghabiskan waktu bersamanya. Mungkin Gito mulai memperhatikannya. Mungkin ajakan menjemput itu bisa menjadi sesuatu. Christian mendengarkan tanpa banyak komentar.

Sesekali dia menjawab pendek, sesekali hanya bergumam, dan sesekali mengingatkan Kathrina agar tidak terlalu banyak bergerak saat motor sedang berjalan.

Namun, ada satu hal yang tidak dia katakan. Bahwa dia sudah tahu gadis itu akan terus memikirkan ajakan sederhana tadi sampai malam.

Dan kemungkinan besar, Christian pula yang akan menjadi orang pertama yang menerima semua ceritanya. Seperti biasanya.

Kamis, 19.36 WIB. Kathrina yang duduk diujung kasurnya mengambil Hp yang berada di atas nakas, lalu membuka room chat dengan Christian.
🌺 Kathrina: *"CHRISSSSSSSS"*
🐟 Christian: *"Kathrina Airine, matiin capslock lo. Mata gue perih."*
🌺 Kathrina: *"GUE MAU CERITA"*
🐟 Christian: *"Ya cerita aja. Kenapa harus pake capslock?"*
🌺 Kathrina: *"GITO BESOK JEMPUT GUEEEEE"*
🐟 Christian: *"Iya. Tadi gue ada di sana."*

🌺 Kathrina: *"LO TUH BISA GA SIH IKUT SENENG DIKIT"*
🐟 Christian: *"Selamat."*
🌺 Kathrina: *"KAYAK ORANG NGUCAPIN SELAMAT KE TEMEN YANG MENANG UNDIAN"*
🐟 Christian: *"Emang lo menang undian?"*
🌺 Kathrina: *"CHRIS."*
🐟 Christian: *"Apa, Tin?"*
🌺 Kathrina: *"Menurut lo gue harus pake baju apa besok?"*

🐟 Christian: *"Kenapa lo mikirin baju, kita punya seragam sekolah."*
🌺 Kathrina: *"GUE TAU GUE PAKE SERAGAM 😭"*
🐟 Christian: *"Terus kenapa nanya?"*
🌺 Kathrina: *"Maksud gue aksesorisnya Chris, YA TUHAN NGGAK NGERTI BANGET SIH."*
🐟 Christian: *"Gue belum pernah lihat orang panik gara-gara dijemput cowok."*
🌺 Kathrina: *"INI BEDA."*
🐟 Christian: *"Bedanya apa?"*

🌺 Kathrina: *"YA KARENA GITO."*
🐟 Christian: *"Oh."*
🌺 Kathrina: *"JANGAN OH DOANG."*
🐟 Christian: *"Terus mau gue jawab apa?"*
🌺 Kathrina: *"KAMU CANTIK KOK KATHRINA SEMOGA BESOK GITONYA MAKIN SUKA SAMA KAMU"*
🐟 Christian: *"Lo nyuruh gue ngetik apa?"*
🌺 Kathrina: *"ITU KALIMAT YANG HARUSNYA LO KETIK DARI TADI."*

🐟 Christian: *"Lo cantik kok Kathrina semoga besok Gitonya makin suka sama lo."*
🌺 Kathrina: *"😭😭😭😭😭😭😭"*
🌺 Kathrina: *"GUE TERHARU."*
🐟 Christian: *"Padahal gue cuma nurutin perintah."*
🌺 Kathrina: *"TETEP AJA."*
🐟 Christian: *"Sekarang tidur. Besok sekolah."*
🌺 Kathrina: *"BELUM MAU TIDUR."*

🐟 Christian: *"Besok kalau telat, jangan salahin gue."*
🌺 Kathrina: *"KAN BESOK GUE DIJEMPUT GITO."*
🐟 Christian: *"Nah. Bagus. Jadi gue nggak perlu nungguin lo."*
🌺 Kathrina: *"KOK KEDENGERANNYA KAYAK LO SENENG GUE NGGAK BARENG LO?"*
🐟 Christian: *"Emang gue harus sedih?"*
🌺 Kathrina: *"YA NGGAK JUGA SIH."*
🌺 Kathrina: *"TAPI BIASANYA KITA BERANGKAT BARENG."*

🐟 Christian: *"Besok doang, Tin."*
🌺 Kathrina: *"IYA SIH."*
🐟 Christian: *"Udah. Tidur."*
🌺 Kathrina: *"BESOK GUE CERITA LAGI."*
🐟 Christian: *"Kalau nggak ada cerita, jangan ngarang."*
🌺 Kathrina: *"GUE GA PERNAH NGARANG."*
🐟 Christian: *"Kemarin lo bilang Gito senyum ke lo selama lima detik."*

🌺 Kathrina: *"EMANG IYA."*
🐟 Christian: *"Ternyata dia lagi lihat jam di belakang lo."*
🌺 Kathrina: *"DIAM."*
🐟 Christian: *"Tidur."*
🌺 Kathrina: *"GOOD NIGHT CHRIS 🤍"*
🐟 Christian: *"Night, Tin."*

Pagi harinya, alarm ponsel Christian berbunyi untuk ketiga kalinya. Dia membuka mata dengan malas, meraih ponsel di meja samping tempat tidur, lalu mematikan alarm tersebut.

Layar ponselnya menampilkan beberapa notifikasi. Salah satunya berasal dari grup kecil mereka. Zean mengirimkan pesan pada pukul 05.31.
────────── ⋆｡°✩°｡⋆ ──────────
Group Chat - manusia-manusia tidak tenang
────────── ⋆｡°✩°｡⋆ ──────────
🦊Zean: *"Udah pada bangun?"*
🎮Justin: *"ANJIR SIAPA YANG CHAT JAM SETENGAH ENAM"*
🦖Ollan: *"Orang yang hidupnya tidak tenang."*
🦊Zean: *"Chris, hari ini berangkat sendiri?"*

Christian membaca pesan itu sambil mengucek mata.
🐟 Christian: *"Iya."*
🦊Zean: *"Tumben."*
🐟 Christian: *"Tumben apanya?"*
🦊Zean: *"Biasanya ada yang lo tungguin."*
🎮Justin: *"OOOOOOOOOOO"*
🦖Ollan: *"Pagi-pagi udah ada bahan."*
🐟 Christian: *"Bacot."*

🦊Zean: *"Santai. Gue cuma nanya."*
🐟 Christian: *"Iya, gue sendiri. Lo jadi bareng Justin?"*
🦊Zean: *"Jadi."*
🎮Justin: *"GUE YANG NYETIR."*
🦊Zean: *"Makanya gue berdoa dari tadi."*
🦖Ollan: *"Gue berangkat sendiri. Ketemu di sekolah."*
Christian meletakkan ponselnya kembali ke kasur. Hari ini tidak ada Kathrina yang menelepon hanya untuk memastikan dia sudah bangun.

Tidak ada pesan berisi keluhan karena dia terlambat membalas. Tidak ada suara gadis itu yang berteriak dari depan rumahnya karena Christian belum keluar.

Aneh juga.

Biasanya, bahkan sebelum dia benar-benar sadar, Kathrina sudah berhasil membuat paginya berisik.

Christian duduk, mengambil handuk, lalu berjalan menuju kamar mandi.

Tidak masalah. Sekali-kali pagi yang tenang juga bagus. Setidaknya, begitu pikirnya.

Sampai beberapa menit kemudian, ketika sedang memakai seragam, dia tanpa sadar membuka ruang obrolan Kathrina.

Pesan terakhir mereka masih berakhir dengan ucapan selamat malam. Christian menatap layar sebentar. Kemudian mengetik.

🐟 Christian: *"Udah bangun?"*

Dia baru hendak mengirimkannya ketika berhenti. Kenapa dia harus memastikan Kathrina bangun?

Gito yang menjemput, bukan dia. Christian menghapus pesan itu, mengunci ponsel, kemudian mengambil tasnya.

Lima menit kemudian, dia kembali membuka ponsel. Tidak ada pesan baru dari Kathrina.

"Ya ampun," gumamnya kepada diri sendiri.

Dia memasukkan ponsel ke saku dan keluar kamar. Hari ini dia akan berangkat sekolah sendiri. Dan seharusnya, itu bukan masalah besar.

────────── ⋆｡°✩°｡⋆ ──────────

Jumat, 06.23 WIB, Christian mengendarai motornya dengan santai. Udara pagi masih cukup sejuk, lalu lintas belum terlalu padat, dan perjalanan yang biasanya diisi suara Kathrina kini terasa lebih sunyi.

Tidak buruk dia bisa mendengarkan musik dari earphone sebelah yang terhubung ke helmnya, menikmati jalanan, dan berangkat tanpa perlu berhenti dua kali hanya karena seseorang mengaku lupa membawa botol minum.

Christian bahkan berhasil melewati dua persimpangan tanpa menerima satu pun pesan berisi huruf kapital. Sebuah pencapaian.

Ketika berhenti di lampu merah, dia melihat sebuah motor berhenti di sampingnya. Zean yang mengendarai motor itu mengangkat tangan. Justin duduk di belakang sambil mengunyah roti.

"PAGI, PENGANTIN BARU!" teriak Justin.

Christian menoleh dengan ekspresi datar. "Lo sarapan pakai apa sampai otak lo begitu?"

Justin tertawa sampai hampir menjatuhkan rotinya. Zean hanya menggeleng. "Udah, jangan diladenin. Dari rumah dia emang begitu."

"Gue denger, ya!" protes Justin.

Lampu berubah hijau. Mereka kembali melaju. Beberapa menit kemudian, Ollan menyusul dari jalan sebelah. Dia mengangkat tangan sekilas ketika berhasil menyamakan kecepatan dengan mereka, lalu memberi isyarat agar mereka berhenti di depan minimarket. Christian memperlambat motor.

"Kenapa?" tanyanya ketika mereka berhenti.

Ollan menunjuk ke arah seberang jalan. Di sana, sebuah mobil berwarna putih terparkir di bahu jalan. Kap mesinnya terbuka, sementara dua orang gadis berdiri di dekatnya.

Marsha sedang menelepon seseorang dengan wajah kebingungan.

Indah berdiri di samping mobil sambil memegangi tas dan menatap mesin kendaraan itu seolah-olah berharap benda tersebut bisa memperbaiki dirinya sendiri jika ditatap cukup lama.

Justin langsung bersiul. "Wah, wah. Ada yang butuh pertolongan."

"Jangan mulai," kata Zean.

"Gue belum mulai apa-apa."

"Mulut lo udah mulai."

Ollan mengarahkan motornya mendekat. "Sha! Ndah! Kenapa?"

Marsha langsung menoleh. "OLLAN!"

Nada suaranya terdengar seperti seseorang yang baru menemukan jalan keluar dari masalah besar.

"Mobilnya kenapa?" tanya Christian setelah ikut berhenti.

Marsha menghela napas panjang. "Dari tadi tiba-tiba mati. Awalnya masih bisa jalan, terus pas berhenti di lampu merah, mesinnya nggak mau nyala lagi."

Indah menyilangkan tangan. "Udah dicoba berkali-kali. Tetep nggak bisa."

"Udah telepon bengkel?" tanya Zean.

"Udah. Katanya mekaniknya masih di perjalanan," jawab Marsha. "Tapi kalau nunggu di sini, kita bisa telat."

Ollan melirik jam tangannya. "Sekarang udah jam berapa?"

"Enam lewat tiga puluh," jawab Indah.

Justin langsung berseru, "MATI KITA!"

Zean menoleh kepadanya. "Yang telat lo, bukan kita."

"Ya kan kita berangkat bareng!"

"Terus?"

Justin menggeleng dramatis. "Persahabatan kalian menyedihkan."

Christian mengembuskan napas. "Udah. Kalian ikut aja sama kita. Mobilnya nanti diurus mekanik."

Marsha terlihat lega. "Serius, Chris?"

"Iya. Daripada kalian nunggu di sini."

Ollan mengangguk. "Marsha sama gue aja. Indah, lo-"

"Gue sama siapa?" potong Indah.

Ollan menatap Christian, lalu Zean dan Justin. Zean mengangkat tangan. "Gue udah bawa Justin."

Justin langsung memeluk pinggang Zean dari belakang. "JANGAN PISAHKAN KAMI!"

"Lepas, anjir!"

Indah menatap mereka dengan wajah jijik. "Gue nggak mau naik sama orang yang penumpangnya kayak begitu."

"Terus mau naik sama siapa?" tanya Ollan.

Indah menunjuk Christian. "Christian."

Christian menoleh dan ternyata Marsha sudah dada disebelahnya. "Gue udah bawa Marsha."

"Lah, terus?" Indah mendesah. "Ya udah, gue sama Ollan aja. Daripada harus denger Justin teriak sepanjang jalan."

Justin langsung tersinggung. "GUE NGGAK SEBERISIK ITU!"

Semua orang menatapnya Justin terdiam. "...Oke, mungkin sedikit."

Akhirnya, mereka membagi posisi. Marsha naik bersama Christian, sedangkan Indah dibonceng Ollan.

Zean tetap bersama Justin, yang sepanjang persiapan masih sibuk mengeluh karena harus mengorbankan posisi duduk paling nyaman demi keselamatan persahabatan mereka.

Sebelum berangkat, Christian memastikan Marsha sudah duduk dengan benar. "Pegang yang kuat, Sha. Jangan sampai jatuh."

Marsha mengangguk. "Oke. Makasih banget, ya."

"Ya, santai aja."

Motor mereka mulai bergerak. Di belakang Christian, Marsha sempat terdiam beberapa saat sebelum akhirnya berbicara. "Biasanya Kathrina sama lo, kan?"

Christian mengangguk. "Iya."

"Hari ini dia nggak bareng lo?"

"Dia dijemput Gito."

"Oh." Ada jeda singkat Marsha tidak langsung melanjutkan percakapan, tetapi Christian bisa merasakan gadis itu sedang menahan senyum.

"Kenapa?" tanya Christian akhirnya.

"Nggak."

"Kalau mau ngomong, ngomong aja."

Marsha tertawa kecil. "Enggak. Gue cuma baru sadar ternyata bisa juga ya, lo berangkat tanpa Kathrina."

Christian mengerutkan dahi. "Emang kenapa? Dia bukan anak kecil."

"Iya, gue tahu."

"Terus?"

"Enggak apa-apa, Chris."

Christian mendengus. Pagi-pagi semua orang memang punya hobi aneh. Zean menggodanya, Justin berisik, dan sekarang Marsha juga mulai ikut-ikutan. Padahal dia cuma mengantar teman yang mobilnya mogok. Apa susahnya memahami hal sesederhana itu?

Jumat, 06.51 WIB, Christian memarkir motornya di tempat biasa. Marsha turun dan segera merapikan seragamnya sebelum melepas helm pinjaman. "Makasih, Chris. Beneran. Kalau tadi nggak ketemu kalian, mungkin gue sama Indah masih di pinggir jalan."

Christian menerima helmnya. "Udah, nggak usah dipikirin. Nanti kabarin kalau mobilnya udah beres."

Marsha tersenyum. "Oke."

Tidak lama kemudian, Ollan datang bersama Indah. Di belakang mereka, Zean dan Justin juga menyusul.

Justin turun dari motor sambil mengangkat kedua tangan. "AKHIRNYA SAMPAI!"

Zean mematikan mesin. "Perjalanan sepuluh menit."

"Sepuluh menit penuh penderitaan."

"Lo tidur sepanjang jalan."

"Penderitaan batin."

Indah mendengus. "Gue heran kenapa ada orang bisa ngomong sebanyak itu sebelum jam tujuh pagi."

"Karena gue punya bakat," jawab Justin bangga.

"Bakat bikin orang pengin pindah sekolah?"

Ollan langsung tertawa.

Justin menatap Indah dengan ekspresi terluka. "Lo jahat banget, Ndah."

"Terima kasih."

Christian sedang mengunci motornya ketika pandangannya tanpa sengaja tertuju ke gerbang sekolah.

Sebuah mobil berwarna hitam memasuki area parkir. Christian mengenali mobil itu.

Mobil Gito.

Dia tidak tahu kenapa langsung memperhatikannya. Mungkin karena mobil itu cukup mudah dikenali. Atau karena Kathrina sedang duduk di kursi penumpang.

Gito memarkirkan mobilnya tidak jauh dari pintu masuk gedung utama. Kathrina turun sambil tersenyum lebar, kemudian membungkuk sedikit untuk mengatakan sesuatu melalui jendela yang terbuka. Gito membalas perkataannya.

Kathrina tertawa kemudian Gito menyerahkan sesuatu dari dalam mobil-sebuah kantong kertas kecil yang tidak bisa dilihat Christian dengan jelas dari kejauhan.

Kathrina menerimanya dengan kedua tangan, wajahnya langsung berbinar. Christian terdiam.

Bukan karena sesuatu yang istimewa. Dia hanya tidak tahu apa yang diberikan Gito kepada Kathrina. Mungkin sarapan, minuman atau ssesuatu yang lain.

"Anjay." Suara Zean terdengar tepat di sampingnya.

Christian menoleh.

Zean mengikuti arah pandangannya, lalu tersenyum miring. "Temen lo nggak kepanasan lagi karena sekarang dia pake mobil."

Christian mengerutkan dahi. "Apaan?"

Zean menunjuk mobil Gito dengan dagunya. "Itu. Biasanya kalau berangkat sama lo, Kathrina kepanasan di motor. Sekarang udah naik mobil. Adem, ber-AC, bisa duduk manis. Hidupnya meningkat."

Justin yang mendengar percakapan itu langsung menyambar. "WADUH! UPGRADE TRANSPORTASI!"

Ollan ikut menoleh ke arah mobil Gito. "Pantesan senyum-senyum. Ternyata dijemput pakai fasilitas premium."

Indah memutar bola matanya. "Mobil biasa juga kali. Kalian lebay."

"Biarin," kata Justin. "Gue sedang mengamati perkembangan sosial teman kita."

"Perkembangan sosial apaan?"

"Dari motor ke mobil."

"Justin, sumpah, ya."

Zean tidak lagi menghiraukan mereka. Pandangannya masih tertuju kepada Christian. "Gimana, Chris? Besok-besok lo harus beli mobil juga, nih?"

Christian mendengus. "Buat apa?"

"Ya biar bisa jemput Kathrina."

"Dia punya kaki."

Justin langsung tertawa keras. "JAWABAN ORANG YANG TIDAK MAU KALAH!"

"Berisik."

"Padahal kalau lo mau, gue bisa jadi saksi pernikahan kalian nanti."

Christian menoleh tajam. "Lo mau gue jadiin saksi pemakaman lo?"

Justin langsung bersembunyi di belakang Zean. "ZEAN, SAHABAT LO MENGANCAM NYAWA GUE!"

"Karena lo nyari masalah."

Di sisi lain parkiran, Gito sudah turun dari mobil. Dia mengunci pintunya, lalu berjalan bersama Kathrina menuju gedung utama.

Kathrina masih memegang kantong kertas tadi. Begitu melihat teman-temannya, dia melambaikan tangan dengan antusias. "PAGIIII!"

"Pagi, orang kaya!" seru Justin.

Kathrina mengerutkan dahi. "Apaan, sih?"

"Sekarang udah naik mobil. Lupa sama rakyat jelata yang naik motor?"

Kathrina langsung memutar bola mata. "Justin, pagi-pagi jangan cari masalah."

"Gue cuma kagum. Gito baik banget, ya. Dijemput, dibawain sesuatu lagi."

Wajah Kathrina memerah sedikit. "Ini cuma roti!"

Zean mengangkat alis. "Wah. Sarapan juga?"

Kathrina mengangguk cepat. "Iya. Tadi Gito bilang gue belum tentu sempat sarapan di rumah, jadi dia sekalian beliin."

Justin memegangi dadanya. "YA TUHAN. PERHATIAN KECIL."

"Justin!"

"Gue terharu."

"Gue lempar roti ini ke muka lo, ya!"

Justin langsung mundur sambil tertawa. Gito yang berdiri di samping Kathrina hanya tersenyum. "Udah, jangan digangguin terus."

"Nah!" Kathrina menunjuk Gito. "Dengar, tuh!"

Justin mengangkat kedua tangan. "Baik, baik. Gue mundur. Selamat menikmati sarapan romantis."

"GUE TENDANG LO!"

Keributan itu membuat beberapa siswa yang melintas menoleh. Christian hanya berdiri di samping motornya, memperhatikan mereka sekilas.

Kathrina terlihat bahagia itu hal yang bagus.

Dia memang sudah lama menyukai Gito. Kalau sekarang Gito mulai memberikan perhatian lebih, bukankah seharusnya Christian ikut senang?

Seharusnya begitu.

Namun, ketika Kathrina kemudian berjalan mendekatinya, hal pertama yang keluar dari mulut gadis itu justru membuat Christian mengangkat alis.

"Chris!"

"Hm?"

"Lo udah sarapan?"

"Udah."

"Bohong. Lo biasanya nggak sempat sarapan kalau berangkat sendiri."

Christian menatapnya. "Gue beli roti tadi."

"Oh."

Kathrina mengangguk, lalu mengangkat kantong kertas yang dibawanya. "Gito beliin gue juga. Nih, lihat."

Christian melirik isi kantong itu dua potong roti dan satu kotak susu. "Banyak amat."

"Buat nanti juga."

"Ya udah, makan."

Kathrina memiringkan kepala. "Lo mau?"

"Nggak."

"Yakin?"

"Iya."

Kathrina mengangguk, tetapi tidak langsung pergi. Dia justru berdiri di depan Christian sambil memperhatikan wajahnya. "Chris."

"Apa?"

"Lo kenapa?"

Christian mengernyit. "Kenapa apanya?"

"Dari tadi kayak orang bete."

"Perasaan lo aja."

"Beneran?"

"Iya."

Kathrina menatapnya beberapa detik lagi, seolah-olah mencoba menemukan sesuatu dari ekspresi Christian. Namun, seperti biasa, Christian tidak memberikan jawaban yang memuaskan.

Akhirnya, Kathrina mengangkat bahu. "Ya udah. Nanti istirahat bareng, ya?"

Christian menjawab tanpa berpikir panjang. "Iya."

Kathrina tersenyum. "Oke!"

Dia kembali berjalan mendekati Gito yang sedang berbicara dengan Daniel. Christian memandang punggungnya sebentar.

Kemudian dia mengambil tas dari motornya dan menyusul teman-temannya menuju gedung sekolah. Zean berjalan di sampingnya. "Chris."

"Apa?"

"Lo sadar nggak?"

"Sadar apa?"

Zean memasukkan kedua tangan ke saku celana. "Biasanya kalau Kathrina datang, hal pertama yang dia lakuin itu nyari lo."

Christian menoleh sekilas. "Terus?"

"Sekarang dia nyari Gito dulu."

Christian terdiam sebentar lalu dia mengangkat bahu."Ya bagus, dong. Berarti dia makin deket sama orang yang dia suka."

Zean mengangguk pelan. "Iya. Bagus."

Christian meliriknya. "Kenapa nada lo begitu?"

Zean tersenyum tipis. "Nggak ada masalah, Chris."

"Terus?"

Zean tidak langsung menjawab. Dia hanya menepuk bahu Christian sekali sebelum berjalan lebih dulu menyusul Justin dan Ollan. "Gue cuma penasaran aja."

Christian menghela napas kenapa pagi ini semua orang benar-benar menyebalkan.

Ada orang yang datang setiap hari sampai kehadirannya terasa biasa. Sampai suatu hari, dia mulai datang bersama orang lain.

Dan kita baru menyadari bahwa ada sesuatu yang berubah ketika rutinitas yang kita kenal tidak lagi berjalan seperti biasanya.

Christian belum menganggapnya kehilangan. Baginya, Kathrina hanya sedang bahagia bersama orang yang disukainya.

Lalu, kenapa dia terus memperhatikan hal-hal kecil yang seharusnya tidak perlu dia pikirkan?

Mungkin karena kebiasaan memang sulit diubah.

Atau mungkin, ada sesuatu yang belum dia pahami.
`},
      
      {title: "KEBIASAAN YANG SEHARUSNYA TIDAK MENGGANGGU",
    text: `
────────── ⋆｡°✩°｡⋆ ──────────
“Kadang, kita tidak sadar bahwa seseorang mulai mengambil tempat yang seharusnya menjadi milik kita, sampai kita melihatnya berdiri di sana dan menyadari bahwa kita tidak lagi menjadi pilihan pertama.”


Jumat pagi, suasana sekolah terasa lebih ramai dari biasanya. Koridor dipenuhi siswa yang baru datang.

Beberapa berjalan sambil menghabiskan sarapan, sementara yang lainnya sibuk membicarakan tugas yang belum selesai atau pertandingan olahraga sore nanti.

Christian baru saja memasuki kelas ketika melihat Kathrina duduk di bangkunya bersama Marsha dan Indah. Ketiganya sedang tertawa membicarakan sesuatu di layar ponsel Marsha.

Biasanya, Kathrina akan langsung menyadari kedatangannya.

Entah dengan menyuruh Christian membelikan sesuatu, mengomentari rambutnya, atau sekadar bertanya kenapa wajahnya terlihat seperti orang yang baru kehilangan seluruh tabungannya.

Pagi ini, Kathrina bahkan tidak menoleh.

Christian meletakkan tas di kursi, lalu menariknya sedikit agar tidak menghalangi jalan.

"Christian." Zean yang baru datang menepuk bahunya.

"Kenapa?"

"Lo sadar nggak?"

"Sadar apa?"

Zean menunjuk ke arah Kathrina dengan dagunya. "Gue rasa sekarang kita harus bikin janji temu dulu kalau mau ngobrol sama dia."

Christian melirik sekilas.

Kathrina sedang mengetik sesuatu di ponselnya. Senyumnya muncul setiap beberapa detik, lalu dia kembali membaca layar.

"Kenapa?"

"Ya, karena sekarang ada orang lain yang lebih menarik."

"Bagus dong."

Zean mengangkat alis. "Bagus?"

"Dia seneng."

"Lo juga seneng?"

"Kenapa gue harus nggak seneng?"

Zean menatap Christian beberapa detik, lalu menggeleng pelan "Kadang gue heran sama cara kerja otak lo."

"Daripada otak lo."

Christian membuka buku, mengakhiri percakapan sebelum Zean mulai mengeluarkan teori-teori yang tidak penting.

Namun, beberapa menit kemudian, Kathrina akhirnya menghampiri mejanya. "Christian."

Christian mengangkat kepala. "Apa?"

"Lo punya pulpen warna hitam?"

"Di tas."

"Pinjem."

"Ambil sendiri."

Kathrina langsung membuka tas yang berada di samping meja Christian tanpa meminta izin lagi.Dia mengambil satu pulpen, lalu kembali ke tempat duduknya.

Sederhana.

Biasanya, Kathrina akan duduk di sebelah Christian selama beberapa menit, mengeluh tentang tugas, atau mengajukan pertanyaan yang sebenarnya bisa dia cari sendiri jawabannya.

Hari ini, dia hanya mengambil pulpen. Christian kembali menunduk pada buku. Tidak ada yang aneh.

Bel istirahat pertama berbunyi ketika guru baru saja menyelesaikan materi terakhirnya.

Siswa-siswa mulai keluar kelas. Christian masih membereskan buku ketika Kathrina berdiri di dekat mejanya. "Christian, lo mau ke kantin?"

Christian mengangkat kepala. "Mau."

"Marsha sama Indah juga ikut." Kathrina menunjuk kedua temannya yang sedang menunggu di depan pintu. "Gue sama mereka dulu, ya."

Christian mengangguk. "Ya."

Kathrina berjalan keluar bersama Marsha dan Indah. Christian memasukkan buku ke dalam tas kecil yang dibawanya, lalu menyusul beberapa menit kemudian.

Ketika sampai di kantin, Christian melihat mereka duduk di meja yang biasa mereka tempati. Namun, bukan hanya Marsha dan Indah yang ada di sana.

Gito duduk di sebelah Kathrina Daniel berada di seberangnya. Christian berhenti sebentar sebelum akhirnya mengambil tempat di samping Zean yang kebetulan sudah duduk bersama Justin dan Ollan.

"Kenapa lama?" tanya Justin.

"Antre."

"Lo beli apa?"

"Belum."

"Terus ngapain?"

"Ngeliatin orang."

Justin mengikuti arah pandang Christian. "Oh."

Dia tersenyum lebar. "Ngeliatin siapa?"

"Berisik."

Zean tertawa kecil.

Sementara itu, di meja sebelah, Kathrina sedang berbicara dengan Gito. Sesekali dia tertawa, lalu menyodorkan minuman yang baru dibelinya.

Christian tidak benar-benar mendengarkan percakapan mereka. Namun, ketika suara Gito terdengar cukup keras, Christian tanpa sadar menoleh.

"Kathrina, nanti pulang bareng gue, ya!"

Kathrina langsung mengangkat wajah. "Hah?"

"Jadi, kan?"

"Oh, iya!"

Jawabannya terdengar begitu cepat hingga Marsha yang duduk di sampingnya ikut tersenyum. "Ya ampun, Kathrina."

"Apa?"

"Seneng banget."

Kathrina menyikut Marsha. "Apaan, sih?"

Gito tertawa. "Ya udah. Nanti gue tunggu."
Christian kembali menatap makanan di depannya.

Justin yang duduk di sebelahnya tiba-tiba mengeluarkan suara. "Bro."

"Apa?"

"Lo nggak mau ngajak pulang juga?"

Christian menatapnya datar. "Ngajak siapa?"

Justin menunjuk Kathrina. "Ya siapa lagi?"

"Lo mau gue ajak pulang?"

"Jangan. Gue masih sayang nyawa."

Ollan tertawa, sementara Zean hanya menggeleng. Christian mengambil minuman. "Kalau dia mau pulang sama Gito, ya pulang sama Gito."

"Ya, nggak ada yang bilang salah," jawab Zean.

Christian menoleh. "Terus?"

"Ya nggak ada."

Zean tersenyum tipis. Senyum yang sangat menyebalkan dan Christian memilih tidak menanggapinya.

────────── ⋆｡°✩°｡⋆ ──────────

Hari itu terasa lebih panjang dari biasanya. Bukan karena pelajaran yang terlalu banyak, bukan juga karena ada tugas yang harus dikerjakan.

Entah kenapa, setiap kali Christian melihat Kathrina, selalu ada sesuatu yang membuatnya merasa seperti sedang melihat kebiasaan yang perlahan berubah.

Saat jam kosong, Kathrina lebih sering berada bersama Marsha dan Indah.

Ketika guru sedang menjelaskan, beberapa kali ponselnya bergetar dan dia menahan senyum saat membaca pesan.

Ketika bel pulang berbunyi, Kathrina tidak langsung menghampiri Christian seperti biasanya. Christian sedang memasukkan buku ke dalam tas ketika Kathrina melewati mejanya. "Christian, gue duluan, ya!"

Christian mengangkat kepala. "Sama Gito?"

Kathrina mengangguk, kemudian dia berjalan keluar kelas Christian menatap pintu beberapa detik sebelum akhirnya mengalihkan pandangan.

Tidak ada yang aneh Kathrina hanya sedang pulang bersama seseorang yang disukainya. Seharusnya itu menjadi hal yang menyenangkan.

────────── ⋆｡°✩°｡⋆ ──────────

Matahari masih cukup terik, Christian berjalan keluar dari kelas bersama Ollan, Zean, dan Justin. Keempatnya berjalan menuju area parkir. Justin sedang mengeluh tentang tugas matematika, sementara Ollan sesekali menimpali dengan komentar yang tidak membantu sama sekali.

"Anjir, gue nggak ngerti kenapa angka harus sebanyak itu," keluh Justin.

"Karena kalau sedikit, namanya bukan matematika," jawab Ollan.

"Lo nggak usah sok pintar."

"Emang gue pintar."

"Nilai lo kemarin berapa?"

Ollan berhenti sebentar. "Jangan bahas masa lalu."

Zean tertawa dan Christian berjalan di samping mereka sambil memasukkan kedua tangan ke saku celana.

Setelah beberapa saat, Zean tiba-tiba kembali membuka pembicaraan yang sempat dia tanyakan beberapa hari lalu. "Chris."

"Hm?"

"Lo masih percaya nggak kalau cowok sama cewek bisa temenan tanpa melibatkan perasaan?"

Christian menoleh kepadanya. "Masih."

"Serius?"

"Ya."

Zean mengangguk pelan. "Kenapa?"

"Karena bisa."

"Jawaban lo gampang banget."

"Emang harus susah?"

Justin yang sejak tadi mendengarkan langsung ikut bersuara. "Kalau seandainya..."

Dia berhenti sebentar, lalu menoleh kepada Christian. "Seandainya loh, ini."

Christian menatapnya. "Apaan?"

"Kathrina jadian sama Gito, gimana?"

Langkah Christian tidak berhenti. Namun, entah kenapa pertanyaan itu terasa sedikit berbeda dibandingkan pertanyaan Zean sebelumnya.

Justin melanjutkan. "Gue denger-denger si bro cemburuan."

"Terus?"

"Ya, mungkin bakal ada perubahan."

Christian belum sempat menjawab ketika Ollan sudah masuk ke dalam pembicaraan.

Dia berjalan mundur di hadapan mereka bertiga, kedua tangannya dimasukkan ke dalam saku celana. "Yep. Gue yakin waktu lo sama Kathrina bakal terbatas mungkin..."

Ollan mengangkat bahu. "Lo nggak boleh lagi deket-deket Kathrina."

Justin tertawa. "Anjir, Ollan."

"Kenapa?"

"Lo ngomong kayak Kathrina mau pindah negara."

"Ya nggak harus pindah negara. Kalau pacarnya cemburuan, bisa aja dia nggak suka Kathrina terlalu deket sama Christian."

Zean mengangguk. "Masuk akal."

Christian menghela napas. "Kenapa kalian jadi bahas begitu?"

"Karena kita peduli," jawab Justin.

"Peduli apaan?"

"Peduli sama masa depan persahabatan lo."

Christian tertawa pendek. "Lebay."

Ollan masih berjalan mundur. "Lo yakin nggak bakal berubah?"

"Yakin."

"Kalau Kathrina punya pacar?"

"Ya tetap temenan."

"Kalau pacarnya nggak suka?"

"Ya itu urusan mereka."

"Kalau Kathrina mulai jarang ngobrol sama lo?"

Christian menoleh kepadanya. "Kenapa harus jarang?"

Ollan tersenyum. "Ya, misalnya."

Christian menggeleng. "Lo kebanyakan nonton drama."

"Jawab aja."

"Ya nggak masalah."

Justin menatap Zean. "Dia masih belum paham."

Zean mengangguk. "Kayaknya emang nggak."

Christian berhenti berjalan sebentar. "Apaan, sih?"

Ketiganya tertawa.

Ollan akhirnya berbalik dan berjalan normal. "Ya udah. Kita lihat aja nanti."

"Nanti apaan?"

"Nanti."

Christian menggeleng, sambil mengehela nafas tidak berniat melanjutkan percakapan yang semakin tidak masuk akal itu.

Namun, pertanyaan mereka tetap tertinggal di kepalanya. Kalau Kathrina benar-benar jadian dengan Gito, apakah hubungan mereka akan berubah?

Entahlah.

Christian tidak pernah memikirkan hal itu sebelumnya.

Bagi mereka, berteman adalah sesuatu yang sudah berjalan begitu saja. Tidak ada aturan khusus. Tidak ada batasan yang harus dibicarakan.

Kathrina adalah Kathrina dan Christian adalah Christian.

Mereka sudah berteman cukup lama untuk tidak perlu mempertanyakan hal-hal seperti itu.

Ketika sampai di area parkir, mereka mulai menuju motor masing-masing.

Justin masih berbicara tentang sesuatu yang tidak terlalu diperhatikan Christian. Zean sedang membuka ponselnya, sementara Ollan berdiri di samping motornya.

Christian memakai helm, lalu menaiki motor.

"Chris!"

Christian menoleh Justin mengangkat tangannya. "Hati-hati."

"Lo juga." Christian menyalakan mesin. "Besok jangan telat!"

"Lo juga, anjir!"

Christian tertawa kecil, lalu mulai meninggalkan area parkir. Ketiga temannya masih berdiri di tempatnya.

Mereka memperhatikan punggung Christian yang perlahan menjauh hingga akhirnya suara kepalan tangan Ollan yang dihantamkan ke telapak tangannya sendiri terdengar cukup keras.

"Tuh orang harus dipancing biar dia peka, anjir!"

Justin langsung tertawa. "Udah gue pancing."

"Kurang!"

Zean menggeleng. "Kayaknya harus dikasih papan tulisan."

"Papan tulisan apa?"

Ollan mengangkat kedua tangannya. **'CHRISTIAN, LO SUKA KATHRINA.'**

Justin tertawa semakin keras. "Anjir, kalau dikasih begitu juga, dia bakal bilang kita gila."

"Ya emang gila," jawab Zean.

Ketiganya kembali tertawa.

Sementara Christian sudah cukup jauh dari tempat itu, tidak mengetahui apa yang sedang mereka bicarakan.

────────── ⋆｡°✩°｡⋆ ──────────

Jalanan sore itu cukup padat.

Christian harus beberapa kali mengurangi kecepatan karena kendaraan di depannya berjalan lebih lambat. Angin yang menerpa wajah terasa sedikit panas, membuatnya menggeser posisi helm agar lebih nyaman.

Namun, pikirannya justru kembali pada percakapan tadi.

*"Kalau Kathrina jadian sama Gito, gimana?"* Pertanyaan Justin.

*"Lo nggak boleh lagi deket-deket Kathrina."* Kalimat Ollan.

Christian menghela napas, mereka memang selalu begitu. Terlalu suka menghubungkan sesuatu yang sebenarnya tidak perlu dihubungkan.

Kathrina suka Gito. Gito mulai memberi perhatian kepada Kathrina. Kathrina senang. Lalu mereka mungkin akan semakin dekat.

Bukankah itu hal yang bagus?

Christian bahkan sudah mengatakan sejak awal bahwa dia percaya laki-laki dan perempuan bisa berteman tanpa melibatkan perasaan.

Lalu kenapa mereka terus bertanya seolah-olah dia harus memikirkan sesuatu?

Ponsel yang terletak di dalam saku jaketnya tiba-tiba bergetar. Christian menepi sebentar sebelum mengambilnya.

Nama Kathrina muncul di layar.

Christian langsung mengangkat telepon. "Kenapa?"

"Christian." Suara Kathrina terdengar sedikit berbeda. "Lo lagi di mana?"

"Jalan pulang."

"Oh."

Christian mengerutkan kening. "Kenapa?"

Ada jeda beberapa detik. "Lo bisa balik ke sekolah nggak?"

Christian menatap jalan di depannya. "Kenapa?"

"Gito udah pergi."

Christian terdiam. "Terus?"

"Ya... gue masih di sekolah."

Christian menghela napas panjang. "Dia ninggalin lo?"

Kathrina tidak langsung menjawab. "Katanya tadi mau nunggu, tapi mungkin ada urusan."

*"Memang nggak bisa dipercaya, baru sehari udah berani-beraninya ninggalin cewek sendiri."*

"Lo di mana?"

"Depan sekolah."

"Jangan ke mana-mana."

"Christian—"

Christian memutuskan telepon sebelum Kathrina sempat mengatakan apa pun lagi. Kemudian, dia memutar motor.


Dari kejauhan, Marsha dan Indah yang sedang menunggu mobil Indah diperbaiki oleh mekanik melihat sebuah motor berhenti di dekat gerbang sekolah.

Marsha mengangkat wajah. "Eh."

Indah yang sedang memeriksa ponselnya ikut menoleh. "Kenapa?"

"Itu Christian, kan?"

Indah memperhatikan motor yang berhenti. "Iya."

Keduanya melihat Christian turun dari motor, kemudian berjalan menuju Kathrina yang sedang duduk di dekat gerbang.

"Dia balik?" tanya Indah.

Marsha mengangguk. "Kayaknya."

Kathrina sedang duduk di bangku dekat gerbang ketika Christian menemukannya. Tasnya diletakkan di samping, sementara ponselnya berada di tangan.

Kathrina langsung berdiri saat melihat Christian. "Christian."

Christian melepas helm, lalu menyerahkannya kepadanya. "Nih, pake."

Kathrina menerimanya. "Lo balik?"

"Menurut lo?"

Kathrina memasang helm sambil tersenyum kecil. "Gue kira lo udah di rumah."

"Makanya kalau mau pulang, jangan ditinggal orang."

Kathrina menatap Christian. "Gito mungkin ada urusan."

Christian menatapnya beberapa detik. "Besok gue nasehatin Gito."

Kathrina langsung menggeleng. "Jangan."

"Kenapa?"

"Ya, jangan. Dia mungkin buru-buru."

Christian menatapnya tidak percaya. "Kathrina."

"Apa?"

"Lo bisa nggak stop ngebelain dia?! Dia salah berarti salah!"

Suara yang keluar dari mulut Christian terdengar lebih keras daripada yang diinginkannya. Kathrina terdiam, Christian juga. Untuk beberapa detik, tidak ada yang berbicara.

Kathrina menunduk sedikit, lalu memperbaiki posisi helmnya. "Ya udah."

Christian mengerutkan kening. "Ya udah apaan?"

"Nggak usah." Kathrina berjalan menuju motor Christian.

Christian tetap berdiri di tempat, masih menatapnya. Entah kenapa, ekspresi Kathrina barusan terasa asing.

Biasanya, Kathrina akan membalas. Mungkin mengomel. memukul lengannya.

Mungkin mengatakan bahwa Christian terlalu banyak ikut campur. Namun kali ini, Kathrina hanya diam.

Dari tempat mereka menunggu, Marsha dan Indah melihat kejadian itu. Marsha bahkan sempat menoleh kepada Indah ketika suara Christian terdengar cukup keras. "Christian marah?"

Indah mengangguk pelan. "Kayaknya."

Marsha memperhatikan Kathrina yang sudah duduk di motor. "Jarang banget."

"Banget."

Mereka kembali diam. Tidak ada yang tahu apa yang sebenarnya dibicarakan Christian dan Kathrina.

Namun, satu hal cukup jelas. Christian yang biasanya selalu menanggapi Kathrina dengan santai, kali ini terlihat benar-benar kesal.

Christian menaiki motor setelah memastikan Kathrina sudah duduk dengan benar. "Pegangan."

Kathrina memegang bagian belakang jaket Christian.

Motor mulai berjalan. Tidak ada percakapan selama beberapa menit. Biasanya, Kathrina akan langsung bercerita tentang apa saja.

Tentang pelajaran, tentang makanan yang dia beli, tentang orang yang menurutnya menyebalkan atau tentang sesuatu yang dia lihat di media sosial.

Namun sore ini, suara mesin motor menjadi satu-satunya hal yang terdengar.

Christian beberapa kali ingin membuka percakapan. Tetapi setiap kali dia hendak mengatakan sesuatu, Christian kembali mengurungkan niat.

Akhirnya, ketika mereka berhenti di lampu merah, Christian menghela napas. "Kathrina."

"Hm?"

"Lo marah?"

"Nggak."

"Terus kenapa diem?"

"Nggak kenapa-kenapa."

Christian menoleh sedikit. "Jangan bohong."

Kathrina terdiam. Kemudian dia menjawab dengan suara pelan. "Lo tadi marah. Kenapa?"

Christian tidak langsung menjawab.

*"Karena Gito meninggalkanmu sendirian."*

*"Karena kamu masih membelanya."*

Karena Christian tidak suka melihat Kathrina menunggu seseorang yang bahkan tidak bisa menepati janjinya. Namun, tidak satu pun kalimat itu keluar dari mulutnya. "Karena lo bisa aja telepon gue dari tadi."

Kathrina menghela napas. "Gue nggak mau ganggu."

"Lo nggak ganggu."

"Lo udah pulang."

"Terus?"

Kathrina tidak menjawab hingga lampu berubah hijau. Christian kembali menjalankan motor. Beberapa menit kemudian, Christian berhenti di depan rumah Kathrina. Kathrina turun. "Thanks."

Christian mengangguk Kathrina melepas helm, lalu menyerahkannya kepada Christian. "Christian."

"Hm?"

"Lo masih marah?"

Christian menatapnya. "Enggak."

Kathrina mengangguk pelan. "Besok kita berangkat bareng?"

Christian sedikit terkejut mendengar pertanyaan itu. "Emang lo nggak sama Gito?"

"Enggak."

"Kenapa?"

Kathrina mengangkat bahu. "Jam biasa."

Christian menatapnya beberapa detik sebelum akhirnya mengangguk. "Ya udah."

Kathrina tersenyum kecil. "See you tomorrow."

Kathrina berjalan menuju rumahnya Christian menunggu sampai pintu rumah Kathrina tertutup sebelum kembali menjalankan motor.


Malam itu, Christian sedang duduk di kamar ketika ponselnya kembali bergetar.
🌺 Kathrina: *"Chris."*
Christian membalas.
🐟 Christian: *"Apa?"*
🌺 Kathrina: *"Lo masih marah?"*
🐟 Christian: *"Enggak."*
Beberapa detik kemudian, Kathrina kembali mengirim pesan.
🌺 Kathrina: *"Bener?"*

🐟 Christian: *"Kathrina, gue udah bilang nggak."*
🌺 Kathrina: *"Tadi lo marah banget."*
Christian menatap layar.
🐟 Christian: *"Karena lo nggak mau dengerin."*
🌺 Kathrina: *"Gito mungkin emang ada urusan."*
Christian menghela napas.
🐟 Christian: *"Ya udah."*
🌺 Kathrina: *"Jangan marah lagi."*

Christian mengetik sesuatu. Menghapusnya, lalu mengetik lagi.

🐟 Christian: *"Gue nggak marah sama lo."*
Kathrina membalas cukup cepat.
🌺 Kathrina: *"Tapi tadi lo bentak gue."*
Christian berhenti mengetik. Kalimat itu terasa lebih berat daripada yang seharusnya.
🐟 Christian: *"Sorry."*
Beberapa saat kemudian, Kathrina mengirim pesan.
🌺 Kathrina: *"Ya udah. Gue maafin."*
Christian meletakkan ponsel sebentar. Lalu kembali mengambilnya.

🐟 Christian: *"Lain kali kalau lo ditinggal kayak tadi, telepon gue."*
🌺 Kathrina: *"Iya."*
🐟 Christian: *"Jangan nunggu sendirian."*
🌺 Kathrina: *"Iya, Christian."*
Christian menatap balasannya lalu tersenyum kecil.
🐟 Christian: *"Tidur."*
🌺 Kathrina: *"Lo juga."*
Percakapan berhenti di sana.

Christian meletakkan ponsel di meja. Namun, pikirannya kembali pada kejadian sore tadi.

Pada Kathrina yang berdiri diam ketika Christian meninggikan suara. Pada cara Kathrina menjawab dengan begitu pelan.

Pada pertanyaan teman-temannya.

**Kalau Kathrina jadian sama Gito, gimana?**

Christian memejamkan mata. Tidak ada yang berubah. Kathrina masih Kathrina. Dia masih teman terbaik Christian. Dan Christian masih Christian.

Setidaknya, itulah yang terus dikatakan Christian kepada dirinya sendiri.


Ada hal-hal yang sebenarnya tidak berubah dalam satu hari.

Persahabatan tidak tiba-tiba berakhir.

Seseorang tidak langsung menjadi asing hanya karena mulai dekat dengan orang lain. Namun, mungkin perubahan memang tidak selalu datang dalam bentuk sesuatu yang besar.

Kadang, perubahan hanya berupa satu bangku yang kosong.

Satu perjalanan pulang yang tidak lagi dilakukan bersama.

Satu pesan yang tidak lagi menjadi prioritas.

Atau seseorang yang mulai memilih untuk menghabiskan waktunya dengan orang lain.

Christian tidak pernah menganggap dirinya kehilangan Kathrina.

Dia masih bisa berbicara dengannya.

Masih bisa mengantar Kathrina pulang.

Masih bisa menerima teleponnya kapan saja.

Masih bisa menjadi orang yang Kathrina cari ketika sesuatu terjadi.

Namun, sore itu, untuk pertama kalinya, Christian menyadari bahwa dia tidak selalu bisa berada di tempat yang sama dengan Kathrina.

Dan mungkin...

Itulah sesuatu yang mulai membuatnya merasa tidak nyaman.

Bukan karena Kathrina menyukai Gito.

Bukan karena Gito mulai mendekati Kathrina.

Melainkan karena Christian mulai menyadari bahwa selama ini, ada satu hal yang selalu dia anggap akan tetap sama.

**Kathrina akan selalu berada di sisinya.**

Dan ternyata, sesuatu yang selalu kita anggap pasti...

Tidak selalu benar-benar menjadi milik kita.
`},
    ],
    epilogue: "Pada akhirnya, kita belajar bahwa tidak semua yang kita sayangi harus menjadi milik kita. Ada yang hadir untuk menetap, ada pula yang datang untuk mengajarkan cara melepaskan.",

        synopsis: "Eurika: Milik Kita? adalah cerita tentang pertemuan, pilihan, dan keberanian menerima kenyataan. Di antara harapan dan kehilangan, mereka harus menemukan arti dari kata “kita”."
  },

  // =====================================
  // CERITA 3 — THE LAST HALLOWEN
  // =====================================
  {
    id: "halloween",
    title: "The Last Halloween",
    subtitle: "",
    type: "Short Story",
    genre: "Horror • Mystry • Psychological Thriller • Suspense • Drama",
    cover: "assets/cover/halloween.jpg",
    description: `☠︎ 𝐀𝐁𝐎𝐔𝐓 𝐓𝐇𝐄 𝐒𝐓𝐎𝐑𝐘 ☠︎

Empat belas orang.
Satu rumah tua.
Satu malam yang tidak seharusnya mereka lewati.

Di balik pintu rumah tersebut, ada rahasia yang telah terkubur selama puluhan tahun.

Dan malam itu, seseorang telah memilih siapa yang harus menjadi korban pertama.

When the clock strikes twelve, do not answer anyone calling your name.

☾ ⋆⁺₊⋆ 🕯️ ⋆⁺₊⋆ ☽

𝐇𝐀𝐏𝐏𝐘 𝐇𝐀𝐋𝐋𝐎𝐖𝐄𝐄𝐍!`,
    disclaimer: `⚠️ PLEASE READ BEFORE ENTERING

Cerita ini sepenuhnya merupakan karya fiksi yang dibuat untuk hiburan dan dalam rangka spesial Halloween.

Seluruh kejadian, alur cerita, dialog, tempat, konflik, serta unsur supernatural di dalam cerita ini hanyalah hasil imajinasi penulis.`,
    prologue: `Ada malam yang seharusnya hanya dipenuhi tawa, cerita seram, dan kenangan menyenangkan. Malam ketika empat belas orang berkumpul untuk merayakan Halloween. 

Tanpa menyadari bahwa undangan yang mereka terima bukanlah sekadar ajakan untuk menghabiskan waktu bersama. Sebuah rumah tua berdiri di tempat yang jauh dari keramaian. Dindingnya menyimpan cerita, lorongnya menyimpan rahasia, dan setiap pintunya seolah memiliki sesuatu yang ingin disembunyikan. Mereka datang dengan alasan yang sama: bersenang-senang.

Namun, tidak semua orang datang dengan tujuan yang sama.

Di antara empat belas orang itu, ada seseorang yang telah mengetahui apa yang akan terjadi. Seseorang yang menyimpan ketakutan di balik senyum, dan rahasia di balik diamnya.

Malam itu, satu per satu nama akan menghilang.

Kepercayaan akan diuji. Persahabatan akan dipertaruhkan. Dan sebuah pilihan akan menentukan siapa yang bisa pulang dengan selamat.

Sebab, di rumah itu, tidak semua orang adalah pemain yang sesungguhnya. Tidak semua orang yang tersenyum berarti bahagia. Dan tidak semua orang yang menghilang benar-benar pergi.

**When the clock strikes twelve, do not answer anyone calling your name.**

Karena terkadang, hal paling mengerikan bukanlah sesuatu yang bersembunyi di balik kegelapan.

Melainkan seseorang yang berdiri tepat di sampingmu.`,
    introVideo: "",
    introVideoCaption: ``,
    characters: [
      {name:"Angelina Christy", nickname:"Christy", photo:"assets/tokoh/halloween/christy.jpg", description:"**The Hidden Player**_Dia yang mengetahui rahasia di balik permainan, tetapi terpaksa menjadi bagian dari mimpi buruk yang diciptakan orang lain. Di balik senyum dan sikap tenangnya, tersimpan ketakutan, rasa bersalah, dan sebuah pengorbanan yang tak pernah ia ceritakan."},
       {name:"Kathrina Irene", nickname:"Kathrina", photo:"assets/tokoh/halloween/kathrina.jpg", description:"**The Last Survivor**_Dia yang menjadi target terakhir dalam permainan. Ketika semua orang menghilang dan harapan mulai habis, dia tetap berusaha bertahan demi menemukan teman-temannya."},
       {name:"Cornelia Vanisa", nickname:"Oniel", photo:"assets/tokoh/halloween/oniel.jpg", description:"**The Skeptic**_Dia yang sulit mempercayai sesuatu tanpa alasan yang jelas. Baginya, selalu ada penjelasan logis di balik kejadian aneh, sampai kenyataan membuktikan sebaliknya."},
        {name:"Febriolla Sinambella", nickname:"", photo:"assets/tokoh/halloween/olla.jpg", description:"**The Quick Thinker**_Dia yang berusaha berpikir jernih ketika keadaan mulai tidak terkendali. Di tengah kepanikan, dia mencoba mencari solusi dan menjaga teman-temannya tetap bergerak."},
        {name:"Feni Fitriyanti", nickname:"Feni", photo:"assets/tokoh/halloween/feni.jpg", description:"**The Leader**_Dia yang berusaha menjaga semuanya tetap terkendali. Di tengah kepanikan, dia selalu mencoba menyatukan teman-temannya dan mencari jalan keluar."},
       {name:"Freya Jayawardana", nickname:"Freya", photo:"assets/tokoh/halloween/freya.jpg", description:"**The Observer**_Dia yang memperhatikan hal-hal kecil yang sering terlewatkan orang lain. Tenang dalam mengamati, tetapi tak pernah benar-benar tahu bahaya apa yang sedang menunggunya."},
       {name:"Fritzy Rosmerian", nickname:"Fritzy", photo:"assets/tokoh/halloween/fritzy.jpg", description:"**The Curious One**_Dia yang selalu ingin tahu apa yang tersembunyi di balik setiap pintu. Rasa penasarannya membawanya menemukan banyak hal, sekaligus mendekatkannya pada bahaya."},
       {name:"Gita Sekar", nickname:"Gita", photo:"assets/tokoh/halloween/gita.jpg", description:"**The Loyal Friend**_Dia yang tidak ingin meninggalkan siapa pun sendirian. Baginya, tetap bersama teman-teman adalah satu-satunya cara untuk menghadapi ketakutan."},
       {name:"Grace Octaviani", nickname:"Gracie", photo:"assets/tokoh/halloween/gracie.jpg", description:"**The Lost One**_Dia yang sempat menemukan jalan keluar, tetapi takdir seolah terus menariknya kembali ke dalam permainan. Sebuah pengingat bahwa tidak semua yang berhasil melarikan diri benar-benar bebas."},
             {name:"Jessica Chandra", nickname:"Jessi", photo:"assets/tokoh/halloween/jessi.jpg", description:"**The Brave Heart**_Dia yang berusaha menghadapi ketakutannya meskipun tidak selalu tahu apa yang akan terjadi selanjutnya. Keberaniannya bukan berarti tidak takut, melainkan tetap melangkah meski rasa takut itu ada."},
      {name:"Lulu Salsabila", nickname:"Lulu", photo:"assets/tokoh/halloween/lulu.jpg", description:"**The Gentle Heart**_Dia yang tidak ingin melihat siapa pun terluka. Di tengah suasana yang penuh ketakutan, kepeduliannya menjadi salah satu hal yang membuat mereka tetap merasa sebagai sebuah keluarga."},
       {name:"Marsha Lenathea", nickname:"Marsha", photo:"assets/tokoh/halloween/marsha.jpg", description:"**The Straightforward One**_Dia yang tidak ragu mengatakan apa yang ada di pikirannya. Namun, dalam permainan yang penuh teka-teki, bahkan kata-kata pun bisa menjadi alasan seseorang menghilang."},
       {name:"Mutiara Azzahra", nickname:"Muthe", photo:"assets/tokoh/halloween/muthe.jpg", description:"**The Protector**_Dia yang berusaha tetap berada di sisi teman-temannya. Bahkan ketika keadaan semakin kacau, dia masih berusaha mempertahankan orang-orang yang berarti baginya."},
       {name:"Raisha Jayawardhana", nickname:"Raisha", photo:"assets/tokoh/halloween/raisha.jpg", description:"**The Truth Seeker**_Dia yang selalu penasaran dengan hal-hal yang tersembunyi. Keberaniannya membawanya semakin dekat dengan kebenaran, meskipun justru membuatnya menjadi salah satu korban."},
    ],
    chapters: [],
    epilogue: ``,
    synopsis: `**THE LAST HALLOWEEN**

Empat belas orang. Satu rumah tua. Satu malam yang seharusnya menjadi perayaan Halloween biasa.

Sebuah undangan misterius membawa mereka ke sebuah rumah yang telah lama menyimpan rahasia. Awalnya, semuanya terasa seperti permainan. Hingga satu per satu dari mereka mulai menghilang tanpa jejak.

Pintu-pintu terkunci. Suara-suara asing terdengar dari balik lorong. Dan pesan-pesan aneh seolah telah disiapkan untuk setiap orang yang menjadi korban berikutnya.

Di tengah kekacauan itu, Kathrina menyadari bahwa ini bukan sekadar permainan Halloween. Ada seseorang yang mengetahui lebih banyak daripada yang seharusnya, dan ada rahasia yang menghubungkan mereka semua dengan rumah tersebut.

Sementara waktu terus berjalan menuju fajar, satu pertanyaan semakin sulit dihindari:

**Siapa yang sebenarnya sedang memainkan permainan ini, dan siapa yang akan menjadi orang terakhir yang ditemukan?**

*Fourteen entered. Twelve disappeared. One was left behind. And one secret was never meant to be revealed.*`
  },

  // =====================================
  // CERITA 4 — DEKAT NAMUN JAUH
  // =====================================
  {
    id: "dekat",
    title: "Dekat Namun Jauh",
    subtitle: `
    A short story inspired by – JKT48 
    
    'Chikai no ni Hanareteru / Dekat Namun Jauh'
    
    Menyiratkan bahwa cinta belum tentu hilang; mungkin hanya tertutup oleh jarak yang tak terucapkan.
    `,
    type: "Short Story",
    genre: "Romance • Slice of Life • Angst • Healing • Bittersweet",
    status: "END",
    cover: "assets/cover/dekat.jpg",
    description: `
**A SHORT STORY INSPIRED BY "Chikai no ni Hanareteru / Dekat Namun Jauh – JKT48"**

Christian dan Kathrin masih bersama, tetapi entah sejak kapan kedekatan di antara mereka mulai memudar.

Percakapan berubah menjadi keheningan, perhatian terasa semakin asing, dan dua hati yang masih saling menyayangi perlahan berjalan ke arah berbeda.

Sebab terkadang, seseorang tidak perlu pergi untuk membuat kita merasa kehilangan.
    `,
    disclaimer: `Cerita ini merupakan karya fiksi yang terinspirasi dari lagu
    JKT48 – Dekat Namun Jauh".

Seluruh tokoh, karakterisasi, dialog, tempat, dan rangkaian peristiwa di dalamnya merupakan bagian dari imajinasi penulis.

Selamat membaca.

Semoga kamu tidak pernah terlalu lama merasa sendirian di dekat seseorang yang kamu sayangi.
`,
    prologue: `
"Ada yang berubah tanpa pernah benar-benar berpamitan. Tahu-tahu, sesuatu yang dahulu terasa dekat mulai terasa asing, bahkan ketika jaraknya masih sedekat jangkauan tangan."
/༺ ────── ❦ ────── ༻/

Hujan turun sejak sore, membasahi jalanan kota dengan rintik yang seolah enggan berhenti. Lampu-lampu kendaraan memantul di atas aspal, menciptakan garis-garis cahaya yang sesekali pecah ketika roda mobil melintasinya.

Di sebuah kedai kopi di sudut jalan, dua orang duduk berhadapan. **Christian dan Kathrin.**

Meja kecil di antara mereka hanya cukup untuk menampung dua gelas minuman, sebuah tempat tisu, dan beberapa benda kecil yang tidak pernah benar-benar diperhatikan keberadaannya.

Es kopi tanpa gula milik Christian.

Sementara di hadapan Kathrin, segelas minuman cokelat yang perlahan kehilangan dinginnya.

Tempat itu bukan sesuatu yang istimewa. Tidak ada pemandangan luar biasa ataupun dekorasi yang begitu mengesankan. Hanya kedai sederhana dengan lampu kekuningan, aroma kopi yang samar, serta lagu-lagu lama yang diputar dengan volume rendah.

Namun, bagi keduanya, tempat itu menyimpan terlalu banyak kenangan untuk dianggap biasa.

Dahulu, mereka hampir selalu punya alasan untuk kembali ke sana. Kadang setelah pulang sekolah. Kadang ketika akhir pekan terasa terlalu panjang. Atau sesederhana karena Kathrin tiba-tiba ingin minum sesuatu dan Christian kebetulan sedang tidak punya kegiatan.

Biasanya, Kathrin akan menjadi orang pertama yang memulai percakapan.

Tentang hal-hal yang bahkan tidak selalu penting.

Tentang Marsha yang kembali mengomel karena sesuatu yang sepele. Tentang Indah yang mengirimkan video aneh di tengah malam. Tentang makanan yang ingin dicobanya, lagu yang sedang disukainya, atau seseorang yang tanpa sengaja melakukan sesuatu yang menurutnya lucu.

Christian akan mendengarkan semuanya.

Sesekali menanggapi dengan gumaman pendek, mengeluarkan komentar menyebalkan, atau tertawa kecil ketika Kathrin mulai kesal karena ucapannya.

Bagi orang lain, percakapan mereka mungkin tidak lebih dari obrolan biasa.

Namun, bagi Kathrin, menceritakan hal-hal kecil kepada Christian adalah salah satu bentuk kebahagiaan yang sederhana.

Dan bagi Christian, mendengarkan perempuan itu bercerita sudah menjadi bagian dari hari-harinya.

Sayangnya, kebiasaan pun bisa berubah tanpa disadari.

Malam itu, Kathrin hanya duduk sambil mengaduk minumannya dengan sedotan. Sesekali matanya beralih ke arah jendela, memperhatikan air hujan yang mengalir di permukaan kaca.

Di seberangnya, Christian menunduk menatap ponsel.

Layar yang sebenarnya sudah tidak menampilkan sesuatu yang menarik.

Beberapa menit berlalu.

Tidak ada percakapan.

Hanya suara mesin pembuat kopi dari balik meja kasir dan gesekan kecil sedotan yang sesekali mengenai dinding gelas.

Kathrin melirik Christian.

Laki-laki itu masih sama. Rambutnya, cara duduknya, bahkan ekspresi datarnya yang terkadang membuat Kathrin ingin sekali menjahilinya.

Semuanya masih terlihat seperti Christian yang ia kenal.

Hanya saja, ada sesuatu yang tidak lagi ia temukan.

Dahulu, Christian tidak pernah membiarkan keheningan berlangsung terlalu lama. Setidaknya, ia akan menanyakan sesuatu. Mengomentari keadaan sekitar, atau sekadar mengganggu Kathrin sampai perempuan itu mengomel.

Sekarang, bahkan untuk memulai percakapan sederhana, Kathrin harus berpikir lebih dahulu. Ia sebenarnya memiliki banyak hal untuk diceritakan.

Tadi pagi, ia hampir menumpahkan minumannya di kelas. Marsha sempat salah menyebut nama seseorang. Indah mengirimkan foto langit sore yang menurutnya cantik sekali.

Hal-hal kecil.

Hal-hal yang dahulu selalu menemukan tempat di antara percakapan mereka. Namun, entah mengapa, malam itu semuanya terasa seperti cerita yang tidak lagi perlu disampaikan.

Kathrin mengembuskan napas pelan. "Chris."

Christian mengangkat wajah. "Hm?"

Kathrin menatapnya sebentar. Ada sesuatu yang ingin ia tanyakan. Sesuatu yang sebenarnya sudah berulang kali berputar di kepalanya selama beberapa hari terakhir.

Tentang perubahan sikap Christian.

Tentang percakapan mereka yang semakin singkat.

Tentang bagaimana akhir-akhir ini ia selalu merasa menjadi orang yang paling berusaha menjaga sesuatu yang seharusnya dijaga berdua.

Namun, ketika Christian akhirnya menatapnya, semua pertanyaan itu justru terasa terlalu sulit untuk dikeluarkan. "Nggak jadi."

Christian mengerutkan kening tipis. "Kenapa?"

"Nggak, aku lupa."

"Oh." Christian kembali menunduk.

Sesederhana itu. Tidak ada pertanyaan lanjutan. Tidak ada usaha untuk mencari tahu apa yang sebenarnya ingin Kathrin katakan. Padahal dahulu, ia tidak akan semudah itu membiarkannya.

Kathrin tersenyum kecil, kemudian menyesap minumannya yang sudah mulai mencair. Mungkin Christian memang sedang lelah.

Mungkin ada banyak hal yang sedang memenuhi pikirannya. Mungkin hubungan mereka hanya sedang melewati masa yang tidak begitu menyenangkan.

Kathrin mencoba mencari alasan untuk setiap perubahan yang terjadi, seolah-olah dengan begitu ia bisa meyakinkan dirinya bahwa semuanya masih baik-baik saja.

Sebab, bagaimana mungkin ia merasa kehilangan seseorang yang masih duduk tepat di hadapannya?

Christian masih mengantarnya pulang. Masih mengingatkan agar ia tidak lupa makan. Masih sesekali mengirimkan pesan sebelum tidur. Tidak ada sesuatu yang benar-benar hilang.

Namun, ada kehangatan yang perlahan memudar dari kebiasaan-kebiasaan itu. Sesuatu yang dahulu hadir tanpa perlu diminta, kini terasa seperti hal yang harus ditunggu.

Dan Kathrin tidak tahu sejak kapan ia mulai merasa harus meminta perhatian dari seseorang yang dulu memberikannya dengan begitu mudah.

"Udah?" Suara Christian membuat Kathrin tersadar.

"Hah?"

"Minumannya. Udah habis?"

Kathrin melihat gelasnya, lalu menggeleng. "Belum."

Christian mengangguk kecil. "Kalau udah, pulang, ya. Udah malam."

"Iya."

Percakapan itu berakhir begitu saja. Christian kembali menatap ponselnya, sementara Kathrin memandang ke luar jendela.

Hujan belum berhenti. Di balik kaca, beberapa orang berjalan tergesa-gesa dengan payung masing-masing. Ada yang saling berbagi tempat di bawah satu payung, ada pula yang berjalan sendirian sambil menundukkan kepala.

Kathrin memperhatikan mereka cukup lama. Kemudian, tanpa sadar, ia memandang laki-laki di hadapannya sekali lagi.

Jarak mereka tidak sampai satu meter. Namun, untuk pertama kalinya, Kathrin merasa tidak tahu bagaimana caranya menjangkau seseorang yang begitu dekat dengannya.

Tidak ada pertengkaran malam itu. Tidak ada air mata. Tidak ada kalimat perpisahan yang harus dikenang.

Hanya dua gelas minuman, sebuah meja kecil, dan percakapan yang tidak pernah benar-benar dimulai. Mungkin memang begitu cara sebuah kedekatan perlahan menghilang.

Bukan dengan kepergian yang gaduh, melainkan melalui kebiasaan-kebiasaan kecil yang satu per satu kehilangan maknanya.

Dan malam itu, tanpa Christian sadari, Kathrin mulai merindukan sesuatu yang bahkan belum benar-benar pergi.

Seseorang yang masih bisa ia temui esok hari. Seseorang yang masih bisa ia panggil dengan nama yang sama. Seseorang yang masih menjadi bagian dari hidupnya. Namun, entah mengapa, tak lagi terasa sedekat dahulu.

**Sebab terkadang, kehilangan tidak membutuhkan perpisahan. Cukup dengan membuat seseorang tetap tinggal, tetapi perlahan berhenti terasa seperti rumah.**
`,
    introVideo: "",
    introVideoCaption: ``,
    characters: [
    {name:"Christian", nickname:"Christian", photo:"assets/tokoh/dekat/christian.jpg", description:"**The Boy Who Couldn't Speak** – Laki-laki yang lebih pandai menyimpan daripada mengungkapkan. Baginya, diam adalah cara paling sederhana untuk menghadapi sesuatu yang tidak ia mengerti, meski tanpa sadar justru menciptakan jarak dengan orang yang dicintainya."},
    {name:"Kathrina Irene", nickname:"Kathrina", photo:"assets/tokoh/dekat/kathrina.jpg", description:"**The Girl Who Kept Reaching** – Perempuan yang menemukan kebahagiaan dalam hal-hal sederhana. Ia selalu punya cerita untuk dibagikan, sampai akhirnya harus belajar menerima bahwa tidak semua orang mampu mendengarkan seperti dahulu."},
    {name:"Justin", nickname:"Justin", photo:"assets/tokoh/dekat/justin.jpg", description:"**The Voice of Reason** – Sahabat yang tidak mengenal basa-basi. Ia mungkin terdengar menyebalkan, tetapi tidak akan membiarkan seseorang yang disayanginya terus bersembunyi di balik alasan."},
    {name:"Daniel", nickname:"Daniel", photo:"assets/tokoh/dekat/daniel.jpg", description:"**The Silent Observer** – Pengamat yang lebih suka memahami sebelum menghakimi. Di balik candanya, ia sering menemukan hal-hal yang luput dari perhatian orang lain."},
    {name:"Marsha", nickname:"Marsha", photo:"assets/tokoh/dekat/marsha.jpg", description:"**The Unapologetic Protector** – Perempuan dengan mulut tajam dan hati yang hangat. Ia tidak pandai menyembunyikan kemarahannya, terutama ketika seseorang yang disayanginya harus terluka."},
    {name:"Indah", nickname:"Indah", photo:"assets/tokoh/dekat/indah.jpg", description:"**The Gentle Anchor** – Tenang dalam menghadapi keadaan dan bijak dalam menyampaikan pendapat. Ia tidak pernah memaksa seseorang mengambil keputusan, hanya membantu mereka menemukan jawabannya sendiri."},
    ],
    chapters: [
   {title: "HAL-HAL YANG MULAI BERBEDA",
    text: `   
"Perubahan tidak selalu datang dengan sesuatu yang baru. Terkadang, ia hanya mengubah cara kita memandang sesuatu yang sudah lama ada."
/༺ ────── ❦ ────── ༻/

Pagi itu berjalan seperti biasanya.

Langit masih menyisakan warna pucat ketika kendaraan mulai memenuhi jalanan. Beberapa siswa terlihat berjalan tergesa-gesa menuju gerbang sekolah, sementara sebagian lainnya masih menyempatkan diri membeli sarapan di depan kompleks.

Di antara keramaian tersebut, Kathrin berdiri di dekat pagar sekolah sambil sesekali melihat layar ponselnya.

Sudah hampir sepuluh menit ia menunggu.

Bukan sesuatu yang aneh sebenarnya. Christian memang terkadang datang sedikit terlambat, terutama ketika laki-laki itu terlalu lama bersiap atau sengaja menunda keberangkatan karena merasa masih punya banyak waktu.

Namun, biasanya ada satu hal yang selalu dilakukan Christian.

Mengirim pesan.

Setidaknya sekadar memberi tahu bahwa ia sedang dalam perjalanan.

Pagi ini tidak ada pesan semacam itu.

Kathrin membuka ruang percakapan mereka.

**07.12**
🌺Kathrin: *"Kamu udah berangkat?"*
Tidak ada balasan.

Ia memasukkan kembali ponselnya ke dalam saku jaket, lalu mengamati jalan di depan sekolah.

Beberapa menit kemudian, sebuah motor berhenti tidak jauh dari tempatnya berdiri. Christian turun, melepas helm, kemudian menghampirinya dengan langkah santai.

"Udah lama?" tanyanya.

Kathrin mengangkat alis. "Menurut kamu?"

Christian melihat jam tangannya. "Sepuluh menit?"

"Sebelas."

Christian terkekeh kecil. "Bedanya satu menit doang."

"Ya tetap aja sebelas."

Christian mengulurkan helm yang dibawanya. "Nih."

Kathrin menerima helm tersebut, tetapi tidak langsung memakainya. "Kamu nggak lihat chat aku?"

Christian mengeluarkan ponselnya, membuka layar, lalu baru menyadari pesan yang dikirim Kathrin beberapa menit sebelumnya. "Oh."

Kathrin menunggu. Christian memasukkan kembali ponselnya. "Tadi buru-buru."

"Terus?"

"Ya, nggak sempat bales."

Kathrin mengangguk kecil. "Oh."

Tidak ada yang salah dari jawaban itu. Setidaknya, tidak ada alasan bagi Kathrin untuk mempermasalahkannya.

Namun, ia sempat teringat bahwa dahulu Christian bahkan bisa membalas pesannya ketika sedang memilih pakaian.

Sekarang, satu pesan sederhana saja terkadang harus menunggu cukup lama.

"Udah, ayo masuk," ujar Christian.

Kathrin akhirnya mengenakan helmnya. Mereka berjalan menuju parkiran bersama.

Jam istirahat pertama tiba sekitar pukul sepuluh. Kathrin sedang duduk bersama Marsha dan Indah di kantin ketika sebuah pesan masuk ke ponselnya.
 
/༺ ────── ❦ ────── ༻/

**10.14**
🦊Christian: *"Di mana?"*
Kathrin membacanya sebentar, kemudian membalas.
🌺Kathrin: *"Kantin."*
🦊Christian: *"Oh."*

Kathrin menunggu beberapa saat, mengira akan ada pesan lanjutan. Namun, tidak ada.

Ia meletakkan ponselnya kembali di atas meja.

Marsha yang sedang membuka bungkus makanan memperhatikan gerakannya. "Christian?"

Kathrin mengangguk. "Nyariin?"

"Nanya doang."

Marsha melirik layar ponselnya. "Terus?"

"Terus apanya?"

"Dia mau nyamperin atau nggak?"

Kathrin mengangkat bahu. "Nggak tahu."

Indah yang duduk di samping Marsha tersenyum tipis. "Biasanya langsung datang."

Kathrin mengambil minumannya. "Mungkin lagi sama anak-anak."

Marsha mengunyah makanannya sambil mengangguk pelan. "Ya udah, makan aja."

Kathrin tidak menjawab. Beberapa menit kemudian, ia melihat Christian masuk ke kantin bersama Justin dan Daniel. Laki-laki itu sempat melihat ke arahnya.

Christian mengangkat tangan sedikit sebagai sapaan. Kathrin membalas dengan senyuman.

Namun, alih-alih menghampiri meja mereka seperti biasanya, Christian justru mengikuti Justin menuju meja kosong di sisi lain kantin.

Kathrin memperhatikan sebentar. Kemudian kembali menunduk. Marsha yang melihat kejadian itu mengembuskan napas. "Kath."

"Hm?"

"Lu mau nyamperin?"

Kathrin menggeleng. "Nanti aja."

Marsha tidak melanjutkan.

Sementara itu, di meja seberang, Justin sedang bercerita tentang sesuatu yang terjadi di kelas mereka. Daniel sesekali menanggapi dengan tawa. Christian ikut mendengarkan, sesekali tersenyum.

Tidak ada yang salah dengan pemandangan itu.

Christian masih bisa tertawa. Masih bisa bercanda dengan teman-temannya.

Hanya saja, Kathrin mulai menyadari bahwa ada bagian dari dirinya yang tidak lagi menjadi tempat pertama bagi Christian untuk membagikan cerita.

Dan ia tidak tahu apakah itu sesuatu yang harus diterima begitu saja.

/༺ ────── ❦ ────── ༻/

Sepulang sekolah, Kathrin berjalan menuju parkiran bersama Marsha dan Indah.

Cuaca cukup panas. Matahari berada tepat di atas kepala, membuat beberapa siswa memilih berteduh di bawah pepohonan.

Marsha sedang mengeluhkan tugas yang diberikan guru ketika Kathrin tiba-tiba memperlambat langkah.

"Kenapa?" tanya Indah.

Kathrin menunjuk ke arah depan. Christian berdiri di dekat motornya bersama Justin. Laki-laki itu sedang memeriksa sesuatu di layar ponsel.

"Chris!"

Christian mengangkat kepala. "Oh."

Ia memasukkan ponselnya ke saku, lalu menghampiri Kathrin.

"Mau pulang?"

Kathrin mengangguk. "Iya."

Christian mengambil helm yang tergantung di motornya, kemudian menyerahkannya kepada Kathrin. "Ini."

Kathrin menerimanya.

Marsha memperhatikan keduanya sebelum akhirnya melirik Justin. "Lu nggak pulang?"

Justin mengangkat bahu. "Nunggu Daniel."

"Ya udah. Jangan kelamaan."

Justin tertawa kecil. "Iya, Bu."

Marsha memutar bola mata, lalu berpamitan kepada Indah.

Kathrin mulai mengenakan helmnya. Sebelum naik ke motor, ia menoleh kepada Christian. "Kamu udah makan?"

"Belum."

"Kenapa?"

"Belum lapar."

Kathrin mengerutkan dahi. "Jangan dibiasain."

Christian tersenyum tipis. "Iya, bawel."

Dahulu, Kathrin mungkin akan membalasnya dengan sederet omelan kecil. Namun kali ini ia hanya tertawa pendek sebelum naik ke motor.

Sepanjang perjalanan, tidak banyak percakapan terjadi. Christian sesekali bertanya apakah Kathrin nyaman dengan kecepatan motornya. Kathrin menjawab singkat.

Ketika berhenti di lampu merah, Christian sempat menoleh sedikit. "Capek?"

Kathrin menggeleng. "Nggak."

"Oh."

Lampu berubah hijau, motor kembali melaju. Kathrin memandang jalanan di hadapannya.

Ada banyak hal yang ingin ia ceritakan. Tentang tugas yang membuatnya kesal, tentang Marsha yang hampir bertengkar dengan teman sekelasnya, juga tentang sebuah tempat makan yang ingin ia kunjungi bersama Christian.

Namun, entah mengapa, ia memilih menyimpannya. Mungkin karena tidak semua cerita harus dikeluarkan.

Atau mungkin karena ia mulai lelah mencari waktu yang tepat untuk bercerita.

Malamnya, Kathrin berbaring di tempat tidur sambil memandangi layar ponsel. Ruang percakapannya dengan Christian masih terbuka.

**20.16**
🌺Kathrin: *"Udah makan?"*
**20.34**
🦊Christian: *"Udah."*
🌺Kathrin: *"Makan apa?"*
🦊Christian: *"Nasi."*
Kathrin mengernyit membaca jawaban itu.

🌺Kathrin: *"Ya iyalah nasi 😭"*
Beberapa menit berlalu sebelum balasan muncul.
🦊Christian: *"WKWK."*
🦊Christian: *"Ayam."*
Kathrin tersenyum kecil.
🌺Kathrin: *"Nah gitu dong jawabnya."*
🦊Christian: *"Kenapa?"*
🌺Kathrin: *"Gpp."*

🦊Christian: *"Oh."*
🌺Kathrin: *"Besok kita ke tempat yang kemarin aku ceritain, yuk?"*
Ia membaca ulang kalimat tersebut sebelum mengirimkannya. Tidak lama kemudian, balasan Christian muncul.
🦊Christian: *"Besok?"*
🌺Kathrin: *"Iya."*
🦊Christian: *"Lihat nanti ya."*
🌺Kathrin: *"Okeee."*

Setelah itu tidak ada pesan lanjutan.

Kathrin meletakkan ponselnya di samping bantal. Matanya menatap langit-langit kamar.

Dahulu, ajakan sederhana seperti itu tidak membutuhkan banyak pertimbangan. Christian biasanya akan langsung bertanya ingin pergi jam berapa, atau justru mengusulkan tempat lain yang menurutnya lebih menarik.

Sekarang, jawaban lihat nanti terasa semakin sering muncul. Kathrin mencoba memakluminya. Mungkin Christian sedang banyak kegiatan. Mungkin ia sedang ingin menghabiskan waktu sendiri. Mungkin memang tidak semua hal harus dilakukan bersama.

Namun, ada satu hal yang sulit ia abaikan. Ia mulai merasa seperti seseorang yang harus membuat janji terlebih dahulu hanya untuk mendapatkan waktu bersama kekasihnya sendiri.

/༺ ────── ❦ ────── ༻/

Di tempat lain, Christian sedang duduk di depan meja belajarnya. Ponselnya tergeletak di samping laptop.

Ia baru saja menyelesaikan beberapa tugas ketika kembali membuka percakapan dengan Kathrin.

Matanya berhenti pada pesan terakhir perempuan itu.

Lihat nanti ya.

Christian membaca kalimat tersebut beberapa kali. Sebenarnya ia ingin pergi bersama Kathrin besok.

Ia hanya belum tahu apakah akan ada urusan lain yang harus diselesaikan. Selain itu, akhir-akhir ini ia memang lebih suka menghabiskan waktu di rumah setelah kegiatan sekolah.

Bukan karena tidak ingin bertemu Kathrin. Ia hanya merasa sedikit lebih nyaman ketika tidak harus melakukan apa-apa.

Christian membuka kolom pesan.
🦊Christian: *"Kamu tidur?"*
Tidak sampai satu menit, balasan muncul.

🌺Kathrin: *"Belum. Kenapa?"*
🦊Christian: *"Gpp."*
🌺Kathrin: *"Oh."*
Christian memandangi layar. Jarinya sempat bergerak, mengetik beberapa kata, kemudian menghapusnya kembali.

Ia ingin bertanya tentang hari Kathrin. Tentang bagaimana sekolahnya tadi. Tentang apa yang sedang dilakukan perempuan itu sekarang. Namun, pertanyaan-pertanyaan tersebut terasa begitu biasa sampai ia tidak tahu harus memulai dari mana.

Akhirnya, ia hanya mengirim satu pesan.

🦊Christian: *"Jangan tidur malem-malem."*
🌺Kathrin: *"Iya, kamu juga."*
🦊Christian: *"Oke."*
Percakapan berhenti. Christian meletakkan ponselnya dan kembali menghadap laptop. Baginya, malam itu tidak ada sesuatu yang perlu dipermasalahkan.

Ia masih menyayangi Kathrin. Masih ingin bertemu dengannya. Masih ingin perempuan itu menjadi bagian dari hari-harinya.

Hanya saja, ia tidak menyadari bahwa seseorang bisa mulai merasa kesepian bahkan ketika tidak pernah benar-benar ditinggalkan.

Sementara Kathrin, di kamar yang berbeda, masih memandangi layar ponselnya. Ia tersenyum kecil membaca pesan terakhir Christian. Kemudian mematikan layar.

Dua orang, dua tempat. Satu hubungan yang masih berjalan. Dan tanpa keduanya sadari, ada sesuatu yang perlahan berubah di antara kebiasaan-kebiasaan yang dahulu terasa begitu sederhana.

Mungkin belum cukup besar untuk disebut masalah. Namun, cukup untuk membuat seseorang mulai bertanya-tanya.

Sejak kapan hal-hal kecil yang dahulu terasa begitu dekat, sekarang harus diminta terlebih dahulu?
`,
  },
  {title: "PERCAKAPAN YANG KEHABISAN KATA",
    text: `
/"Ada percakapan yang tidak pernah benar-benar selesai. Ia hanya berhenti, ketika dua orang di dalamnya mulai kehabisan cara untuk saling memahami."/
/༺ ────── ❦ ────── ༻/
Malam memiliki kebiasaan membuat segala sesuatu terasa lebih sunyi. Suara kendaraan yang biasanya memenuhi jalanan mulai berkurang. Lampu-lampu rumah satu per satu padam, menyisakan cahaya dari beberapa jendela yang masih menyala.

Di kamar, Kathrin sedang berbaring tengkurap dengan kedua kaki sesekali bergerak malas. Sebuah bantal kecil berada di bawah dagunya, sementara ponsel di tangannya menampilkan beberapa foto yang baru saja diambilnya sore tadi.

Ada foto langit berwarna jingga, secangkir minuman yang ia beli sepulang sekolah, dan satu foto buram Marsha yang tidak sengaja tertangkap kamera.

Kathrin tersenyum sendiri.

Entah mengapa, ia langsung teringat Christian.

Tanpa berpikir panjang, ia membuka ruang percakapan mereka.

🌺Kathrina: *"Chris, liat deh."*
Beberapa detik kemudian, tiga foto terkirim.

Kathrin menunggu sambil memainkan ujung rambutnya. Tidak sampai satu menit, tanda pesan dibaca muncul. Namun, balasan tidak langsung datang.

Kathrin memiringkan kepala, memperhatikan layar. Satu menit, dua menit, lima menit. Akhirnya, sebuah balasan muncul.
🦊Christian: *"Bagus."*
Kathrin mengerutkan hidung.
🌺Kathrina: *"Yang mana?"*

🦊Christian: *"Langitnya."*
🌺Kathrina: *"Kamu nggak suka foto yang satunya?"*
🦊Christian: *"Yang mana?"*
🌺Kathrina: *"Marsha 😭"*
🦊Christian: *"WKWKWK."*
Kathrin tertawa kecil. Setidaknya Christian masih bisa tertawa. Ia kembali mengetik.
🌺Kathrina: *"Tadi dia hampir jatoh gara-gara sibuk foto."*
🦊Christian: *"Emang nggak bisa diem."*

🌺Kathrina: *"NAH KAN."*
🦊Christian: *"Kalian berdua sama aja."*
Kathrin tersenyum. Percakapan itu sempat terasa seperti biasanya. Ada candaan kecil, ada balasan yang membuatnya tertawa, dan ada perasaan akrab yang selama ini ia rindukan.

Namun, beberapa saat kemudian, Christian tidak lagi membalas. Kathrin memperhatikan layar. Ia ingin menceritakan hal lain.

Tentang bagaimana Indah tadi tiba-tiba mengirimkan pesan aneh di grup mereka. Tentang tugas yang belum selesai. Tentang makanan yang ingin dicobanya akhir pekan nanti.

Tetapi jarinya berhenti di atas papan ketik. Ia menghapus kalimat yang baru saja ditulis. Lalu meletakkan ponselnya.

*Apa aku terlalu banyak cerita?*

Pertanyaan itu muncul begitu saja.

Kathrin mengembuskan napas, kemudian membalikkan tubuhnya hingga terlentang. Dahulu, ia tidak pernah memikirkan hal semacam itu.

Ia bisa mengirimkan lima pesan berturut-turut tanpa merasa bersalah. Christian mungkin tidak selalu membalas panjang, tetapi setidaknya ia akan menanggapi dengan sesuatu yang membuat Kathrin merasa didengarkan.

Sekarang, ia mulai menghitung seberapa banyak pesan yang sebaiknya dikirim. Seberapa panjang cerita yang sebaiknya disampaikan.

Dan kapan ia harus berhenti.

Aneh.

Sejak kapan berbicara dengan seseorang yang dicintainya terasa seperti sesuatu yang harus dipertimbangkan?

/༺ ────── ❦ ────── ༻/

Di kamar yang berbeda, Christian baru saja menyelesaikan pertandingan gim bersama Justin. Headset masih menggantung di lehernya. Laptop menyala di atas meja, sementara ponselnya tergeletak di samping gelas air putih.

Ia mengambil ponsel tersebut dan membuka percakapan dengan Kathrin. Matanya berhenti pada foto-foto yang dikirim perempuan itu.

Christian memperbesar salah satu foto.

Langit sore.

Warnanya memang cukup bagus.

Ia tersenyum tipis sebelum kembali melihat percakapan mereka.

Ada sesuatu yang sebenarnya ingin ia tanyakan.

Apakah Kathrin sudah makan? Bagaimana harinya? Apakah perempuan itu masih kesal karena kejadian di sekolah tadi?

Namun, pertanyaan-pertanyaan itu hanya berputar di kepalanya.

Christian bukan tidak ingin berbicara. Ia hanya tidak tahu mengapa akhir-akhir ini dirinya begitu sulit memulai percakapan.

Dahulu, semuanya terasa mudah. Bahkan ketika tidak ada hal menarik untuk dibicarakan, mereka tetap bisa menghabiskan waktu dengan saling mengganggu.

Sekarang, setiap kali percakapan berhenti, Christian justru merasa tidak tahu harus melakukan apa.

Ia akhirnya meletakkan ponselnya kembali. Tidak ada alasan khusus. Tidak ada niat untuk mengabaikan Kathrin.

Ia hanya berpikir bahwa nanti mereka masih bisa berbicara lagi.

Sayangnya, Christian tidak tahu bahwa kata nanti mulai menjadi sesuatu yang terlalu sering ditunggu oleh Kathrin.

/༺ ────── ❦ ────── ༻/

Keesokan harinya, suasana sekolah cukup ramai. Jam pelajaran terakhir baru saja selesai ketika Kathrin keluar dari kelas bersama Marsha.

Indah sudah menunggu di dekat tangga sambil memegang dua buku.

"Ke kantin dulu, nggak?" tanya Marsha.

Kathrin menggeleng. "Aku mau ke perpustakaan bentar."

"Ngapain?"

"Mau balikin buku."

Marsha mengangguk. "Ya udah, gue sama Indah duluan."

Kathrin tersenyum kecil sebelum berpisah.

Ketika berjalan melewati koridor, ia melihat Christian sedang duduk di bangku panjang bersama Daniel dan Justin.

Christian sedang tertawa mendengar sesuatu yang dikatakan Justin.

Kathrin memperlambat langkah.

Kemudian menghampiri mereka.

"Hei."

Daniel menjadi orang pertama yang menoleh.

"Eh, Kathrin."

Justin ikut mengangkat kepala. "Tumben sendirian."

"Mau balikin buku."

Christian menoleh kepadanya. "Oh, udah selesai?"

Kathrin mengangguk. "Udah."

Christian menggeser sedikit posisi duduknya, memberikan ruang di sampingnya. "Mau duduk?"

Kathrin melihat jam tangannya. "Nanti aja. Mau ke perpustakaan dulu."

Christian mengangguk. "Oke."

Kathrin sempat menunggu, entah untuk apa. Mungkin ia berharap Christian akan bertanya apakah ia ingin ditemani.

Atau sekadar menawarkan untuk mengantarnya. Namun, laki-laki itu kembali menoleh kepada Justin yang sedang melanjutkan ceritanya.

Kathrin akhirnya tersenyum. "Ya udah, aku duluan."

"Hati-hati," ujar Christian.

"Iya."

Ia berjalan meninggalkan mereka.

Tidak ada yang menyadari bahwa langkahnya sedikit lebih lambat daripada biasanya.

Sore harinya, Christian baru saja sampai di rumah ketika sebuah pesan masuk. Ia membuka layar ponselnya.
🌺Kathrina: *"Kamu sibuk nggak?"*
Christian membaca pesan itu sambil melepas jam tangan.
🦊Christian: *"Kenapa?"*
🌺Kathrina: *"Mau telepon."*

Christian melihat jam.

Sebenarnya ia tidak sedang melakukan apa-apa. Namun, tubuhnya terasa cukup lelah setelah seharian beraktivitas.

Ia membalas beberapa saat kemudian.
🦊Christian: *"Nanti aja ya."*
🌺Kathrina: *"Oke."*
Christian meletakkan ponselnya. Ia berniat beristirahat sebentar sebelum mandi.

Sementara itu, Kathrin masih memegang ponselnya. Tidak ada balasan lain. Ia kemudian membuka grup percakapan bersama Marsha dan Indah.
🌺Kathrina: *"Kalian lagi apa?"*
Marsha: *"Lagi makan. Kenapa?"*

🌺Kathrina: *"Nggak. Gabut."*
Marsha: *"Tumben. Biasanya ada yang nemenin."*
Kathrin membaca pesan itu cukup lama.

Indah kemudian ikut membalas.
Indah: *"Christian?"*
🌺Kathrina: *"Iya."*
Marsha: *"Telepon aja sana."*
🌺Kathrina: *"Udah nanya. Katanya nanti."*
Marsha: *"Ya udah, tunggu."*

Kathrin tidak membalas lagi. Ia tahu Marsha tidak bermaksud mengatakan sesuatu yang buruk. Namun, ada perasaan yang sulit dijelaskan ketika seseorang harus menunggu sesuatu yang dahulu tidak pernah perlu diminta.

/༺ ────── ❦ ────── ༻/

Pukul 21.36.

Christian baru selesai mandi ketika ponselnya kembali menyala. Sebuah panggilan masuk muncul di layar.

**Kathrin Calling...**

Christian mengeringkan rambutnya sebentar, kemudian mengangkat telepon. "Halo."

Suara Kathrin langsung terdengar dari seberang.

"Hei."

"Hm?"

"Lagi apa?"

"Baru selesai mandi."

"Oh."

Christian duduk di tepi tempat tidur. "Kamu?"

"Lagi rebahan."

Hening. Kathrin menggigit bagian dalam bibirnya. Ia mencoba mencari sesuatu untuk dibicarakan.

Tadi ia sudah menyiapkan beberapa cerita. Tentang kejadian di sekolah, tentang Marsha yang membuatnya tertawa, dan tentang sebuah lagu yang terus terngiang di kepalanya sejak pagi.

Namun, ketika akhirnya mendengar suara Christian, semuanya mendadak terasa tidak penting. "Chris."

"Iya?"

"Kamu capek?"

"Sedikit."

"Oh. Kalau gitu istirahat aja."

"Nggak apa-apa."

Kathrin tersenyum kecil. "Yakin?"

"Iya."

Beberapa detik berlalu. Christian menyandarkan punggungnya ke kepala tempat tidur. "Emang mau cerita apa?"

Kathrin terdiam sebentar. "Nggak tahu."

Christian tertawa kecil. "Lah."

"Kenapa?"

"Katanya mau telepon."

Kathrin ikut tertawa. "Iya, terus?"

"Ya, terus mau ngomong apa?"

Kathrin memandangi langit-langit kamar. "Ya nggak tahu. Pengen telepon aja."

Christian mengangguk meskipun Kathrin tidak bisa melihatnya. "Oh."

Hening kembali hadir.

Kali ini lebih lama.

Dari seberang, Christian sesekali terdengar menggerakkan sesuatu. Sementara Kathrin hanya memainkan ujung selimutnya.

Dahulu, mereka bisa menghabiskan waktu berjam-jam melalui telepon tanpa merasa kehabisan bahan pembicaraan.

Kadang membicarakan hal penting.

Kadang membicarakan sesuatu yang bahkan tidak masuk akal.

Pernah suatu malam mereka berdebat cukup lama hanya karena Kathrin bersikeras bahwa makanan yang sudah dingin tetap enak jika dipanaskan kembali, sementara Christian menganggapnya tidak ada bedanya dengan makan sisa makanan.

Hal-hal sederhana.

Namun, entah mengapa, kenangan semacam itu justru terasa begitu jauh sekarang.

"Chris?"

"Hm?"

"Kamu masih suka teleponan sama aku?"

Christian mengernyit. "Kok nanya gitu?"

"Jawab aja."

Christian terdiam sebentar. "Masih."

Kathrin tersenyum tipis. "Terus kenapa sekarang jarang?"

Christian mengusap tengkuknya. "Ya, nggak tahu. Akhir-akhir ini lagi banyak pikiran."

Kathrin mengangguk kecil. "Oh."

"Kenapa?"

"Nggak."

Christian menghela napas pelan. "Kamu kenapa sih?"

Pertanyaan itu membuat Kathrin terdiam. Bukan karena ia tidak punya jawaban. Justru karena ada terlalu banyak hal yang ingin ia katakan. "Aku cuma..."

Ia berhenti sejenak. "Kayak kangen aja."

Christian tersenyum kecil. "Kan kita kemarin ketemu."

Kathrin ikut tersenyum, meskipun kali ini tidak sampai ke matanya. "Iya." Ia menarik napas pelan. "Lucu, ya."

"Apanya?"

"Ketemu terus, tapi masih bisa kangen."

Christian tidak langsung menjawab. Kathrin melanjutkan dengan suara yang lebih pelan.

"Padahal dulu kalau ketemu, rasanya selalu ada aja yang mau diceritain."

Christian menunduk. "Iya."

"Kalau sekarang, aku malah bingung mau ngomong apa."

Christian memandangi lantai kamarnya. Ia sebenarnya merasakan hal yang sama. Namun, mendengarnya langsung dari Kathrin membuat perasaan itu terasa sedikit berbeda.

"Kamu bosen sama aku?" tanya Kathrin tiba-tiba.

Christian segera mengangkat kepala. "Nggak."

"Yakin?"

"Iya, Kath."

Kathrin diam. Christian mencoba melanjutkan, tetapi tidak menemukan kalimat yang tepat. "Aku cuma..."

Ia mengembuskan napas. "Entahlah."

Kathrin menunggu. Namun, tidak ada kelanjutan. Akhirnya, ia tersenyum kecil. "Ya udah. Nggak apa-apa."

Christian memejamkan mata sebentar. Ia tahu ada sesuatu yang ingin disampaikan Kathrin. Namun, seperti biasanya, ia tidak tahu bagaimana cara membukanya.

"Udah malam," ujar Kathrin kemudian. "Tidur, yuk."

"Iya."

"Selamat malam, Chris."

"Selamat malam."

Panggilan berakhir.

Christian meletakkan ponselnya di samping bantal.

Sementara Kathrin masih memandangi layar selama beberapa detik sebelum akhirnya mematikannya.

Malam itu, keduanya sama-sama tidur dengan pikiran yang belum selesai.


Beberapa hari kemudian, perubahan kecil lainnya mulai terasa.

Kathrin tidak lagi mengirimkan pesan sebanyak biasanya. Tidak ada lagi foto makanan yang ia beli secara tiba-tiba.

Tidak ada lagi cerita panjang tentang kejadian-kejadian kecil sepanjang hari. Bukan berarti ia tidak punya sesuatu untuk diceritakan.

Ia masih memiliki banyak hal.

Hanya saja, belakangan ia mulai berpikir bahwa mungkin tidak semua cerita harus dibagikan kepada seseorang yang tampaknya sedang tidak punya banyak waktu untuk mendengarkan.

Christian menyadarinya pada suatu sore. Ia baru saja pulang ketika membuka ruang percakapan mereka.

Pesan terakhir berasal dari Kathrin, dikirim sekitar empat jam sebelumnya.

🌺Kathrina: *"Jangan lupa makan siang."*
Christian belum sempat membalasnya. Ia kemudian mengetik sesuatu.
🦊Christian: *"Kamu udah makan?"*
Balasan tidak datang secepat biasanya. Christian meletakkan ponselnya, kemudian pergi mengganti pakaian. Ketika kembali, sebuah pesan sudah masuk.
🌺Kathrina: *"Udah."*
Christian menunggu. Tidak ada pesan lanjutan. Ia menatap layar beberapa saat akhirnya, ia mengetik lagi.
🦊Christian: *"Lagi apa?"*

🌺Kathrina: *"Nonton."*
🦊Christian: *"Oh."*
🌺Kathrina: *"Kamu?"*
🦊Christian: *"Baru pulang."*
🌺Kathrina: *"Ohh. Istirahat ya."*
Christian membaca pesan itu. Biasanya, setelah mengatakan istirahat, Kathrin akan mengirimkan sesuatu lagi.

Entah pertanyaan, candaan, atau cerita yang tiba-tiba terlintas di kepalanya. Namun, kali ini percakapan berhenti.

Christian meletakkan ponselnya. Ia tidak tahu mengapa dirinya merasa sedikit aneh. Padahal tidak ada sesuatu yang buruk terjadi.

Tidak ada pertengkaran. Tidak ada masalah. Hanya saja, ada sesuatu yang terasa berbeda dari biasanya.
   
/༺ ────── ❦ ────── ༻/

Malam itu, Kathrin duduk di depan meja belajarnya. Sebuah buku terbuka di hadapan, tetapi sejak tadi matanya tidak benar-benar membaca.

Ponselnya berada di samping buku.

Ia membuka galeri, melihat beberapa foto lama bersama Christian.

Ada foto mereka di kedai kopi. Ada foto tangan Christian yang tanpa sengaja tertangkap kamera ketika sedang memegang minuman.

Ada pula foto buram yang diambil Kathrin ketika Christian sedang tertawa. Kathrin tersenyum kecil. Kemudian jarinya berhenti pada sebuah foto yang diambil beberapa bulan lalu.

Dalam foto itu, Christian sedang menatapnya. Bukan ke arah kamera. Melainkan ke arahnya. Kathrin masih ingat hari tersebut.

Saat itu mereka sedang duduk di sebuah taman. Kathrin sibuk bercerita tentang sesuatu, sementara Christian hanya memperhatikannya sambil sesekali tersenyum.

Sebelum akhirnya menyadari bahwa dirinya sedang difoto, Kathrina sempat berkata—

-"Kenapa dari tadi ngeliatin aku?"

Christian menjawab sambil tertawa. -"Emang nggak boleh?"

Kathrina menggeleng kecil. -"Boleh. Cuma aneh."

-"Apanya?"

-"Biasanya aku yang ngeliatin kamu."

Kathrin tertawa mengingatnya. Namun, perlahan senyum itu menghilang. Ia menatap foto tersebut sekali lagi.

*"Apa kita masih seperti itu sekarang?"*

Pertanyaan itu tidak mendapatkan jawaban. Kathrin akhirnya menutup galeri dan meletakkan ponselnya.

Ia tidak ingin terus membandingkan hari ini dengan sesuatu yang sudah lewat. Namun, ada satu hal yang mulai ia pahami. Ia tidak sedang merindukan masa lalu karena semuanya pernah begitu indah.

Ia merindukannya karena belakangan ini, ia tidak lagi menemukan perasaan yang sama di hari-harinya bersama Christian.

Dan mungkin, tanpa ia sadari, dirinya mulai belajar membiasakan diri dengan sesuatu yang paling tidak ingin ia terima.

Berbicara lebih sedikit.

Berharap lebih sedikit.

Dan perlahan-lahan, berhenti menunggu terlalu banyak.

Sebab percakapan yang dahulu menjadi tempat mereka saling menemukan, kini justru menjadi tempat Kathrin belajar menyembunyikan hal-hal yang ingin ia ceritakan.

**Barangkali bukan karena mereka kehabisan cerita. Mereka hanya mulai kehilangan keyakinan bahwa setiap cerita masih akan menemukan pendengarnya.**
`},
{title: "YANG MULAI MENYADARI",
    text: `
/"Kadang, orang yang paling pandai menyembunyikan kesedihannya justru lupa bahwa ada beberapa pasang mata yang sudah terlalu lama mengenalnya."/
/༺ ────── ❦ ────── ༻/
Malam semakin larut.

Kathrin masih duduk di depan meja belajarnya. Buku yang sejak tadi terbuka belum menunjukkan banyak perubahan, sementara sebuah pulpen tergeletak begitu saja di atas halaman yang belum selesai dikerjakan.

Sesekali ia melirik ponsel di sampingnya.

Tidak ada pesan baru.

Ia sebenarnya tidak sedang menunggu sesuatu. Setidaknya, itulah yang terus ia katakan kepada dirinya sendiri.

Namun, ketika layar ponsel menyala karena notifikasi dari grup percakapan, matanya langsung beralih ke sana.

Bukan Christian.

Hanya pesan dari Marsha yang sedang mengirimkan foto makanan.

Kathrin membuka grup tersebut.
Marsha:
*"GILA INI ENAK BANGET."*
Indah:
*"Dari tadi makan terus."*

Marsha:
*"Namanya juga menikmati hidup."*
Kathrin tersenyum kecil.
🌺Kathrina: *"Bagi dong."*
Marsha:
*"Besok gue bawain kalau lu nggak telat."*
🌺Kathrina: *"Emang gue sering telat?"*
Indah:
*"Mau dihitung?"*
🌺Kathrina: *"Kalian berdua jahat."*
Marsha:
*"WKWKWK."*

Kathrin tertawa pelan. Setidaknya, ada dua manusia yang masih bisa membuatnya tertawa bahkan hanya melalui layar ponsel.

Ia kemudian menutup grup percakapan dan kembali menyelesaikan tugasnya.

Beberapa menit berlalu sebelum akhirnya sebuah pesan masuk dari Christian.
🦊Christian: *"Belum tidur?"*
Kathrin menatap pesan itu. Senyum kecil muncul di wajahnya.
🌺Kathrina: *"Belum. Lagi ngerjain tugas."*
🦊Christian: *"Jam segini?"*

🌺Kathrina: *"Iya. Tadi lupa."*
🦊Christian: *"Ya udah, jangan kemaleman."*
Kathrin membaca pesan tersebut beberapa kali. Sebenarnya sederhana. Christian masih mengingatkannya untuk beristirahat, masih memperhatikan jam tidurnya.

Namun, ada sesuatu yang membuatnya ingin lebih lama berbicara.
🌺Kathrina: *"Kamu sendiri belum tidur?"*
🦊Christian: *"Sebentar lagi."*
🌺Kathrina: *"Ohh."*

🦊Christian: *"Good night, Kath."*
Kathrin tersenyum.
🌺Kathrina: *"Good night, Chris. Jangan begadang."*
🦊Christian: *"Iya."*
Percakapan berakhir. Kathrin meletakkan ponselnya, kemudian kembali menatap buku di hadapannya.

Ia tidak ingin terlalu memikirkan sesuatu yang sebenarnya belum tentu menjadi masalah.

Mungkin memang begini kehidupan ketika dua orang mulai memiliki kesibukan masing-masing.

Tidak harus selalu berbicara. Tidak harus selalu bersama. Ia memahami itu.

Hanya saja, memahami sesuatu ternyata tidak selalu membuat seseorang mudah menerimanya.
   
/༺ ────── ❦ ────── ༻/

Keesokan paginya. Alarm berbunyi untuk ketiga kalinya sebelum Kathrin akhirnya membuka mata.

Ia meraba-raba meja kecil di samping tempat tidur, menemukan ponselnya, lalu mematikan alarm dengan gerakan malas. "Ya ampun..."

Suaranya terdengar serak. Kathrin menarik selimut hingga menutupi sebagian wajahnya.

Sayangnya, lima menit bagi Kathrin sering kali memiliki arti yang berbeda dengan lima menit pada umumnya.

Ketika ia kembali membuka mata, waktu sudah menunjukkan pukul 06.23.

"ASTAGA!"

Ia langsung bangkit. Selimut tersingkap, bantal terlempar ke samping, dan langkahnya menuju kamar mandi terdengar terburu-buru.

Pagi yang tadinya tenang mendadak berubah menjadi sedikit kacau.

Setelah selesai mandi dan mengenakan pakaian sekolah, Kathrin berdiri di depan cermin sambil merapikan rambutnya.

Ia mengambil sisir, kemudian mengikat sebagian rambutnya agar tidak mengganggu wajah. Ponselnya yang berada di atas meja kembali menyala.

Sebuah pesan dari Christian.
🦊Christian: *"Udah bangun?"*
Kathrin melirik jam.
06.41.
🌺Kathrina: *"Udahhh."*
🦊Christian: *"Tumben."*
Kathrin mendengus kecil.
🌺Kathrina: *"Maksudnya?"*

🦊Christian: *"Biasanya susah dibangunin."*
🌺Kathrina: *"HEH."*
Christian belum membalas. Kathrin kembali merapikan kerah bajunya sambil sesekali melihat layar.

Beberapa detik kemudian, sebuah pesan masuk.
🦊Christian: *"Cepetan. Nanti telat."*
Kathrin tersenyum tipis.
🌺Kathrina: *"Iya, Pak."*
🦊Christian: *"Jangan lupa sarapan."*

🌺Kathrina: *"Iyaaa."*
Ia kemudian memasukkan ponsel ke dalam tas, mengambil bekal kecil dari meja makan, lalu berpamitan kepada keluarganya.

Pagi itu masih terlihat seperti hari-hari biasanya. Setidaknya, dari luar.

/༺ ────── ❦ ────── ༻/

Di perjalanan menuju sekolah, Kathrin beberapa kali melihat pemandangan jalanan yang mulai ramai.

Udara pagi masih cukup sejuk. Beberapa pedagang baru membuka lapak, sementara kendaraan mulai memenuhi persimpangan.

Ketika sampai di sekolah, ia melihat Marsha sedang berdiri di dekat gerbang bersama Indah.

Marsha melambaikan tangan begitu melihatnya. "Woi!"

Kathrin menghampiri mereka. "Apaan?"

Marsha menyodorkan sebuah bungkusan kecil. "Nih."

Kathrin melihat isinya. Roti cokelat. Matanya langsung berbinar. "ASTAGA, BENERAN DIBAWAIN?"

Marsha mengangkat dagu dengan bangga. "Ya iyalah. Gue kan sahabat teladan."

Indah menoleh. "Jangan didukung."

"Diam, Ndah."

Kathrin tertawa sambil menerima roti tersebut. "Makasih, Sha."

Marsha mengibaskan tangan. "Udah, makan. Daripada nanti lu pingsan di kelas."

Kathrin membuka bungkusnya. "Kok doainnya gitu?"

"Realistis."

Indah tertawa kecil. Mereka kemudian berjalan bersama menuju kelas.

Sepanjang perjalanan, Marsha bercerita tentang kejadian lucu yang dialaminya kemarin. Sesekali Indah menyela untuk membenarkan beberapa bagian cerita yang menurutnya terlalu dilebih-lebihkan.

Kathrin hanya mendengarkan sambil tertawa. Untuk beberapa saat, ia merasa semuanya kembali seperti biasa.

Namun, ketika Marsha menyinggung sesuatu tentang akhir pekan, pikiran Kathrin mendadak kembali kepada Christian.

"Eh, Sabtu kalian kosong nggak?" tanya Marsha.

Indah mengangguk. "Kayaknya."

Marsha menoleh kepada Kathrin. "Lu?"

Kathrin mengunyah rotinya sebentar. "Belum tahu."

"Mau ke mana-mana?"

"Nggak tahu juga."

Marsha mengernyit. "Jawaban lu kok nggak tahu semua?"

Kathrin tertawa kecil. "Ya emang belum tahu."

Indah memperhatikan Kathrin sebentar, tetapi tidak mengatakan apa-apa. Mereka akhirnya sampai di kelas.

/༺ ────── ❦ ────── ༻/

Jam istirahat pertama.

Kathrin sedang duduk bersama Marsha dan Indah ketika beberapa siswa mulai memenuhi kantin.

Marsha sibuk memilih makanan, sementara Indah sedang membuka catatan di ponselnya.

Kathrin duduk dengan satu tangan menopang dagu. Matanya sesekali memperhatikan layar ponsel.

Sudah hampir satu jam sejak ia mengirimkan pesan kepada Christian. Tidak ada balasan.

Sebenarnya ia tidak mengirimkan sesuatu yang penting. Hanya sebuah foto roti yang tadi diberikan Marsha.

Ia ingin menunjukkan bahwa roti tersebut benar-benar enak.

Namun, setelah pesan itu terkirim dan tidak kunjung dibalas, Kathrin mulai kehilangan minat untuk melanjutkan percakapan.

Marsha kembali membawa makanan dan duduk di hadapannya. "Lu nggak beli apa-apa?"

Kathrin menggeleng. "Belum lapar."

Marsha meletakkan piringnya. "Lu udah sarapan?"

"Udah."

"Terus?"

"Masih kenyang."

Indah mengangkat pandangan dari ponselnya. "Biasanya kamu paling semangat kalau ke kantin."

Kathrin tersenyum. "Lagi nggak pengin aja."

Marsha mengamatinya sebentar. Kemudian ia menyodorkan sebagian makanannya. "Nih, cobain."

Kathrin mengambil sedikit. "Enak."

"Kan."

Mereka kembali makan. Namun, Marsha sesekali masih memperhatikan Kathrin yang terlihat lebih banyak diam dibandingkan biasanya.

Ia tidak langsung bertanya. Marsha tahu bahwa Kathrin bukan tipe orang yang mudah bercerita ketika sedang memiliki sesuatu di pikirannya. Terkadang, ia hanya perlu waktu sampai akhirnya membuka mulut sendiri.

Indah pun tampaknya menyadari hal yang sama. Keduanya sempat bertukar pandang singkat.

Tidak ada yang mengatakan apa-apa. Belum.

Sementara itu, di sisi lain kantin, Christian sedang duduk bersama Justin dan Daniel.

Justin tengah sibuk menghabiskan makanannya ketika Daniel tiba-tiba menunjuk ke arah meja Kathrin. "Eh, itu Kathrin."

Christian menoleh sekilas. "Iya."

Daniel memperhatikan sebentar. "Bareng Marsha sama Indah."

Christian mengangguk, lalu kembali mengambil minumannya.

Justin meliriknya. "Lu nggak nyamperin?"

"Nanti."

Justin mengangkat alis. "Nanti mulu."

Christian menoleh. "Kenapa?"

"Nggak kenapa-kenapa." Justin kembali makan.

Daniel tersenyum tipis melihat interaksi mereka.

Tidak lama kemudian, Christian mengambil ponselnya dan membuka ruang percakapan. Pesan dari Kathrin masih ada di sana. Sebuah foto roti dengan keterangan singkat. Christian memperbesar foto tersebut.

Ia kemudian mengetik balasan.
🦊Christian: *"Dapet dari mana?"*
Beberapa detik kemudian, ponselnya bergetar.
🌺Kathrina: *"Dari Marsha. Enak banget."*

🦊Christian: *"Oh."*
Christian meletakkan ponselnya.

Justin yang memperhatikan hanya bisa menggeleng kecil. "Lu sadar nggak sih?"

Christian menoleh. "Apa?"

Justin mengunyah makanannya terlebih dahulu sebelum menjawab. "Belakangan ini lu kalau chat sama Kathrin kayak lagi bales pesan admin."

Daniel langsung tertawa.

Christian menatap Justin datar. "Apaan, sih?"

"Ya bener." Daniel ikut menyahut, "Singkat banget. Kayak nggak ada tenaga."

Christian menghela napas. "Emang harus panjang?"

Justin mengangkat bahu. "Nggak harus. Tapi kalau orangnya lagi cerita, minimal tanggepin."

Christian tidak langsung menjawab. Ia kembali melihat ke arah meja Kathrin. Perempuan itu sedang tertawa karena sesuatu yang dikatakan Marsha.

Christian tersenyum kecil. Setidaknya Kathrin terlihat baik-baik saja.

Dan mungkin, karena melihat itu, ia kembali menganggap tidak ada sesuatu yang perlu dikhawatirkan.

Sore harinya. Kathrin sedang duduk di dalam mobil bersama Marsha dan Indah setelah mereka memutuskan pergi membeli beberapa keperluan untuk tugas kelompok.

Marsha duduk di sebelah pengemudi, sementara Kathrin berada di kursi belakang.

Indah yang sedang mengemudi sesekali melihat kaca spion. "Kathrin, kamu tadi udah makan belum?"

Kathrin mengangkat kepala. "Udah."

Marsha menoleh sedikit. "Makan apa?"

"Nasi."

Marsha menyipitkan mata. "Kenapa jawaban lu sama kayak Christian?"

Kathrin tertawa. "Emang kenapa?"

"Jawaban kalian sama-sama nggak niat."

Indah ikut tertawa kecil.

Kathrin kemudian menyandarkan kepala ke kursi. Pemandangan di luar jendela bergerak perlahan.

Marsha kembali membuka percakapan. "Eh, ngomong-ngomong, besok jadi ke toko buku nggak?"

Indah mengangguk. "Jadi. Ada yang mau dibeli?"

"Alat tulis."

Kathrin ikut menanggapi. "Aku ikut, ya."

Marsha langsung menoleh. "Ya iyalah. Emang mau ditinggal?"

Kathrin tersenyum. "Nggak tahu, siapa tahu kalian nggak mau."

Marsha mendengus. "Ngaco."

Mereka kembali tertawa. Namun, setelah beberapa saat, Kathrin kembali diam.

Indah memperhatikan melalui kaca spion. "Kamu kenapa, Kath?"

Kathrin mengangkat wajah. "Hm?"

"Capek?"

"Sedikit."

Marsha mengangguk. "Ya udah, nanti kita makan dulu."

Kathrin tersenyum kecil. "Iya."

Tidak ada yang melanjutkan pertanyaan. Mungkin mereka mengira Kathrin hanya kelelahan setelah menjalani aktivitas seharian. Padahal, ada sesuatu yang jauh lebih sulit dijelaskan daripada sekadar rasa lelah.


Malam kembali datang. Kathrin sudah berada di kamarnya ketika Marsha mengirimkan pesan pribadi.
Marsha:
*"Besok jangan telat."*
🌺Kathrina: *"Iya, Bu."*
Marsha:
*"Gue serius."*
🌺Kathrina: *"Iyaaa 😭"*
Marsha:
*"Udah makan?"*
🌺Kathrina: *"Udah."*

Marsha:
*"Oke. Tidur sono."*
Kathrin tersenyum membaca pesan tersebut.

Marsha memang selalu begitu. Cerewet, suka memerintah, dan terkadang terlalu banyak komentar untuk sesuatu yang sebenarnya sederhana.

Namun, Kathrin menyukai hal itu. Ada kenyamanan tersendiri dalam memiliki seseorang yang tidak pernah kehabisan alasan untuk mengganggunya.

Ia kemudian membuka percakapan dengan Indah.
Indah:
*"Besok jangan lupa bawa catatan yang kemarin."*

🌺Kathrina: *"Siap, Bu Indah."*
Indah:
*"Dan jangan tidur terlalu malam."*
Kathrin tertawa kecil.
🌺Kathrina: *"Kalian kompak banget nyuruh aku tidur."*
Indah:
*"Karena kamu kalau ngantuk suka nggak jelas."*
🌺Kathrina: *"JAHAT."*
Indah:
*"WKWK. Good night, Kath."*
🌺Kathrina: *"Good nighttt."*

Setelah itu Kathrin meletakkan ponselnya. Ia memandang langit-langit kamar selama beberapa saat.

Kemudian membuka ruang percakapan dengan Christian. Pesan terakhir mereka berasal dari sore tadi.

Tidak ada percakapan baru.

Kathrin mengetik sebuah pesan.
🌺Kathrina: *"Kamu udah tidur?"*
Namun, sebelum mengirimkannya, ia menghapus seluruh tulisan tersebut. Ia tidak tahu apa yang sebenarnya ingin dibicarakan.

Mungkin hanya ingin mendengar suara Christian.

Mungkin ingin bertanya bagaimana harinya. Atau mungkin sekadar ingin memastikan bahwa di antara segala sesuatu yang mulai berubah, masih ada hal-hal yang tetap sama.

Kathrin mematikan layar ponselnya.

*Besok aja.*

Ia menarik selimut hingga menutupi tubuhnya.

Malam itu, ia mencoba tidur tanpa terlalu banyak memikirkan sesuatu.

Sementara di tempat lain, Christian masih sibuk dengan kegiatannya sendiri.

Dua orang yang sama-sama menjalani hari.

Dua orang yang masih saling menyayangi.

Namun, perlahan mulai terbiasa menghabiskan waktu tanpa benar-benar melibatkan satu sama lain. Dan tanpa Kathrin sadari, ada dua orang yang mulai memperhatikan perubahan tersebut.

Seseorang yang terlalu cerewet untuk membiarkan sahabatnya terus murung. Dan seseorang yang terlalu tenang untuk mengabaikan kesedihan yang tidak pernah diucapkan.

Besok, mungkin mereka akan mulai bertanya. Bukan karena ingin ikut campur.

Melainkan karena terkadang, orang-orang terdekat perlu mengingatkan kita bahwa ada sesuatu yang tidak seharusnya terus-menerus dianggap baik-baik saja.
`},
{title: "TERLALU BANYAK MEMAKLUMI",
    text: `
/"Ada perbedaan antara memahami seseorang dan terus-menerus memaklumi sesuatu yang menyakiti diri sendiri. Sayangnya, terkadang kita baru menyadarinya setelah terlalu lama bertahan."/
/༺ ────── ❦ ────── ༻/
Pagi itu, suasana kelas belum sepenuhnya ramai. Beberapa siswa masih sibuk menyalin pekerjaan rumah, sementara yang lainnya menghabiskan waktu dengan berbincang sebelum guru datang. Suara kursi yang bergeser dan tawa kecil terdengar bersahutan di berbagai sudut ruangan.

Kathrin duduk di bangkunya sambil membuka buku catatan.

Di sampingnya, Marsha sedang sibuk menghabiskan roti yang dibeli sebelum masuk sekolah. Sementara Indah duduk di bangku depan, sesekali membalik halaman buku yang sedang dibacanya.

"Kath, pinjem pulpen."

Kathrin mengeluarkan sebuah pulpen dari tempat pensilnya, lalu menyerahkannya kepada Marsha. "Nih."

Marsha menerimanya. "Makasih."

Beberapa detik berlalu sebelum Marsha kembali menoleh. "Eh, kemarin lu jadi ngobrol sama Christian?"

Kathrin yang sedang menulis berhenti sebentar. "Ngobrol apaan?"

"Ya ngobrol. Kemarin katanya mau telepon."

"Oh, nggak jadi."

Marsha mengernyit. "Kenapa?"

Kathrin mengangkat bahu. "Nggak ada apa-apa."

"Dia sibuk?"

"Kayaknya."

Marsha mengunyah roti sambil memperhatikan wajah sahabatnya. "Lu udah nanya?"

Kathrin mengangguk kecil. "Udah."

"Terus?"

"Ya katanya lagi ada kegiatan."

Marsha mengangguk pelan, lalu kembali menghadap ke depan. Namun, beberapa saat kemudian, ia kembali bertanya. "Kath."

"Hm?"

"Lu kalau sama Christian sekarang emang selalu begini?"

Kathrin menoleh. "Begini gimana?"

"Ya, lu yang nanya duluan, lu yang ngajak duluan, lu yang nyariin duluan."

Kathrin tersenyum kecil. "Nggak selalu."

Marsha mengangkat alis. "Sering?"

Kathrin tidak langsung menjawab. Indah yang sejak tadi mendengarkan akhirnya menutup bukunya. "Sha, nanti dulu. Kita juga belum tahu semuanya."

Marsha menghela napas. "Gue cuma nanya."

Kathrin terkekeh kecil. "Udah, jangan dibahas. Nanti kalian malah mikir yang aneh-aneh."

Marsha menatapnya beberapa detik sebelum akhirnya menggeleng. "Ya udah."

Pelajaran dimulai tidak lama kemudian. Namun, pertanyaan Marsha masih tertinggal di kepala Kathrin.

Bukan karena ia tidak tahu jawabannya. Melainkan karena ia sendiri mulai menyadari bahwa beberapa pertanyaan memang lebih mudah dihindari daripada dijawab.

/༺ ────── ❦ ────── ༻/

Jam istirahat tiba.

Ketiganya berjalan menuju kantin bersama. Marsha sibuk mengeluhkan tugas yang diberikan guru, sementara Indah sesekali memberikan komentar yang justru membuat Marsha semakin kesal.

Kathrin berjalan di belakang mereka sambil memainkan ponsel. Sebuah notifikasi muncul di layar. Dari Christian.

🦊Christian: *"Nanti pulang jam berapa?"*
Kathrin langsung membuka pesan tersebut.
🌺Kathrina: *"Kayaknya jam 3. Kenapa?"*
🦊Christian: *"Oh. Mau dijemput?"*
Senyum Kathrin muncul begitu saja.
🌺Kathrina: *"Boleh."*
🦊Christian: *"Oke."*
Kathrin memasukkan ponselnya ke saku.

Entah mengapa, ajakan sederhana itu cukup membuat suasana hatinya membaik.

Setidaknya hari ini mereka bisa pulang bersama. Mungkin ia memang terlalu banyak berpikir belakangan ini.

Mungkin Christian hanya sedang memiliki banyak hal untuk dilakukan. Mungkin semuanya akan kembali seperti biasa.

"Eh, senyum-senyum sendiri." Suara Marsha membuat Kathrin tersadar.

Kathrin mengangkat wajah. "Apaan?"

Marsha menunjuk ponselnya. "Dari siapa?"

"Nggak."

"Nggak mungkin."

Indah ikut menoleh sambil tersenyum. "Christian?"

Kathrin akhirnya mengangguk. "Katanya mau jemput nanti."

Marsha mengangguk pelan. "Nah, bagus dong."

Kathrin tersenyum. "Iya."

Marsha memperhatikannya sebentar, kemudian kembali berjalan. Ia tidak ingin terlalu cepat mengambil kesimpulan.

Namun, ada sesuatu yang mengganggunya. Bukan karena Christian mengajak Kathrin pulang bersama.

Justru karena Kathrin terlihat begitu bahagia hanya karena mendapatkan perhatian kecil yang dahulu sudah menjadi bagian biasa dari hubungan mereka.

Pukul tiga lewat beberapa menit.

Kathrin berdiri di dekat gerbang sekolah sambil menunggu Christian.

Marsha dan Indah masih berada di sampingnya. Keduanya belum pulang karena sedang menunggu kendaraan jemputan.

"Belum datang?" tanya Indah.

Kathrin menggeleng sambil melihat layar ponsel. "Belum."

Marsha melirik jam tangannya. "Udah hampir lima belas menit."

"Mungkin macet."

"Lu udah chat?"

"Belum."

Marsha menghela napas, tetapi tidak berkomentar. Beberapa menit kemudian, sebuah pesan masuk.
🦊Christian: *"Kath, maaf ya. Kayaknya nggak jadi. Ada urusan mendadak."*
Senyum Kathrin perlahan menghilang. Ia membaca pesan itu sekali lagi.

Kemudian mengetik balasan.
🌺Kathrina: *"Ohh, iya nggak apa-apa."*
🦊Christian: *"Kamu pulang sama siapa?"*
🌺Kathrina: *"Nanti sama Marsha mungkin."*

🦊Christian: *"Oke. Hati-hati."*
🌺Kathrina: *"Iya."*
Kathrin mematikan layar ponselnya.

Marsha yang berdiri di sampingnya langsung menyadari perubahan ekspresi tersebut. "Kenapa?"

Kathrin berusaha tersenyum. "Nggak jadi."

Marsha mengerutkan dahi. "Nggak jadi apa?"

"Dijemput."

"Kenapa?"

"Ada urusan."

Marsha terdiam. Indah ikut memperhatikan. Kathrin memasukkan ponsel ke dalam tas, lalu mencoba bersikap biasa saja. "Nggak apa-apa. Kita pulang aja, yuk."

Marsha masih menatapnya. "Kath."

"Hm?"

"Lu kecewa?"

Kathrin menggeleng terlalu cepat. "Nggak."

Marsha mengembuskan napas. "Ya udah."

Namun, kali ini Indah tahu Marsha sedang menahan sesuatu. Mereka akhirnya berjalan menuju parkiran.

Sepanjang perjalanan, Kathrin masih mencoba ikut berbincang seperti biasa. Ia bahkan sempat tertawa ketika Marsha mengomentari seorang siswa yang hampir tersandung di tangga.

Namun, senyumnya tidak pernah benar-benar bertahan lama. Dan itu cukup bagi Marsha untuk memahami bahwa ada sesuatu yang sedang disembunyikan sahabatnya.

/༺ ────── ❦ ────── ༻/

Sore menjelang ketika ketiganya akhirnya berkumpul di sebuah kedai kecil tidak jauh dari sekolah. Mereka sebenarnya hanya berniat membeli minuman sebelum pulang.

Namun, karena hujan mulai turun, ketiganya memutuskan untuk duduk sebentar.

Kathrin berada di dekat jendela. Marsha duduk di hadapannya, sementara Indah memilih kursi di samping Kathrin.

Awalnya mereka membicarakan tugas sekolah. Kemudian beralih ke rencana akhir pekan.

Lalu, entah bagaimana, percakapan kembali mengarah kepada hubungan Kathrin dan Christian.

"Jadi sekarang kalian jarang pergi bareng?" tanya Indah.

Kathrin memainkan sedotan minumannya. "Masih."

"Terakhir kapan?"

"Kayaknya minggu lalu."

Marsha langsung menoleh. "Minggu lalu kapan?"

Kathrin berpikir sebentar. "Rabu, kalau nggak salah."

Marsha mengerutkan dahi. "Terus setelah itu?"

"Belum."

"Teleponan?"

"Kadang."

"Chat?"

"Ya masih."

Marsha meletakkan gelasnya. "Kathrin."

Kathrin mengangkat wajah. "Apa?"

Marsha menatapnya lekat-lekat. "Lu sadar nggak sih, dari tadi jawaban lu selalu 'masih', 'kadang', sama 'kayaknya'?"

Kathrin terdiam.

Marsha melanjutkan, kali ini dengan nada yang sedikit lebih serius. "Gue bukan mau ngitung berapa kali kalian ketemu atau berapa banyak pesan yang dia kirim. Tapi lu sendiri sadar nggak kalau sekarang lu kayak orang yang cuma nunggu dia punya waktu buat lu?"

Kathrin menunduk.

Indah menyentuh lengan Marsha pelan. "Sha."

Marsha menghela napas. "Gue tahu, Ndah."

Kemudian ia kembali menatap Kathrin. "Lu pernah cerita nggak ke dia kalau lu ngerasa begini?"

Kathrin mengangguk kecil. "Pernah."

"Terus?"

"Katanya dia nggak kenapa-kenapa."

Marsha tertawa pendek, tetapi tidak ada kegembiraan di dalamnya. "Ya ampun."

Kathrin mencoba tersenyum. "Dia mungkin emang lagi banyak pikiran."

"Terus lu?"

"Hah?"

"Lu juga punya pikiran, Kath. Lu juga punya perasaan."

Kathrin terdiam.

Marsha menyandarkan punggungnya ke kursi.

"Kenapa setiap kali ada sesuatu yang nggak beres, lu selalu nyari alasan buat dia?"

Kathrin menatap minumannya. "Karena aku nggak mau salah paham."

Indah akhirnya ikut berbicara. "Memahami dia itu nggak salah, Kath. Tapi kamu juga harus memberi ruang buat perasaanmu sendiri."

Kathrin menggigit bibir bawahnya. "Aku cuma takut kalau aku terlalu banyak nuntut."

Marsha langsung mengangkat kepala. "Nuntut?"

Kathrin mengangguk. "Aku takut dia ngerasa aku terlalu bergantung sama dia. Atau terlalu banyak minta perhatian."

Marsha menatapnya tidak percaya. "Kathrin Irene."

Kathrin mengangkat wajah. "Apa?"

Marsha menunjuknya dengan telunjuk. "Lu tuh pacarnya, bukan orang asing yang lagi minta waktu wawancara."

Indah tertawa kecil, tetapi segera menutup mulut ketika melihat ekspresi Marsha.

Kathrin ikut tersenyum tipis.

Marsha menggeleng. "Serius, deh. Gue kadang nggak ngerti sama jalan pikiran lu."

Kathrin memainkan sedotannya lagi. "Aku cuma nggak mau bikin dia makin terbebani."

Marsha menatapnya cukup lama. Kemudian, dengan suara yang mulai meninggi, ia berkata, "Yaudah sih, putusin aja. Heh Kathrina Irene! Lo cakep anjir!"

Kathrin langsung mendongak. "MARSHA!"

Indah spontan tertawa.

Marsha mengangkat kedua tangannya. "Apa? Gue serius!"

"Jangan teriak-teriak!"

"Ya gimana? Gue kesel!"

Kathrin menutup wajahnya dengan kedua tangan. "Ya ampun..."

Marsha sedikit mencondongkan tubuh ke depan. "Lu tuh cantik, Kath. Pintar, punya banyak teman, punya kehidupan sendiri. Terus kenapa sekarang lu kayak harus nunggu seseorang buat ngerasa diri lu berharga?"

Kathrin perlahan menurunkan tangannya.

Marsha melanjutkan dengan nada lebih lembut.

"Gue nggak bilang Christian cowok jahat. Gue juga nggak tahu apa yang sebenarnya ada di kepala dia. Tapi gue nggak suka lihat lu terus-terusan mikir kalau semua ini salah lu."

Indah mengangguk pelan.

"Marsha benar. Hubungan itu dua orang, Kath. Kalau ada sesuatu yang berubah, kalian berdua juga perlu menghadapinya."

Kathrin menatap keduanya. Matanya mulai berkaca-kaca, meskipun ia berusaha menahannya. "Aku nggak mau putus."

Marsha langsung mengembuskan napas. "Ya gue juga nggak nyuruh lu harus putus sekarang."

"Terus kenapa bilang begitu?"

"Karena gue pengin lu sadar kalau lu juga punya pilihan."

Kathrin terdiam.

Marsha mengambil tisu dari tempatnya, lalu menyodorkannya.

"Gue cuma nggak mau suatu hari lu lupa kalau sebelum ada Christian, lu juga udah jadi Kathrin yang menyenangkan."

Kalimat itu membuat Kathrin menunduk. Untuk beberapa saat, tidak ada yang berbicara. Suara hujan di luar kedai terdengar semakin jelas. Indah kemudian meraih tangan Kathrin yang berada di atas meja. "Kamu nggak harus mengambil keputusan apa pun sekarang."

Kathrin mengangguk kecil, Indah tersenyum. "Tapi jangan terus-terusan menyalahkan diri sendiri, ya?"

Kathrin mengusap sudut matanya. "Iya."

Marsha mengambil gelas minumannya kembali. "Dan satu lagi."

Kathrin menoleh. Apa?"

"Kalau nanti dia bikin lu nangis lagi, telepon gue."

Kathrin tertawa kecil di sela napasnya. "Buat apa?"

"Ya buat gue omelin."

Indah menggeleng sambil tersenyum. "Jangan didengerin semuanya."

Marsha langsung menoleh. "Eh, gue ini sahabat protektif."

"Lebih tepatnya berisik."

Kathrin akhirnya tertawa. Kali ini sedikit lebih lepas. Dan untuk pertama kalinya dalam beberapa hari terakhir, ia tidak merasa harus berpura-pura baik-baik saja di hadapan seseorang.

Malam itu, setelah sampai di rumah, Kathrin langsung mengganti pakaian dan membersihkan diri. Ia kemudian duduk di tepi tempat tidur sambil mengeringkan rambut.

Pikirannya masih tertuju pada percakapan sore tadi. Ucapan Marsha terus terngiang.

*Gue nggak mau lu lupa kalau sebelum ada Christian, lu juga udah jadi Kathrin yang menyenangkan.*

Kathrin memandang pantulan dirinya di cermin. Ada banyak hal yang ia sukai dari dirinya sendiri sebelum semua ini terasa rumit.

Ia suka bercerita. Suka tertawa, suka mencoba hal-hal baru.

Suka menghabiskan waktu bersama teman-temannya tanpa harus memikirkan apakah seseorang sedang memiliki waktu untuknya. Ia masih menjadi orang yang sama.

Ponselnya tiba-tiba bergetar. Sebuah pesan masuk.
🦊Christian: *"Udah di rumah?"*
Kathrin melihat layar beberapa detik sebelum membalas.
🌺Kathrina: *"Udah dari tadi."*
🦊Christian: *"Maaf ya tadi nggak jadi jemput."*
🌺Kathrina: *"Iya, nggak apa-apa."*

🦊Christian: *"Tadi ada urusan sama keluarga."*
Kathrin membaca pesan itu.
🌺Kathrina: *"Ohh, gapapa. Semoga urusannya udah selesai."*
🦊Christian: *"Udah."*
Kathrin menunggu, kemudian sebuah pesan kembali muncul.
🦊Christian: *"Kamu udah makan?"*
🌺Kathrina: *"Udah."*
🦊Christian: *"Oke."*
Kathrin memandangi layar.

Ia sebenarnya ingin menceritakan kejadian sore tadi. Tentang Marsha yang marah-marah. Tentang Indah yang mencoba menenangkannya. Tentang bagaimana dirinya hampir menangis hanya karena mendengar kalimat sederhana dari sahabatnya sendiri.

Namun, sebelum sempat mengetik, ia kembali mengurungkan niatnya.

*Besok aja.*

Ia meletakkan ponsel di atas kasur. Beberapa menit kemudian, layar kembali menyala.
🦊Christian: *"Good night, sayang."*
Kathrin tersenyum kecil.

🌺Kathrina: *"Good night, Chris."*
Ia mematikan lampu kamar. Malam itu, Kathrin masih menyayangi Christian. Tidak ada sesuatu yang berubah dari perasaannya.

Namun, untuk pertama kalinya, ia mulai memahami bahwa menyayangi seseorang tidak seharusnya membuatnya terus-menerus mempertanyakan apakah dirinya sudah cukup baik untuk dicintai.

Dan mungkin, di antara semua hal yang sedang mereka hadapi, ada satu hal yang perlu ia pelajari terlebih dahulu.

Bahwa dirinya juga layak diperjuangkan. Bukan hanya oleh seseorang yang ia cintai. Melainkan juga oleh dirinya sendiri.
`},
{title: "SESEORANG YANG DATANG MENDEKAT",
    text: `
/"Terkadang, seseorang baru menyadari bahwa ia masih ingin mempertahankan sesuatu ketika ada orang lain yang mulai berusaha memilikinya."/
/༺ ────── ❦ ────── ༻/
Sore itu, halaman sekolah masih cukup ramai meskipun sebagian besar siswa sudah mulai meninggalkan gedung. Beberapa kelompok terlihat berkumpul di sekitar kantin, sementara yang lain sibuk menunggu jemputan di dekat gerbang.

Kathrin duduk bersama Marsha dan Indah di salah satu bangku panjang dekat taman sekolah. Di hadapan mereka, Justin dan Daniel sedang memperdebatkan sesuatu yang sebenarnya tidak terlalu penting.

Christian sendiri berada tidak jauh dari sana. Ia sedang berdiri bersama Justin beberapa menit sebelumnya, tetapi kini sibuk memeriksa ponselnya.

"Lo tuh kalau debat sama Justin nggak pernah ada habisnya, ya?" komentar Marsha sambil memutar bola matanya.

Daniel tertawa kecil. "Gue juga bingung. Padahal yang dibahas cuma siapa yang paling sering telat."

"Ya karena dia selalu punya alasan," sahut Justin cepat. "Padahal jelas-jelas dia yang salah."

"Setidaknya gue punya alasan."

"Alasan lo nggak masuk akal."

Kathrin ikut tertawa mendengar perdebatan mereka. Ia kemudian mengambil botol minumnya dan meneguk sedikit isinya.

"Kathrin?"

Sebuah suara menyela dari arah belakang.

Kathrin menoleh. Seorang cowok berdiri beberapa langkah dari bangku mereka. Ia mengenakan seragam yang sama, dengan tas tersampir di salah satu bahunya.

"Oh, Freyan," sapa Kathrin. "Kenapa?"

Freyan tersenyum. "Lagi santai?"

"Iya. Kenapa?"

"Nggak, kebetulan lewat aja. Boleh gabung?"

Kathrin menggeser sedikit posisi duduknya. "Boleh."

Freyan duduk di ujung bangku, tidak terlalu jauh dari Kathrin. Ia sempat menyapa Marsha dan Indah, lalu memperkenalkan diri kepada Justin dan Daniel yang masih berada di dekat mereka.

Sebenarnya, Freyan bukan orang asing bagi Kathrin. Mereka pernah beberapa kali berbicara, baik secara langsung maupun melalui media sosial.

Awalnya hanya percakapan ringan tentang sekolah, tugas, atau hal-hal sederhana lainnya.

Namun, belakangan Freyan mulai lebih sering mencari kesempatan untuk mengobrol dengannya.

Kathrin sendiri tidak terlalu memikirkan hal itu. Baginya, Freyan hanya teman sekolah yang cukup ramah.

"Lo kelas sebelas juga, kan?" tanya Freyan.

"Iya."

"Jurusan?"

"IPA."

Freyan mengangguk. "Pantesan kayaknya sering kelihatan di gedung sebelah."

Kathrin tersenyum kecil. "Emang gedungnya sebelahan."

Marsha yang mendengar percakapan itu menahan senyum. Ia melirik Indah sekilas, tetapi tidak mengatakan apa-apa.

Freyan kemudian melanjutkan obrolan dengan menanyakan beberapa hal tentang kegiatan sekolah. Kathrin menjawab sewajarnya, sesekali tertawa ketika Freyan melontarkan candaan.

Dari kejauhan, Christian sempat mengangkat pandangan dari ponselnya. Ia melihat Kathrin sedang berbicara dengan seseorang. Awalnya tidak ada yang menarik perhatiannya.

Namun, ketika menyadari cowok itu duduk cukup dekat dengan Kathrin, pandangannya tertahan sedikit lebih lama.

Justin mengikuti arah pandang Christian.

"Kenapa?" tanyanya.

"Nggak."

Justin melihat ke arah yang sama, lalu tersenyum tipis. "Oh."

Christian tidak menanggapi. Ia kembali menunduk melihat ponselnya, meskipun perhatiannya sudah tidak sepenuhnya berada di sana.

Sementara itu, Freyan mulai mengarahkan pembicaraan kepada Kathrin.

"Eh, Kathrin, boleh nanya sesuatu?"

Kathrin menoleh. "Apa?"

"Lo punya pacar nggak?"

Pertanyaan itu keluar begitu saja, tanpa banyak basa-basi.

Marsha langsung berhenti memainkan ponselnya. Indah mengangkat wajah, sementara Kathrin sempat terdiam karena tidak menyangka Freyan akan bertanya seperti itu secara langsung.

Belum sempat ia menjawab, sebuah suara terdengar dari arah samping.

"Dia punya."

Christian sudah berjalan mendekat.

Langkahnya tidak terburu-buru, tetapi cukup pasti. Ia berhenti tepat di samping Kathrin, sementara Freyan mengalihkan pandangannya ke arah cowok itu.

Christian mengulurkan tangan.

"Perkenalkan, gue Christian."

Freyan sempat terlihat sedikit terkejut sebelum akhirnya menyambut uluran tangan tersebut.

"Freyan."

Christian mengangguk singkat. Setelah melepaskan jabat tangan itu, ia menoleh sebentar ke arah Kathrin, lalu kembali menatap Freyan.

Dengan nada tenang, tanpa sedikit pun terdengar ragu, Christian berkata, "Pacarnya Kathrina Irene."

Ada penekanan yang jelas pada setiap katanya, terutama ketika menyebut statusnya. Bukan sekadar menjawab pertanyaan Freyan. Christian seolah sengaja memastikan bahwa tidak ada ruang untuk salah paham.

Kathrin menoleh cepat ke arahnya.

Christian kemudian berdiri di samping Kathrin. Tanpa banyak bicara, ia merangkul bahu gadis itu dan menariknya sedikit mendekat.

Sebuah senyum tipis muncul di wajahnya. Ia bahkan sempat mengangkat sebelah alis ke arah Freyan, seolah sedang menyampaikan sesuatu tanpa perlu mengucapkannya.

*Dia punya gue.*

Kathrin menatapnya dengan ekspresi yang sulit disembunyikan. Terkejut, sedikit salah tingkah, sekaligus tidak tahu harus bereaksi seperti apa.

Sementara itu, Marsha sudah menunduk, berusaha keras menahan senyum. Indah hanya meliriknya dengan ekspresi tenang, meskipun sudut bibirnya ikut terangkat.

Justin yang baru tiba bersama Daniel hampir saja tertawa.

"Anjir," gumamnya pelan.

Daniel menyenggol lengannya, menyuruhnya diam.

Freyan mengangguk kecil. "Oh, pacar lo ternyata."

"Iya," jawab Christian singkat.

Tidak ada tambahan penjelasan. Tidak ada usaha untuk memperpanjang percakapan.

Christian hanya mempertahankan rangkulannya di bahu Kathrin, seolah hal itu merupakan sesuatu yang sangat biasa baginya.

Freyan tersenyum tipis. "Oke, paham."

"Bagus," sahut Christian.

Kathrin langsung menoleh. "Chris."

"Apa?"

"Nggak ada."

Christian menatapnya sebentar, kemudian tersenyum kecil sebelum kembali menghadap Freyan.

Beberapa detik kemudian, Freyan berpamitan karena harus menemui temannya di gedung sebelah. Ia sempat melambaikan tangan kepada Kathrin sebelum akhirnya pergi meninggalkan mereka.

Begitu Freyan cukup jauh, Marsha langsung mengeluarkan suara yang sejak tadi ditahannya.

"Ya ampun."

Kathrin menatapnya. "Apaan?"

Marsha menggeleng sambil tersenyum lebar. "Nggak. Gue cuma baru lihat sesuatu yang menarik hari ini."

Indah ikut tersenyum. "Sangat menarik."

Christian melepaskan rangkulannya, lalu memasukkan kedua tangan ke saku celana.

"Berisik."

"Siapa yang berisik?" balas Marsha. "Gue cuma mengapresiasi."

Justin tertawa. "Gue juga. Ternyata Christian bisa juga ngomong sepanjang itu."

Daniel mengangguk. "Apalagi pakai nama lengkap."

"Udah, deh," kata Christian datar.

Kathrin masih diam. Ia menunduk sebentar, menyembunyikan senyum kecil yang sejak tadi muncul di wajahnya.

Ada sesuatu yang terasa menyenangkan dari cara Christian memperkenalkan dirinya tadi. Bukan karena ia merasa harus ditandai sebagai milik seseorang, melainkan karena Christian tidak terlihat ragu untuk mengakui hubungan mereka.

Padahal belakangan ini, Kathrin sering merasa seperti satu-satunya orang yang berusaha memastikan bahwa mereka masih memiliki hubungan yang sama.

Hari ini, Christian justru melakukannya tanpa diminta.

Christian menoleh kepadanya. "Kita pulang?"

Kathrin mengangkat wajah. "Sekarang?"

"Iya. Udah sore."

"Oh. Boleh."

Christian mengambil tas yang tadi diletakkan di samping bangku. Sebelum berjalan, ia sempat menoleh kepada Justin dan Daniel.

"Gue duluan."

Justin mengangkat tangan. "Hati-hati, pasangan paling harmonis."

"Mulut lo."

Tawa mereka terdengar ketika Christian mulai berjalan bersama Kathrin.

Marsha memperhatikan keduanya sampai agak menjauh, lalu mendekatkan wajahnya ke arah Indah. "Anjir, akhirnya inget juga kalau punya pacar."

Indah terkekeh pelan. "Setidaknya hari ini dia menunjukkan sesuatu."

"Semoga bukan cuma hari ini."

Kalimat Marsha membuat Indah terdiam sebentar.

Ia kembali memandang Kathrin dan Christian yang kini berjalan berdampingan menuju tempat parkir. Dari belakang, mereka terlihat seperti pasangan biasa. Tidak ada yang aneh.

Tidak ada yang menunjukkan bahwa belakangan ini hubungan mereka sedang dipenuhi jarak yang sulit dijelaskan.

Namun, Indah tahu satu hal. Satu momen manis tidak selalu berarti semua masalah sudah selesai.

/༺ ────── ❦ ────── ༻/

Di tempat parkir, Christian mengambil helm dari motornya dan menyerahkannya kepada Kathrin. "Ini."

Kathrin menerima helm itu. "Makasih."

Christian menunggu sampai Kathrin mengenakannya, lalu membantu merapikan tali pengait yang sedikit terlipat. "Udah?"

"Udah."

Christian naik ke motor. Kathrin duduk di belakangnya seperti biasa, kemudian meraih sisi jaket cowok itu.

Sebelum motor dinyalakan, Kathrin sempat memanggilnya. "Chris."

"Hm?"

"Tadi..."

Christian menoleh sedikit. "Kenapa?"

Kathrin menggeleng kecil. "Nggak jadi."

"Ya udah."

Motor mulai melaju meninggalkan halaman sekolah.

Kathrin memperhatikan punggung Christian selama perjalanan. Ada banyak hal yang ingin ia tanyakan tentang kejadian tadi, tetapi ia belum menemukan cara untuk memulainya.

Sementara Christian sendiri sesekali melirik kaca spion, memastikan Kathrin duduk dengan nyaman.

Beberapa menit kemudian, ia akhirnya membuka suara.

"Freyan itu siapa?"

Kathrin sedikit terkejut. "Temen sekolah."

"Temen doang?"

"Iya. Emang kenapa?"

"Nggak."

Kathrin tersenyum kecil di balik helmnya. Jawaban itu terdengar sederhana, tetapi ia bisa menangkap sesuatu yang berbeda dari nada suara Christian.

"Kenapa? Cemburu?"

Christian tidak langsung menjawab. "Enggak."

Kathrin tertawa pelan. "Bohong."

"Ya udah, terserah."

"Berarti cemburu."

Christian menghela napas kecil. "Katanya temen."

"Memang."

"Ya udah."

Kathrin kembali tersenyum. Untuk pertama kalinya setelah beberapa hari terakhir, percakapan singkat di antara mereka tidak terasa seperti sesuatu yang harus dipaksakan.

Namun, ia juga tidak ingin terlalu cepat menyimpulkan apa pun.

Sebab ia tahu, yang ia rindukan bukan hanya Christian yang cemburu ketika ada cowok lain mendekatinya. Ia merindukan Christian yang mau mendengarkan cerita-ceritanya, menanyakan hal-hal kecil, dan hadir bahkan ketika tidak ada orang lain yang berusaha mendekatinya.

Dan mungkin, Christian pun belum sepenuhnya memahami itu.

Malamnya, Kathrin sedang duduk di atas tempat tidur ketika ponselnya bergetar.

Satu pesan masuk dari Christian.
🦊Christian: *"Udah makan?"*
Kathrin menatap layar beberapa saat. Ia tersenyum tipis sebelum membalas.
🌺Kathrina: *"Udah. Kamu?"*
🦊Christian: *"Udah juga."*
🌺Kathrina: *"Tadi makasih, ya."*
🦊Christian: *"Buat apa?"*

🌺Kathrina: *"Yang tadi sore."*
Beberapa saat berlalu sebelum balasan berikutnya muncul.
🦊Christian: *"Oh. Biasa aja."*
Kathrin terkekeh kecil.
🌺Kathrina: *"Katanya biasa aja, tapi tadi sampai pakai nama lengkap."*
🦊Christian: *"Biar jelas."*
🌺Kathrina: *"Jelas apa?"*
🦊Christian: *"Kalau lo punya pacar."*

Kathrin menggigit bibir bawahnya, berusaha menahan senyum yang semakin lebar.
🌺Kathrina: *"Iya, Pak Christian."*
🦊Christian: *"Jangan aneh-aneh."*
🌺Kathrina: *"Aku nggak aneh-aneh kok."*
🦊Christian: *"Bagus."*
Percakapan itu berhenti beberapa saat. Kathrin sempat berpikir Christian akan kembali menghilang seperti biasanya. Namun, kali ini sebuah pesan lain muncul.
🦊Christian: *"Besok pulang bareng lagi?"*

Kathrin membaca pesan itu dua kali.
🌺Kathrina: *"Mau jemput?"*
🦊Christian: *"Iya."*
🌺Kathrina: *"Boleh."*
Ia meletakkan ponselnya di atas dada, menatap langit-langit kamar dengan senyum kecil.

Hari ini memang tidak mengubah semuanya. Mereka masih punya banyak hal yang belum dibicarakan. Masih ada percakapan yang tertunda, pertanyaan yang belum terjawab, dan jarak yang belum sepenuhnya hilang.

Namun, setidaknya hari ini Christian datang mendekat.

Dan untuk sementara, Kathrin ingin menikmati langkah kecil itu tanpa memaksanya menjadi sebuah janji.

Sebab yang ia butuhkan bukan seseorang yang hanya mengaku sebagai pacarnya di hadapan orang lain.

Ia ingin seseorang yang tetap memilih mendekat, bahkan ketika tidak ada siapa-siapa yang sedang mencoba mengambil tempatnya.
`},
{title: "JANGAN BIARKAN AKU MENEBAK",
    text: `
/"Cemburu mungkin menjadi tanda bahwa seseorang masih takut kehilangan. Namun, bagaimana jika orang yang dicemburui justru sudah lebih dulu merasa kehilangan?"/
/༺ ────── ❦ ────── ༻/
Pagi itu, Christian datang lebih awal dari biasanya. Motor hitamnya berhenti di depan gerbang sekolah beberapa menit sebelum bel masuk berbunyi. Ia mematikan mesin, melepas helm, kemudian mengeluarkan ponsel dari saku jaket.

Ada satu pesan yang belum dibalas sejak semalam.

Bukan pesan penting sebenarnya. Hanya percakapan ringan yang berakhir dengan ucapan selamat tidur. Namun, entah mengapa, pagi itu ia merasa ingin memastikan Kathrin sudah bangun.

🦊Christian: *"Udah bangun?"*

Pesan terkirim.

Christian memasukkan kembali ponselnya ke saku, lalu menyandarkan tubuh pada motor. Ia menunggu sambil memperhatikan beberapa siswa yang mulai berdatangan.

Lima menit berlalu.

Tidak ada balasan.

Sepuluh menit.

Masih sama.

Christian kembali membuka ponselnya. Ia sempat melihat tanda pesan sudah terkirim, tetapi belum dibaca.

Biasanya Kathrin akan membalas dengan sesuatu yang tidak pernah benar-benar penting. Bisa berupa keluhan karena masih mengantuk, foto sarapan, atau sekadar mengirim stiker yang tidak ada hubungannya dengan pertanyaan Christian.

Pagi ini tidak ada apa-apa.

"Nyari siapa?"

Christian menoleh. Justin baru saja tiba dengan tas yang menggantung di satu bahu.

"Nggak nyari siapa-siapa."

Justin melirik ponselnya. "Nungguin Kathrin?"

"Nggak."

"Terus dari tadi ngeliatin gerbang kenapa? Nunggu presiden lewat?"

Christian memasukkan ponsel ke saku. "Berisik."

Justin terkekeh. Ia mengikuti arah pandang Christian ke gerbang sekolah, lalu mengangkat alis ketika melihat sosok Kathrin datang bersama Marsha dan Indah.

"Nah, itu orangnya."

Christian langsung berdiri lebih tegak.

Namun, ada yang sedikit berbeda.

Kathrin berjalan di antara Marsha dan Indah. Ia sedang tertawa mendengar sesuatu yang dikatakan Marsha, sementara kedua tangannya sibuk merapikan tali tas. Ketika melewati gerbang, pandangannya sempat bertemu dengan Christian.

Biasanya, Kathrin akan langsung menghampirinya. Pagi ini, gadis itu hanya memberikan senyum tipis. Setelah itu, ia kembali berjalan bersama kedua temannya.

Christian memperhatikan mereka menjauh.

Justin menoleh kepadanya. "Nggak disamperin?"

"Sebentar."

"Sebentar apanya?"

Christian tidak menjawab. Ia masih menunggu Kathrin menoleh lagi. Namun, gadis itu tidak melakukannya.

/༺ ────── ❦ ────── ༻/

Di dalam kelas, Kathrin duduk bersama Marsha sebelum pelajaran dimulai. Indah berada di bangku belakang mereka, sedang menyelesaikan catatan yang belum sempat disalin kemarin.

Marsha sesekali melirik Kathrin yang sejak tadi sibuk dengan ponselnya.

"Lo kenapa?"

"Nggak kenapa-kenapa."

"Jawaban paling mencurigakan."

Kathrin meletakkan ponselnya di atas meja. "Apaan, sih?"

"Lo dari tadi nggak ngomong."

"Emang biasanya gue harus ngomong terus?"

"Harus. Kalau lo diem, gue takut ada sesuatu yang terjadi."

Kathrin tertawa kecil. "Lebay."

Indah yang mendengar percakapan mereka ikut menoleh. "Christian belum datang?"

"Udah," jawab Kathrin.

"Terus?"

"Nggak ada."

Marsha menyipitkan mata. "Kalian berantem?"

"Nggak."

"Lo marah sama dia?"

Kathrin menggeleng.

Marsha menghela napas. "Kathrin, kalau ada sesuatu, ngomong aja."

Kathrin terdiam sejenak. Ia mengambil ponselnya lagi, membuka percakapan dengan Christian, kemudian memandang pesan yang dikirim cowok itu pagi tadi.

"Enggak tahu," jawabnya akhirnya.

Marsha dan Indah saling pandang.

"Aku cuma..." Kathrin menggantungkan kalimatnya. "Aku senang kemarin dia begitu."

"Yang waktu Freyan nanya lo punya pacar?" Marsha langsung menyambung.

Kathrin mengangguk.

"Terus?"

"Entahlah. Rasanya senang aja. Dia kelihatan nggak ragu buat bilang kalau dia pacarku."

Marsha mengangguk pelan. "Terus kenapa sekarang malah murung?"

Kathrin menunduk. "Karena aku jadi mikir."

"Mikir apa?"

"Kenapa dia baru kelihatan seperti itu kalau ada cowok lain yang mendekat?"

Tidak ada yang langsung menjawab.

Kathrin memainkan ujung lengan seragamnya. "Aku tahu Christian bukan orang yang suka menunjukkan perasaan. Dari awal juga aku tahu. Tapi kadang aku cuma pengin dia melakukan sesuatu tanpa harus ada alasan."

Indah menutup bukunya.

"Maksudnya?"

"Aku pengin dia nyariin aku karena memang pengin ketemu. Bukan karena takut ada orang lain yang deketin aku. Aku pengin dia nanya kabarku karena penasaran, bukan cuma karena kebetulan ingat."

Marsha mengembuskan napas pelan. "Lo udah pernah ngomong begitu ke dia?"

"Belum."

"Kenapa?"

Kathrin tersenyum tipis. "Takut."

"Takut apa?"

"Takut dia ngerasa aku terlalu banyak minta."

Marsha menatapnya beberapa detik sebelum akhirnya menggeleng. "Ya Tuhan, Kathrin."

"Apa?"

"Lo tuh pacaran sama manusia, bukan sama patung. Dia bisa diajak ngomong."

Indah tersenyum kecil. "Marsha benar. Tapi mungkin Kathrin juga perlu waktu untuk menyusun apa yang ingin dia sampaikan."

Kathrin mengangguk.

Ia tidak ingin marah hanya karena Christian tidak melakukan sesuatu sesuai keinginannya. Namun, ia juga tidak ingin terus berpura-pura bahwa semuanya baik-baik saja.

Untuk pertama kalinya, ia ingin Christian tahu bahwa ada hal-hal kecil yang selama ini ia simpan sendiri.

/༺ ────── ❦ ────── ༻/

Christian baru mendapatkan kesempatan berbicara dengan Kathrin saat jam istirahat.

Gadis itu sedang berjalan keluar kelas ketika Christian muncul dari arah tangga. "Kath."

Kathrin berhenti. "Hm?"

"Ke kantin?"

"Bareng Marsha sama Indah."

"Ya udah. Gue ikut."

Kathrin mengangguk singkat. "Terserah."

Christian berjalan di sampingnya. Ia sempat ingin meraih tangan Kathrin, tetapi gadis itu sedang memegang ponsel dan botol minum. Ia mengurungkan niatnya.

"Lo tadi berangkat sama siapa?"

"Sama Marsha."

"Kenapa nggak bilang?"

Kathrin menoleh. "Memangnya harus bilang?"

Christian sedikit mengernyit. "Biasanya bilang."

"Biasanya kamu juga nanya."

Kalimat itu membuat Christian terdiam. Kathrin terus berjalan, sementara Christian memperlambat langkahnya sedikit.

Di kantin, Marsha dan Indah sudah lebih dulu mendapatkan tempat duduk. Justin dan Daniel juga berada di sana, sedang menghabiskan makanan mereka.

"Eh, pasangan datang," seru Justin.

Marsha langsung menyahut, "Pasangannya doang yang datang. Orangnya belum tentu."

Justin tertawa.

Christian menarik kursi di sebelah Kathrin. "Maksudnya?"

"Nggak ada," jawab Marsha santai.

Kathrin duduk dan membuka bekal yang dibawanya. Christian memperhatikan kotak makan itu sebentar. "Lo bawa bekal?"

"Iya."

"Dari rumah?"

Kathrin menatapnya. "Emang dari mana?"

Christian mengangguk kecil. "Nggak."

Percakapan itu berhenti di sana.

Beberapa menit kemudian, Freyan melintas di depan meja mereka. Ia sempat menyapa Kathrin dan menanyakan tugas yang kemarin belum selesai.

"Kath, tugas matematika udah?"

"Udah. Kenapa?"

"Foto dong, nanti gue salin."

"Ya, nanti."

Freyan mengangguk. "Makasih, ya."

"Sama-sama."

Setelah Freyan pergi, Christian yang sejak tadi diam akhirnya bertanya, "Dia sering minta bantuan lo?"

Kathrin menoleh. "Siapa?"

"Freyan."

"Oh. Kadang."

"Sering ngobrol?"

"Kenapa?"

"Nanya aja."

Kathrin menatap Christian beberapa saat. Ada sedikit keinginan untuk tersenyum melihat ekspresi cowok itu, tetapi ia menahannya. "Kalau kamu mau tahu sesuatu, tanya aja langsung."

Christian mengerutkan dahi. "Gue cuma nanya."

"Iya."

"Lo kenapa?"

"Nggak kenapa-kenapa."

Kali ini, justru Christian yang terdiam. Ia mengenali jawaban itu. Jawaban yang sering ia gunakan setiap kali Kathrin mencoba mencari tahu apa yang sedang dipikirkannya.

Dan sekarang, Kathrin menggunakannya untuk menutup percakapan.

/༺ ────── ❦ ────── ༻/

Hari itu, Christian berniat mengantar Kathrin pulang seperti biasa. Namun, ketika bel pulang berbunyi, ia justru mendapatkan pesan singkat.

🌺Kathrina: *"Hari ini aku pulang sama Marsha."*
Christian membaca pesan itu dua kali.
🦊Christian: *"Kenapa?"*
🌺Kathrina: *"Mau mampir sebentar."*
🦊Christian: *"Gue jemput aja nanti."*
🌺Kathrina: *"Nggak usah. Makasih."*
Christian mengangkat wajah.

Kathrin sedang berjalan keluar kelas bersama Marsha dan Indah. Ia tidak menoleh ke arahnya. Christian segera menyusul. "Kath."

Kathrin berhenti. "Kenapa?"

"Gue anter."

"Nggak usah. Aku udah bilang sama Marsha."

"Ya, gue bisa anter kalian."

Marsha langsung menyela, "Nggak perlu, Chris. Gue bawa mobil."

Christian menatap Marsha, lalu kembali melihat Kathrin. "Lo kenapa?"

Kathrin menghela napas. "Aku nggak kenapa-kenapa."

"Terus kenapa dari tadi menghindar?"

"Aku nggak menghindar."

"Kath."

"Aku mau pulang dulu, Chris."

Kathrin berjalan kembali. Marsha dan Indah mengikutinya. Christian berdiri beberapa detik, memperhatikan punggung mereka.

Justin yang baru keluar kelas menghampiri. "Ditolak?"

Christian menoleh tajam. "Nggak."

"Terus?"

"Berisik."

Daniel datang dari belakang Justin. Ia sempat melihat ketiga gadis itu yang sudah hampir mencapai parkiran. "Kayaknya ada masalah."

Christian memasukkan ponsel ke saku. "Gue tahu."

Justin menatapnya. "Terus lo mau ngapain?"

Christian tidak langsung menjawab.

Untuk pertama kalinya, ia tidak tahu harus melakukan apa agar Kathrin kembali menghampirinya seperti biasa.

/༺ ────── ❦ ────── ༻/

Di dalam mobil, Marsha sesekali melirik Kathrin yang duduk di kursi penumpang. Indah berada di belakang, sibuk membalas pesan.

"Lo mau ke rumah gue?" tanya Marsha.

Kathrin mengangguk. "Boleh?"

"Ya boleh. Ngapain nanya?"

"Takut ngerepotin."

Marsha langsung menoleh. "Kathrina."

"Apa?"

"Jangan mulai."

Kathrin tertawa kecil.

Indah mengangkat wajah dari ponselnya. "Kita menginap saja sekalian?"

Kathrin menoleh ke belakang. "Hah?"

"Kalau kamu mau."

Marsha langsung menyetujui. "Setuju. Kita bikin acara menginap. Udah lama nggak."

"Besok sekolah, Sha."

"Ya terus? Kita nggak perlu tidur jam tiga pagi."

Indah tersenyum. "Kita bisa pesan makanan, nonton film, dan ngobrol."

Kathrin mengangguk pelan. "Boleh."

Marsha menyalakan lampu sein dan berbelok ke arah rumahnya.

Di dalam hati, Kathrin tahu ia sedang menghindari satu percakapan. Ia belum siap bertemu Christian dan berpura-pura tidak ada masalah.

Namun, ia juga tahu bahwa semakin lama ia diam, semakin sulit untuk menjelaskan apa yang sebenarnya ia rasakan.

Pukul tujuh malam, Christian sudah tiga kali menghubungi Kathrin. Tidak ada satu pun panggilan yang diangkat. Pesannya juga hanya dibaca tanpa balasan.

Ia duduk di sofa ruang keluarga dengan ponsel di tangan. Justin dan Daniel sedang berada di rumahnya, awalnya hanya ingin mengerjakan tugas bersama. Namun, sejak tadi Christian lebih banyak memperhatikan layar ponselnya daripada buku pelajaran.

"Lo kenapa, sih?" tanya Justin.

"Nggak."

"Jangan jawab nggak."

Christian meletakkan ponsel di meja. "Kathrin nggak mau ngomong sama gue."

Daniel mengangkat kepala. "Kenapa?"

"Nggak tahu."

Justin mendengus. "Lo nggak tahu atau nggak mau tahu?"

Christian menatapnya.

"Lo kemarin bisa banget datang, rangkul dia, terus bilang ke orang lain kalau dia pacar lo. Tapi sekarang, pas dia mulai menjauh, lo malah bingung?" Justin menyandarkan punggungnya. "Lo pikir hubungan itu cuma perlu dijaga kalau ada orang ketiga yang mendekat?"

"Justin," tegur Daniel.

"Apa? Gue salah?"

Christian mengusap wajahnya.

Daniel menutup buku. "Mungkin Kathrin lagi pengin sendiri. Tapi kalau lo merasa ada yang salah, jangan cuma menunggu dia cerita."

"Gue udah nanya."

"Terus?"

"Dia bilang nggak apa-apa."

Justin tertawa hambar. "Wah, berarti sekarang lo tahu rasanya."

Christian menghela napas panjang. Ia mengambil ponselnya lagi, membuka percakapan dengan Kathrin, kemudian mengetik pesan baru.

🦊Christian: *"Gue ada salah?"*

Pesan itu terkirim.

Beberapa menit kemudian, tanda dibaca muncul. Namun, tidak ada balasan.

Christian menatap layar cukup lama sebelum akhirnya meletakkan ponselnya kembali.

"Dia di mana?" tanya Daniel.

"Rumah Marsha, kayaknya."

Justin langsung menyeringai. "Waduh."

"Apa?"

"Kalau udah di rumah Marsha sama Indah, susah."

Christian mengernyit. "Kenapa?"

Daniel menjawab dengan nada datar, "Karena lo harus melewati dua penjaga gerbang."

Justin tertawa keras.

Christian tidak ikut tertawa. Ia justru mulai berpikir bagaimana caranya menemui Kathrin malam itu.

/༺ ────── ❦ ────── ༻/

Di rumah Marsha, suasana jauh lebih ramai.

Tiga gadis itu duduk di ruang keluarga dengan beberapa bungkus makanan di atas meja. Film yang mereka putar sudah berjalan hampir setengah jam, tetapi tidak satu pun dari mereka benar-benar memperhatikan ceritanya.

Marsha sibuk memilih camilan. Indah sedang merapikan bantal, sementara Kathrin duduk bersandar di sofa dengan selimut menutupi kakinya.

Ponselnya kembali bergetar. Nama Christian muncul di layar Kathrin hanya melihatnya sekilas.

Marsha melirik. "Nggak diangkat?"

"Nanti."

"Kasihan."

Kathrin menoleh. "Sha."

"Apa? Gue cuma bilang kasihan."

Indah duduk di sebelah Kathrin. "Kamu mau cerita?"

Kathrin diam sejenak, kemudian mengangguk. "Aku bingung harus mulai dari mana."

"Dari hal yang paling mengganggu pikiranmu."

Kathrin menatap layar televisi yang menampilkan adegan film tanpa benar-benar melihatnya. "Aku senang waktu Christian cemburu kemarin. Waktu dia bilang kalau dia pacarku, terus merangkul aku di depan Freyan."

Marsha mengangguk. "Gue juga lihat. Momen yang cukup langka."

Kathrin tertawa kecil.

"Tapi setelah itu aku malah kepikiran. Kenapa dia bisa begitu kalau ada orang lain yang mendekat, tapi selama ini dia seperti nggak sadar kalau aku juga butuh diperhatikan?"

Indah mendengarkan tanpa menyela.

"Aku nggak minta dia harus selalu ada. Aku tahu dia punya teman, punya urusan sendiri. Aku juga punya hidup sendiri. Tapi kadang aku pengin jadi bagian dari hal-hal kecil yang dia pikirkan."

Kathrin menarik napas.

"Kalau aku cerita sesuatu, aku pengin dia benar-benar dengar. Kalau aku kirim foto, aku pengin dia bertanya lebih dari sekadar bagus. Kalau aku bilang kangen, aku pengin dia nggak cuma jawab kita baru ketemu kemarin."

Marsha meletakkan camilan yang dipegangnya.

"Lo pernah bilang begitu?"

Kathrin menggeleng.

"Kenapa?"

"Aku takut."

"Takut dia marah?"

"Bukan. Takut dia merasa aku nggak pernah puas."

Indah mengusap pelan punggung tangan Kathrin. "Meminta perhatian dari pasangan bukan berarti kamu tidak pernah puas. Kalian hanya punya cara yang berbeda dalam menunjukkan rasa sayang."

"Tapi aku capek harus selalu mengerti."

Kalimat itu keluar lebih pelan dari sebelumnya.

Marsha menatapnya.

Kathrin menunduk. "Aku selalu mikir mungkin Christian lagi capek. Mungkin dia lagi banyak pikiran. Mungkin dia memang nggak suka cerita. Aku terus cari alasan supaya nggak salah paham sama dia."

Ia berhenti sebentar. "Tapi siapa yang mau mengerti kalau aku juga capek?"

Ruangan mendadak lebih sunyi.

Indah mengangguk pelan. "Kamu juga berhak dimengerti, Kathrin."

Kathrin mengusap sudut matanya sebelum air matanya benar-benar jatuh.

Marsha bergeser mendekat dan merangkulnya.

"Udah. Jangan nangis dulu. Nanti maskara lo luntur."

Kathrin tertawa di sela napasnya. "Sha, aku nggak pakai maskara."

"Ya makanya gue bilang jangan sampai luntur."

Indah ikut tertawa kecil. Untuk beberapa saat, Kathrin merasa sedikit lebih lega.

Namun, ponselnya kembali bergetar. Kali ini bukan panggilan.
🦊Christian: *"Gue mau ketemu."*
Kathrin menatap pesan itu.

Ia ingin membalas, tetapi belum tahu harus mengatakan apa.

Marsha melirik layar ponselnya, lalu mengambilnya perlahan dan meletakkannya terbalik di atas meja. "Besok aja."

"Sha..."

"Lo mau ngomong sama dia, kan? Ya ngomong. Tapi jangan cuma karena dia datang terus lo langsung lupa sama yang selama ini lo rasain."

Indah mengangguk. "Bicaralah saat kamu sudah siap. Jangan karena merasa harus segera menyelesaikan semuanya."

Kathrin mengangguk pelan. Malam itu, mereka sepakat menginap.

Dan tanpa sepengetahuan Kathrin, Marsha sudah berniat menjadi penghalang pertama bagi siapa pun yang datang mencarinya.

Pukul sembilan lewat, Christian akhirnya tidak tahan lagi. Ia berdiri dari sofa, mengambil jaket, lalu meraih kunci motor.

Justin yang sedang memainkan ponsel langsung menoleh. "Mau ke mana?"

"Rumah Marsha."

Justin tertawa. "Wah, berani juga."

Daniel ikut berdiri. "Gue ikut."

"Nggak usah."

"Justru harus. Kalau lo ditolak di depan pagar, setidaknya ada saksi."

Christian mendengus. Lima belas menit kemudian, mereka sudah berada di depan rumah Marsha.

Christian turun dari motor dan berjalan menuju pagar. Ia menekan bel sekali.

Tidak lama kemudian, Marsha muncul dari balik pintu depan. Ia membuka pintu pagar sedikit, cukup untuk melihat siapa yang datang. "Eh."

Christian berdiri tegak. "Kathrin ada?"

Marsha mengangkat alis. "Ada."

"Gue mau ketemu."

"Nggak bisa."

Christian terdiam. "Kenapa?"

"Udah tidur."

Christian melirik jam tangannya. "Jam segini?"

"Iya."

"Belum jam sepuluh."

"Terus?"

Christian menarik napas. "Gue cuma mau ngomong sebentar."

Marsha menyilangkan tangan. "Besok aja."

"Sha."

Mereka saling menatap beberapa detik. Dari belakang, Justin menutup mulutnya, menahan tawa. Daniel menyenggolnya agar tidak memperkeruh keadaan.

Christian mencoba sekali lagi. "Dia marah sama gue?"

Marsha tidak langsung menjawab. "Menurut lo?"

Christian menunduk sebentar.

Marsha menghela napas. Nada suaranya kemudian sedikit melunak.

"Chris, gue nggak melarang lo buat ketemu Kathrin selamanya. Tapi malam ini dia lagi sama gue dan Indah. Dia butuh waktu."

"Gue cuma mau tahu dia kenapa."

"Dan dia juga butuh lo berhenti menganggap semua masalah bisa selesai setelah lo datang dan nanya, 'Lo kenapa?'"

Christian terdiam.

Marsha melanjutkan, "Kadang dia bukan nggak mau cerita. Dia cuma capek harus menjelaskan hal yang seharusnya bisa lo sadari sendiri."

Kalimat itu membuat Christian tidak bisa langsung membalas.

"Besok," kata Marsha akhirnya. "Kalau dia mau ketemu, gue nggak akan larang."

Pintu pagar mulai ditutup.

Namun, sebelum Marsha masuk, Justin tiba-tiba menyahut dari belakang.

"Sha, titip salam buat Kathrin!"

Marsha menoleh. "Salam apa?"

"Salam dari pacarnya yang lagi ditolak."

Daniel langsung tertawa.

Christian memejamkan mata. "Justin."

Marsha justru ikut tertawa kecil sebelum akhirnya masuk kembali. Pintu tertutup. Christian masih berdiri di depan pagar selama beberapa detik.

Justin menepuk bahunya. "Ayo pulang, Romeo."

"Diam."

/༺ ────── ❦ ────── ༻/

Namun, Christian ternyata belum menyerah.

Sekitar dua puluh menit setelah mereka kembali ke rumah, sebuah ide bodoh muncul di kepalanya.

Ia mengambil ponsel dan menghubungi Justin. "Lo masih bangun?"

"Kenapa?"

"Ikut gue."

"Ke mana lagi?"

"Rumah Marsha."

Justin terdiam beberapa detik. Lalu terdengar tawanya. "LO MAU APA?"

"Jangan teriak."

Daniel yang berada di sebelah Justin ikut mendengar percakapan itu. "Jangan bilang lo mau nyoba masuk lagi."

Christian tidak menjawab.

Justin langsung tertawa lebih keras. "Gila. Lo mau manjat pagar?"

"Bukan pagar."

"Terus?"

Christian menatap layar ponselnya. "Balkonnya."

Hening.

Kemudian Justin tertawa sampai hampir menjatuhkan ponselnya.

"CHRISTIAN ADITAMA, LO UDAH GILA?"

"Berisik."

Daniel merebut ponsel dari tangan Justin. "Chris, jangan melakukan hal bodoh."

"Gue cuma mau ngomong."

"Ya besok."

"Kalau besok dia masih nggak mau ketemu?"

"Ya kasih dia waktu."

Christian terdiam. Namun, beberapa menit kemudian, ia tetap bersikeras pergi. Justin dan Daniel akhirnya ikut, bukan untuk mendukung rencananya, melainkan memastikan Christian tidak melakukan sesuatu yang benar-benar membahayakan dirinya.

/༺ ────── ❦ ────── ༻/

Ketiganya kembali tiba di depan rumah Marsha. Lampu ruang keluarga masih menyala. Dari luar, mereka bisa melihat bayangan seseorang bergerak melewati jendela.

Christian menunjuk ke arah samping rumah. "Balkonnya di sana."

Justin memandangnya tidak percaya. "Lo serius?"

Christian mengangguk. Daniel segera menahan bahunya. "Dengar, kalau aksesnya nggak aman, kita pulang. Nggak ada yang perlu dibuktikan dengan cara begini."

Christian mengangguk singkat. Mereka bergerak ke sisi rumah, tetapi baru beberapa langkah, Justin sudah mengeluarkan ponselnya.

Daniel menatapnya. "Lo ngapain?"

"Mendokumentasikan sejarah."

"Justin."

"Tenang. Gue nggak bakal upload."

Christian menoleh. "Kalian berdua mau bantu atau nggak?"

Justin mengacungkan jempol.

Beberapa menit kemudian, Christian akhirnya mencoba mendekati bagian balkon yang berada cukup rendah dari halaman samping. Ia mencari cara untuk menjangkau bagian teras kecil di bawahnya, tetapi gerakannya jauh dari meyakinkan.

Justin sudah mulai merekam.

"Saudara-saudara, malam ini kita menyaksikan seorang pria yang biasanya tidak punya banyak kata, kini rela mempertaruhkan harga dirinya demi seorang perempuan."

Daniel menahan tawa. "Jangan bikin narasi."

"Ini dokumenter."

Christian menoleh kesal. "Matikan."

"Fokus, Chris. Kathrin menunggu."

"Dia nggak nunggu."

"Ya makanya lo harus berusaha."

Christian mencoba sekali lagi, tetapi sepatunya justru sedikit tergelincir pada permukaan yang tidak stabil.

Daniel langsung menarik lengannya. "Udah! Jangan diterusin."

Christian menurunkan kakinya dan menghela napas.

Justin masih merekam. "Bagaimana perasaan Anda setelah gagal mencapai balkon?"

"Justin, gue sumpahin lo."

"Apakah ini karena kurang latihan atau karena kurang perhatian dari pacar?"

Daniel akhirnya tertawa.

Christian menatap mereka bergantian. "Gue pulang."

Namun, sebelum mereka sempat bergerak, suara dari atas terdengar.

"SIAPA DI SITU?"

Ketiganya membeku, lampu balkon menyala. Marsha muncul dengan rambut yang sedikit berantakan dan wajah mengantuk. Ia mengenakan jaket rumah, sambil memegang ponsel.

Beberapa detik kemudian, Indah muncul di belakangnya. Mereka memandang ke bawah.

Lalu melihat Christian.

Lalu Justin yang masih memegang ponsel dengan kamera menyala.

Marsha menyipitkan mata.

"Christian?"

Christian mengangkat wajah. "Hai."

Marsha menatapnya tidak percaya. "LO NGAPAIN DI SITU?"

Justin langsung menurunkan ponselnya, tetapi terlambat. Indah menutup mulut, berusaha menahan tawa.

Daniel mengangkat kedua tangan. "Kami cuma mengawasi."

"Justin?" Marsha menunjuk ponsel di tangan Justin. "Itu kenapa direkam?"

Justin tersenyum kaku. "Dokumentasi."

"Dokumentasi apaan?"

"Sejarah."

Marsha memijat pelipisnya. "Ya Tuhan, Kathrin!"

Nama itu membuat Christian langsung menoleh ke arah balkon. "Kathrin ada?"

Marsha menatapnya tajam. "Lo masih sempat nanya?"

Dari balik pintu balkon, terdengar suara langkah.

Kathrin muncul beberapa detik kemudian dengan selimut tersampir di bahunya. "Ada apa, Sha?"

Ia berhenti ketika melihat ke bawah. Matanya membesar. "Christian?"

Christian langsung berdiri lebih tegak. "Hai."

Kathrin menatapnya, lalu berpindah ke Justin dan Daniel. "Apa yang kalian lakukan?"

Justin langsung mengangkat ponselnya. "Gue cuma—"

"Justin," potong Daniel.

Marsha menoleh kepada Kathrin. "Pacar lo lagi mencoba jadi Spiderman."

Kathrin menutup wajah dengan kedua tangan. "Ya ampun, Chris."

Christian menggaruk belakang kepalanya. "Gue mau ketemu."

"Terus harus manjat?"

"Marsha nggak ngizinin masuk."

Marsha langsung menyahut, "Karena gue udah bilang besok!"

Kathrin masih menatap Christian dengan campuran bingung, malu, dan ingin tertawa.

"Turun dulu. Jangan aneh-aneh."

Christian mengangguk.

Daniel segera membantunya menjauh dari bagian balkon yang tadi dicoba didekati.

Justin masih merekam sampai Christian menoleh dan memberikan tatapan mengancam.

"Matikan kamera lo."

Justin tertawa. "Iya, iya."

Setelah Christian benar-benar berada di tempat aman, Marsha menghela napas panjang.

"Besok lo datang baik-baik. Paham?"

Christian mengangguk.

"Dan jangan pernah coba-coba manjat rumah orang lagi."

"Iya."

"Bagus. Sekarang pulang."

Namun, sebelum Marsha menutup pintu balkon, Kathrin memanggilnya. "Sha."

"Apa?"

"Aku mau ngomong sebentar sama Christian."

Marsha menatap Kathrin, kemudian Christian. Indah mendekat dan berbisik pelan kepada Marsha. "Mungkin mereka memang perlu bicara."

Marsha menghela napas, lalu menunjuk Christian dari atas. "Lima belas menit. Dan kalian jangan ke mana-mana."

Christian mengangguk cepat. "Terima kasih."

"Jangan terima kasih dulu. Gue masih kesel."

/༺ ────── ❦ ────── ༻/

Beberapa menit kemudian, Kathrin turun ke halaman depan bersama Marsha dan Indah.

Christian berdiri di dekat pagar. Justin dan Daniel sudah menunggu agak jauh, tetapi masih bisa melihat mereka.

Kathrin berhenti beberapa langkah dari Christian. Untuk beberapa saat, keduanya tidak mengatakan apa-apa.

Christian akhirnya membuka suara. "Lo marah sama gue?"

Kathrin menunduk. "Sedikit."

"Kenapa?"

Kathrin mengangkat wajah. "Chris, aku boleh jujur?"

Christian mengangguk.

"Aku capek."

Christian terdiam.

"Bukan capek sama kamu," lanjut Kathrin. "Aku capek merasa harus selalu jadi orang yang mulai duluan. Aku capek harus mikir berkali-kali sebelum cerita sesuatu ke kamu karena takut kamu lagi nggak ingin diganggu."

Christian menatapnya tanpa menyela.

"Aku tahu kamu nggak banyak bicara. Aku tahu kamu bukan orang yang suka cerita panjang. Tapi aku juga punya perasaan, Chris. Aku juga pengin dicari. Aku juga pengin ditanya."

Kathrin menarik napas.

"Kadang aku cuma pengin kamu tahu kalau aku sedang sedih tanpa harus aku bilang berkali-kali."

Christian menunduk.

"Aku pikir selama ini aku udah berusaha mengerti kamu. Kalau kamu sibuk, aku tunggu. Kalau kamu nggak balas, aku pikir mungkin kamu lagi ada urusan. Kalau kamu nggak mau telepon, aku bilang nggak apa-apa."

Suaranya mulai bergetar.

"Tapi lama-lama aku jadi bingung. Apa memang aku yang terlalu banyak mau? Apa aku terlalu menuntut?"

Christian segera menggeleng. "Nggak."

Kathrin tertawa kecil, tetapi terdengar pahit. "Aku bahkan sempat mikir..."

Ia berhenti sebentar.

Christian menatapnya. "Apa?"

Kathrin menunduk, mengumpulkan keberanian. "Aku pikir kamu udah nggak sayang lagi sama aku..."

Kalimat itu membuat Christian seolah kehilangan kata-kata.

Kathrin melanjutkan sebelum keberaniannya hilang. "Aku tahu kamu nggak pernah bilang begitu. Kamu juga nggak pernah benar-benar ninggalin aku. Tapi kadang rasanya seperti itu. Kamu ada, tapi aku nggak tahu harus mendekat dari mana."

Christian menatap Kathrin cukup lama.

Ia ingin langsung menyangkal. Ingin mengatakan bahwa ia masih menyayanginya, bahwa tidak pernah sekali pun terlintas di pikirannya untuk berhenti mencintai gadis itu.

Namun, ia juga tahu bahwa mengatakan itu saja tidak cukup. "Kath..."

Kathrin mengusap sudut matanya.

"Aku nggak minta kamu berubah jadi orang lain. Aku cuma pengin kamu lebih terbuka sama aku. Kalau ada masalah, bilang. Kalau lagi capek, bilang. Kalau lagi nggak pengin ngobrol, juga nggak apa-apa. Tapi jangan bikin aku terus menebak-nebak."

Christian mengangguk pelan. "Gue masih sayang sama lo."

Kathrin terdiam.

"Gue nggak pernah berhenti."

Christian menghela napas, kemudian melanjutkan dengan suara lebih rendah.

"Tapi gue sadar, selama ini gue terlalu sering menganggap lo bakal ngerti sendiri."

Ia menatap Kathrin.

"Gue pikir selama gue masih jemput lo, masih nganter lo pulang, masih ada di samping lo, semuanya bakal baik-baik aja."

Kathrin mendengarkan.

"Gue nggak sadar kalau ternyata lo merasa sendirian."

Christian mengusap tengkuknya.

"Kadang gue punya banyak hal di kepala, tapi gue nggak tahu harus cerita dari mana. Gue takut kalau gue cerita, malah bikin lo ikut kepikiran. Jadi gue simpan sendiri."

"Kenapa kamu nggak pernah bilang?"

"Karena gue nggak terbiasa."

Christian tersenyum kecil, tetapi tidak ada kegembiraan di sana. "Dan mungkin gue terlalu nyaman karena lo selalu ada."

Kathrin menatapnya.

"Gue tahu itu bukan alasan."

Ia berhenti sejenak.

"Lo selalu cerita hal-hal kecil ke gue. Tentang makanan yang lo coba, tentang Marsha yang bikin ulah, tentang Indah, tentang apa pun. Gue sering jawab seadanya karena gue nggak tahu harus ngomong apa."

Christian menunduk. "Padahal gue suka dengar cerita lo."

Kathrin terdiam.

"Gue cuma nggak pernah nunjukin." Christian mengangkat wajah kembali.

"Dan soal kemarin... waktu gue bilang ke Freyan kalau gue pacar lo, gue memang cemburu."

Kathrin sedikit mengangkat alis.

Christian menghela napas. "Gue nggak suka lihat dia terlalu dekat sama lo."

"Kenapa?"

"Karena gue takut."

"Takut apa?"

Christian terdiam sejenak. "Takut ada orang lain yang bisa bikin lo merasa lebih diperhatikan daripada gue."

Kathrin tidak langsung menjawab.

Christian melanjutkan, "Tapi sekarang gue sadar, selama ini gue sendiri yang bikin lo merasa kurang diperhatikan."

Angin malam bergerak pelan melewati halaman. Kathrin menunduk, memainkan ujung selimut yang masih tersampir di bahunya.

"Chris, aku nggak mau kamu berubah cuma karena takut kehilangan aku."

"Gue tahu."

"Aku pengin kamu berubah karena memang mau menjaga hubungan ini."

Christian mengangguk. "Gue mau."

Kathrin menatapnya. "Bener?"

"Iya."

Christian menarik napas panjang. "Gue mungkin nggak langsung bisa jadi orang yang banyak cerita. Tapi gue bisa mulai belajar. Gue bisa lebih sering nanya kabar lo, dengerin cerita lo, dan bilang kalau ada sesuatu yang lagi gue pikirin."

Ia berhenti sejenak.

"Gue juga nggak mau lo terus-terusan merasa harus minta perhatian dari gue."

Kathrin tersenyum tipis. "Aku juga harus belajar ngomong kalau ada yang bikin aku nggak nyaman. Jangan cuma diam terus berharap kamu ngerti."

Christian mengangguk.

"Iya."

"Jadi kita sama-sama belajar?"

"Iya."

Kathrin mengusap pipinya. "Terus soal tadi..."

Christian mengernyit. "Yang mana?"

"Yang kamu manjat."

Christian langsung memalingkan wajah. "Itu..."

Kathrin akhirnya tertawa. "Kamu kenapa sih?"

"Gue mau ketemu lo."

"Ya tinggal besok."

"Gue nggak bisa nunggu."

Kathrin menggeleng sambil tersenyum. "Kamu tuh."

Christian ikut tersenyum kecil.

Dari kejauhan, Justin yang sejak tadi memperhatikan akhirnya berbisik kepada Daniel. "Kayaknya berhasil."

Daniel mengangguk. "Tapi videonya lebih berharga."

Justin tertawa pelan. "Besok gue kirim ke grup."

"Jangan."

"Kenapa?"

"Lo mau mati?"

Lima belas menit berlalu lebih cepat dari yang mereka kira. Marsha akhirnya membuka pintu depan dan memanggil Kathrin.

"Kath, udah malem!"

Kathrin menoleh. "Iya!"

Christian menghela napas. "Udah harus pulang?"

"Iya. Aku nginep di sini."

Christian mengangguk pelan. "Besok ketemu?"

Kathrin tersenyum. "Ketemu."

"Jangan lupa sarapan."

Kathrin menatapnya beberapa detik. "Kamu juga jangan lupa."

Christian mengangguk.

Sebelum kembali masuk, Kathrin sempat mendekat dan merapikan bagian jaket Christian yang sedikit terlipat. "Makasih udah datang."

Christian tersenyum tipis. "Makasih udah mau ngomong."

Kathrin mengangguk, lalu berjalan kembali ke dalam rumah. Christian masih berdiri di sana sampai pintu tertutup.

Justin dan Daniel segera menghampirinya.

"Selamat, Romeo," kata Justin sambil menepuk bahunya.

Christian mendengus. "Pulang."

Daniel tertawa. "Gimana?"

"Udah."

"Udah baikan?"

Christian mengangguk.

Justin mengangkat ponselnya. "Bagus. Berarti gue punya hadiah."

Christian menoleh curiga. "Apa?"

Justin memperlihatkan rekaman beberapa menit sebelumnya.

Di layar terlihat Christian yang berusaha mendekati balkon, sementara Daniel sibuk menahan lengannya dan Justin merekam sambil tertawa.

Christian menatap layar itu tanpa ekspresi. "Lo rekam semua?"

"Sebagian."

"Hapus."

"Nggak."

"Justin."

"Ini bukti perjuangan cinta."

Daniel ikut tertawa. "Gue rasa ini harus disimpan."

Christian merebut ponsel Justin, tetapi Justin sudah lebih dulu menjauh. Malam itu, mereka pulang dengan suara tawa dan ancaman Christian yang tidak benar-benar serius.

Namun, di balik semua kekonyolan tersebut, ada sesuatu yang berbeda.

Untuk pertama kalinya setelah sekian lama, Christian tahu apa yang harus ia perbaiki.

Dan Kathrin akhirnya tidak perlu lagi menyimpan semua keluhannya sendirian.

/༺ ────── ❦ ────── ༻/

Malam semakin larut.

Di kamar Marsha, ketiga gadis itu sudah berganti pakaian dan bersiap tidur. Film yang tadi diputar sudah selesai, sementara bungkus makanan masih menumpuk di meja.

Marsha sedang menyisir rambut ketika Kathrin kembali membuka ponselnya.

Satu pesan baru masuk.
🦊Christian: *"Udah masuk kamar?"*
🌺Kathrina: *"Udah."*
🦊Christian: *"Tidur yang cukup."*
🌺Kathrina: *"Kamu juga."*
Beberapa detik kemudian, Christian mengirim pesan lagi.
🦊Christian: *"Kath."*
🌺Kathrina: *"Apa?"*

🦊Christian: *"Gue sayang sama lo."*
Kathrin berhenti bergerak. Ia membaca kalimat itu sekali lagi. Tidak panjang. Tidak dihiasi kata-kata manis. Hanya sebuah kalimat sederhana yang sebenarnya sudah sering ia dengar, tetapi malam ini terasa berbeda.
🌺Kathrina: *"Aku juga sayang kamu."*
🦊Christian: *"Maaf kalau selama ini bikin lo merasa sendirian."*
Kathrin menatap layar cukup lama sebelum membalas.
🌺Kathrina: *"Jangan cuma minta maaf, ya."*

🦊Christian: *"Iya. Gue usahain."*
🌺Kathrina: *"Aku tunggu."*
🦊Christian: *"Jangan terlalu lama."*
🌺Kathrina: *"Kalau kamu serius, nggak akan lama."*
🦊Christian: *"Siap, Bu Kathrin."*
Kathrin tertawa kecil.

Marsha yang sejak tadi memperhatikan langsung mendekat. "Apaan?"

"Nggak ada."

"Christian?"

Kathrin mengangguk.

Marsha tersenyum puas. "Udah baikan?"

"Udah ngobrol."

Indah yang sedang merapikan bantal ikut menoleh. "Bagus."

Kathrin meletakkan ponselnya.

"Sha, Indah makasih, ya."

Marsha mengibaskan tangan. "Apaan sih. Lo temen gue."

"Udah mau dengerin. Kalian selalu ada buat gue"

"Ya memang kerjaan gue."

Indah tersenyum. "Dan besok jangan lupa, kamu tetap harus melihat apakah ada perubahan. Jangan hanya berpegang pada satu malam yang menyenangkan."

Kathrin mengangguk. "Aku tahu."

Marsha lalu merebahkan diri di kasur. "Udah, sekarang tidur. Besok gue nggak mau ada yang telat."

Kathrin ikut berbaring di sampingnya. Beberapa menit kemudian, lampu kamar dimatikan.

Di tengah gelap, Kathrin masih memikirkan percakapan malam itu. Ia belum tahu apakah semuanya akan benar-benar berubah.

Ia juga tidak ingin menaruh harapan terlalu tinggi hanya karena Christian akhirnya mengatakan hal-hal yang selama ini ingin ia dengar. Namun, setidaknya malam ini mereka tidak lagi bersembunyi di balik jawaban sederhana.

Tidak ada lagi *aku nggak apa-apa* yang digunakan untuk menutup semua pertanyaan. Tidak ada lagi *terserah* yang sebenarnya menyimpan kekecewaan.

Mereka akhirnya mulai berbicara. Dan mungkin, hubungan yang sempat terasa begitu jauh itu tidak membutuhkan janji besar untuk kembali dekat.

Mereka hanya perlu berhenti membiarkan satu sama lain menebak.

Di rumahnya, Christian masih belum tidur.

Ia berbaring sambil menatap langit-langit kamar. Ponselnya berada di samping bantal, menampilkan percakapan terakhir dengan Kathrin.

Ia membuka kembali pesan-pesan lama mereka.

Foto makanan yang pernah dikirim Kathrin. Cerita tentang Marsha. Keluhan tentang tugas sekolah. Video singkat yang tidak penting. Bahkan pesan-pesan yang dulu hanya ia balas dengan satu atau dua kata.

Christian membaca semuanya satu per satu.

Baru sekarang ia menyadari betapa banyak hal yang sebenarnya sudah diberikan Kathrin kepadanya.

Gadis itu tidak pernah meminta sesuatu yang besar. Ia hanya ingin dilibatkan dalam hari-hari Christian, sebagaimana ia selalu berusaha melibatkan Christian dalam hari-harinya.

Christian menghela napas.

Ia membuka ruang pesan, mengetik sesuatu, lalu menghapusnya.

Mengetik lagi,.menghapus lagi. Akhirnya, ia mengirim satu pesan.
🦊Christian: *"Besok ceritain hari lo, ya. Gue mau denger."*
Tidak lama kemudian, balasan masuk.
🌺Kathrina: *"Besok ceritanya banyak."*
Christian tersenyum.

🦊Christian: *"Gue siap dengerin."*
Ia meletakkan ponsel dan memejamkan mata.

Besok mungkin mereka masih akan canggung. Mungkin masih ada kebiasaan lama yang sulit diubah. Mungkin Christian akan kembali kehabisan kata-kata, atau Kathrin kembali memilih diam karena takut dianggap terlalu banyak meminta.

Namun, kali ini mereka sudah tahu bahwa diam bukan satu-satunya pilihan. Sebab mencintai seseorang bukan hanya tentang memastikan orang lain tahu bahwa ia adalah milik kita. Melainkan juga memastikan bahwa ia tidak perlu merasa sendirian ketika sedang bersama kita.
`},
{title: "MENEMUKAN JALAN PULANG",
    text: `
/"Pada akhirnya, cinta bukan tentang seberapa sering kita mengatakan bahwa kita tidak ingin kehilangan seseorang. Melainkan tentang seberapa sungguh-sungguh kita berusaha agar orang itu tidak merasa sendirian."/
/༺ ────── ❦ ────── ༻/
Beberapa minggu telah berlalu sejak malam ketika Christian nekat mencoba memanjat balkon rumah Marsha.

Dan, tentu saja, kejadian itu belum benar-benar dilupakan.

Terutama oleh Justin. "Eh, Spiderman!"

Christian yang sedang membuka loker langsung menoleh malas. "Apa?"

Justin menyeringai. "Gimana kabar balkon?"

Daniel yang berdiri di sampingnya langsung tertawa.

"Masih kuat?" tambah Justin.

Christian menutup lokernya. "Lo nggak punya kerjaan lain?"

"Ada. Mengingatkan sejarah."

"Sejarah apaan?"

"Sejarah seorang laki-laki yang rela memanjat rumah orang demi cinta."

Daniel menggeleng sambil tersenyum. "Gue masih punya videonya."

Christian menatap keduanya bergantian. "Hapus."

"Nggak."

"Daniel."

"Jangan lihat gue. Justin yang merekam."

Justin langsung mundur beberapa langkah. "Wah, jangan bawa-bawa nama gue."

Christian menghela napas panjang, lalu berjalan meninggalkan mereka.

Dari ujung koridor, Kathrin yang baru datang bersama Marsha dan Indah melihat kejadian itu.

"Ada apa?" tanyanya.

Justin langsung menunjuk Christian. "Pacar lo."

Kathrin menoleh. "Kenapa?"

"Dia lagi menyangkal masa lalunya."

Christian berhenti berjalan. "Justin."

Kathrin mengangkat alis. "Masa lalu apa?"

"Nggak ada," jawab Christian cepat.

Daniel tertawa. "Nanti gue ceritain."

"Jangan," kata Christian.

Marsha yang sudah memahami arah pembicaraan itu langsung tertawa. "OH, YANG BALKON ITU?"

"Marsha," tegur Christian.

Kathrin ikut tertawa. "Udah, jangan gangguin dia."

Christian menoleh kepadanya. "Makasih."

"Sama-sama, Spiderman."

Justin langsung tertawa paling keras. Christian hanya bisa menggeleng. Namun, kali ini ia tidak benar-benar kesal.

Sebab ada sesuatu yang terasa berbeda ketika Kathrin tertawa di dekatnya. Sesuatu yang selama beberapa waktu sempat hilang dari keseharian mereka.

Dan Christian mulai menyadari bahwa ia ingin mempertahankan hal itu.

Perubahan itu tidak datang dalam satu malam.

Tidak ada kejadian besar yang membuat Christian tiba-tiba menjadi seseorang yang sangat romantis atau pandai merangkai kata-kata. Ia tetap menjadi dirinya sendiri—tidak banyak bicara, kadang terlihat cuek, dan sesekali masih kesulitan menjelaskan apa yang sedang dipikirkan.

Namun, ada beberapa hal yang mulai ia lakukan. Pagi-pagi, sebelum Kathrin tiba di sekolah, Christian mulai mengirim pesan.
🦊Christian: *"Udah bangun?"*
🌺Kathrina: *"Udah. Kenapa?"*

🦊Christian: *"Sarapan dulu. Jangan cuma minum."*
🌺Kathrina: *"Iya, Pak."*
🦊Christian: *"Serius."*
🌺Kathrina: *"Iyaaa. Cerewet."*
Dan ketika Kathrin mengirim foto makanannya, Christian tidak lagi hanya membalas dengan satu kata.
🦊Christian: *"Itu yang kemarin lo bilang enak?"*
🌺Kathrina: *"Iya! Akhirnya beli lagi."*

🦊Christian: *"Besok beliin gue juga."*
🌺Kathrina: *"Lah, beli sendiri."*
🦊Christian: *"Mau dibeliin pacar."*
Kathrin biasanya akan membalas dengan stiker atau kalimat yang membuat Christian tersenyum sendiri. Hal-hal kecil seperti itu mulai menjadi kebiasaan.

Christian juga mulai menceritakan harinya tanpa harus ditanya berkali-kali. Kadang ia mengirim foto langit dari jendela kelas, mengeluhkan tugas yang menumpuk, atau sekadar bercerita tentang Justin yang membuat ulah.

Bahkan, ia mulai menghubungi Kathrin ketika sedang bersama teman-temannya.

Bukan karena takut Kathrin marah jika ia tidak memberi kabar, melainkan karena ia memang ingin berbagi.

Suatu sore, Kathrin sedang duduk di rumah ketika ponselnya bergetar.
🦊Christian: *"Tadi Justin jatuh di lapangan."*
🌺Kathrina: *"HAH? KENAPA?"*
🦊Christian: *"Keseleo sendiri."*
🌺Kathrina: *"Kok bisa?"*

🦊Christian: *"Sok jago."*
🌺Kathrina: *"HAHAHAHA. Terus sekarang gimana?"*
🦊Christian: *"Masih hidup. Sayangnya."*
Kathrin tertawa sampai harus menutup mulutnya. Ia kemudian membalas dengan beberapa stiker, sementara Christian mengirim foto Justin yang sedang duduk dengan wajah kesal.

Tidak ada percakapan penting. Tidak ada pembicaraan tentang masa depan. Hanya dua orang yang mulai kembali menikmati hal-hal sederhana.

Di sekolah, perubahan itu juga mulai terlihat oleh orang-orang di sekitar mereka.

"Christian sekarang rajin banget nyariin Kathrin," komentar Daniel ketika mereka sedang duduk di kantin.

Justin mengangguk. "Dulu kalau Kathrin nggak ada, dia biasa aja. Sekarang lima menit nggak kelihatan udah nanya."

Christian yang sedang membuka botol minum hanya melirik mereka. "Ngomongin gue?"

"Nggak," jawab Justin cepat. "Ngomongin orang yang mirip lo."

Daniel tertawa. Christian menggeleng, kemudian kembali melihat ponselnya.

"Kathrin ke mana?" tanyanya.

Justin langsung menepuk meja. "Nah! Kan!"

"Apaan?"

"Belum lima menit."

"Dia tadi sama Marsha ke perpustakaan," jawab Daniel.

Christian mengangguk. "Oh."

Justin menyeringai. "Mau nyusul?"

"Nggak."

"Yakin?"

Christian memasukkan ponselnya ke saku, lalu berdiri. "Ke kelas."

Justin dan Daniel saling pandang.

"Ke perpustakaan katanya ke kelas," gumam Justin. Daniel tertawa sambil menggeleng.

/༺ ────── ❦ ────── ༻/

Sementara itu, Kathrin juga mulai belajar untuk tidak menyimpan semuanya sendiri. Jika ada sesuatu yang mengganggunya, ia mulai mencoba mengatakannya secara langsung. Tidak selalu mudah. Kadang ia masih takut dianggap terlalu sensitif, tetapi Christian perlahan membuatnya mengerti bahwa perasaannya bukan sesuatu yang harus disembunyikan.

Suatu hari, mereka sempat berbeda pendapat hanya karena hal kecil.

Christian lupa bahwa mereka sudah berjanji untuk pergi bersama setelah sekolah. Ia baru mengingatnya ketika Kathrin mengirim pesan.
🌺Kathrina: *"Hari ini jadi?"*
Christian baru membaca pesan itu ketika sedang berada di lapangan bersama Justin dan Daniel.
🦊Christian: *"Aduh, gue lupa. Maaf."*
🌺Kathrina: *"Oh. Ya udah."*
Christian langsung meneleponnya. "Kathrin?"

"Hm?"

"Lo marah?"

"Nggak."

"Jangan jawab begitu."

Kathrin terdiam sebentar, lalu tertawa kecil. "Aku sedikit kecewa."

"Maaf. Gue benar-benar lupa."

"Aku tahu. Tapi lain kali kalau memang nggak bisa, bilang dari awal, ya."

"Iya. Gue ganti hari."

"Nggak usah dipaksain."

"Gue mau."

Kathrin tersenyum. "Ya udah. Nanti kabarin."

"Jangan keburu bikin acara sama Marsha."

"Kenapa?"

"Gue mau jalan sama pacar gue."

Kathrin tertawa. "Iya, iya."

Percakapan itu berakhir tanpa pertengkaran panjang. Bukan karena mereka selalu sepakat, melainkan karena kini mereka mulai memahami bahwa tidak semua perbedaan harus berakhir dengan saling diam.

/༺ ────── ❦ ────── ༻/

Pada suatu Jumat sore, Christian datang menjemput Kathrin lebih awal dari biasanya.

Ia berhenti di depan rumah gadis itu, kemudian mengirim pesan.

🦊Christian: *"Keluar. Gue udah di depan."*
Tidak sampai lima menit, Kathrin muncul dengan tas kecil dan rambut yang dibiarkan tergerai.

Christian memperhatikannya sebentar. "Udah siap?"

"Udah."

"Mau ke mana?"

Kathrin mengerutkan dahi. "Lah, bukannya kamu yang ngajak?"

"Iya."

"Terus?"

"Rahasia."

Kathrin menyipitkan mata. "Kamu mau bawa aku ke mana?"

Christian menyerahkan helm kepadanya. "Naik dulu."

"Christian."

"Percaya sama gue."

Kathrin menerima helm itu sambil tersenyum kecil. "Baiklah."

Perjalanan berlangsung cukup lama. Mereka melewati beberapa jalan yang belum terlalu ramai, kemudian memasuki kawasan yang lebih tenang.

Kathrin beberapa kali bertanya, tetapi Christian hanya menjawab dengan senyum kecil.

Sampai akhirnya motor berhenti di depan sebuah taman. Kathrin turun dan memandang ke arah papan nama di pintu masuk.

Sebuah taman bunga yang cukup luas, dengan berbagai jenis bunga berwarna-warni tumbuh di sepanjang jalur pejalan kaki. "Ini?"

Christian mengangguk. "Iya."

"Kamu tahu tempat ini?"

"Baru tahu dari Daniel."

Kathrin menoleh. "Daniel?"

"Iya. Katanya bagus."

Kathrin tersenyum lebar. "Kenapa nggak bilang dari tadi?"

"Kalau dikasih tahu, nggak kejutan."

Christian memarkirkan motornya, kemudian berjalan menghampiri Kathrin. "Yuk."

Mereka membeli tiket masuk, lalu mulai menyusuri jalan setapak yang dikelilingi bunga.

Sore itu cuaca cukup cerah. Matahari mulai turun perlahan, menyisakan cahaya keemasan yang menyentuh kelopak-kelopak bunga.

Angin bertiup ringan, membuat beberapa bunga bergerak pelan. Kathrin terlihat begitu menikmati tempat itu.

Ia beberapa kali berhenti untuk memperhatikan bunga yang menarik perhatiannya. Sesekali ia mengambil foto, lalu menunjukkan hasilnya kepada Christian.

"Chris, lihat."

Christian mendekat. "Apa?"

"Bagus, kan?"

Christian melihat bunga yang ditunjuknya. "Iya."

Kathrin menoleh. "Kamu nggak lihat bunganya."

"Terus lihat apa?"

"Kameranya."

Christian tersenyum kecil. "Ya udah, foto lagi."

Kathrin tertawa. Ia kembali mengarahkan kamera ponselnya ke bunga-bunga di hadapan mereka. Christian berdiri di sampingnya, menunggu sampai gadis itu selesai. "Udah?"

"Sebentar."

Christian mengangguk.

Beberapa detik kemudian, Kathrin menyimpan ponselnya. "Udah."

"Bagus?"

"Bagus banget."

Christian mengulurkan tangan. "Sini."

Kathrin menatap tangannya. "Apa?"

"Tangan lo."

Kathrin tersenyum sebelum akhirnya menyambut uluran tangan itu. Jari-jari mereka saling bertaut. Christian mulai berjalan kembali, sementara Kathrin mengikuti langkahnya.

Mereka berjalan cukup lama tanpa terburu-buru. Kathrin bercerita tentang bunga-bunga yang pernah ia lihat, tentang tempat yang ingin ia kunjungi, juga tentang beberapa hal sederhana yang belakangan ini membuatnya senang.

Christian mendengarkan. Sesekali ia menanggapi, bertanya, atau justru menambahkan cerita dari dirinya sendiri.

"Eh, Chris."

"Hm?"

"Kamu tahu nggak? Aku dulu pernah pengin punya taman kecil di rumah."

"Kenapa?"

"Karena suka lihat bunga. Rasanya tenang."

Christian mengangguk. "Mau nanam apa?"

"Macam-macam. Mawar, tulip, lavender."

"Ribet."

Kathrin langsung menoleh. "Kenapa?"

"Harus dirawat."

"Ya memang."

Christian tersenyum. "Gue bantu."

Kathrin berhenti berjalan. "Serius?"

"Iya."

"Kamu bisa?"

"Belajar."

Kathrin tersenyum lebar. "Kalau tanamannya mati, kamu yang tanggung jawab."

Christian tertawa kecil. "Iya."

Mereka kembali berjalan. Beberapa langkah kemudian, Kathrin merasakan Christian menggenggam tangannya sedikit lebih erat.

Ia menoleh. "Kenapa?"

"Nggak."

"Kok digenggam erat?"

Christian menatap jalan di depan mereka. "Takut hilang."

Kathrin tertawa pelan. "Emang aku mau ke mana?"

"Nggak tahu."

"Kalau aku hilang, kamu cari?"

Christian menoleh kepadanya. "Pasti."

Kathrin tersenyum. Ia kemudian menyandarkan kepalanya sebentar pada lengan Christian ketika mereka berjalan berdampingan.

Tidak ada yang perlu diburu-buru. Tidak ada yang harus dibuktikan. Untuk pertama kalinya setelah sekian lama, mereka bisa menikmati kebersamaan tanpa terus memikirkan apakah jarak di antara mereka masih ada.

/༺ ────── ❦ ────── ༻/

Mereka akhirnya sampai di bagian tengah taman. Di sana terdapat area yang lebih luas, dikelilingi hamparan bunga dengan berbagai warna.

Beberapa pengunjung sedang mengambil foto, sementara yang lain duduk di bangku-bangku kecil di bawah pepohonan.

Christian memperlambat langkahnya. Kathrin ikut berhenti. "Kenapa?"

Christian tidak langsung menjawab. Ia justru berbalik menghadap Kathrin.

Gadis itu menatapnya dengan sedikit kebingungan. "Ada apa, Chris?"

Christian masih menggenggam tangannya.

Beberapa detik berlalu sebelum ia akhirnya berbicara.

"Gue senang."

Kathrin mengangkat alis. "Senang kenapa?"

"Karena sekarang kita bisa begini lagi."

Kathrin tersenyum kecil.

Christian melanjutkan, "Gue sempat takut kita bakal terus-terusan kayak kemarin."

Kathrin menunduk sebentar. "Aku juga."

"Dan gue nggak mau balik ke situ." Christian menarik napas pelan. "Gue tahu gue masih banyak kurangnya. Kadang masih bingung harus ngomong apa, kadang masih terlalu sibuk sama pikiran sendiri. Tapi gue mau terus belajar."

Kathrin menatapnya. "Chris..."

"Gue nggak mau lo merasa sendirian lagi." Christian menggenggam kedua tangan Kathrin sekarang. "Kalau ada yang salah, bilang. Kalau lo sedih, cerita. Kalau lo marah, juga nggak apa-apa. Gue mungkin nggak selalu punya jawaban yang tepat, tapi gue mau dengerin."

Kathrin tersenyum. Matanya mulai berkaca-kaca. "Terima kasih."

Christian menggeleng kecil. "Harusnya gue yang bilang begitu."

"Kenapa?"

"Karena lo masih mau kasih gue kesempatan."

Kathrin mengusap pelan punggung tangan Christian. "Aku juga masih belajar, Chris. Aku nggak mau terus berharap kamu ngerti semuanya tanpa aku jelasin."

Christian mengangguk.

Mereka saling menatap beberapa saat.

Di tengah hamparan bunga yang mulai diterpa cahaya sore, Christian tersenyum kecil.

Christian masih menatapnya. Tangannya perlahan naik, menyentuh sisi wajah Kathrin, kemudian merapikan beberapa helai rambut yang tertiup angin. "Kath."

"Hm?"

Christian hanya menatap Kathrin beberapa detik lebih lama. Ada sesuatu dalam tatapannya yang membuat Kathrin ikut terdiam. Bukan tatapan yang meminta jawaban, melainkan tatapan seseorang yang akhirnya tidak lagi ragu untuk menunjukkan betapa berharganya orang di hadapannya.

Kathrin tersenyum tipis. "Apa?"

Christian menggeleng. "Cantik."

Wajah Kathrin seketika berubah. "Apaan, sih?"

"Emang."

"Biasanya juga nggak ngomong begitu."

"Kan sekarang lagi pengin."

Kathrin tertawa kecil, lalu menunduk karena tidak sanggup mempertahankan tatapan Christian terlalu lama.

Namun, Christian mengangkat dagunya perlahan agar mereka kembali saling memandang. "Jangan lihat bawah."

"Kenapa?"

"Gue lagi lihat pacar gue."

Kathrin tersenyum semakin lebar. "Iya, pacar kamu."

Christian mendekat sedikit. Tatapannya sempat turun ke bibir Kathrin sebelum kembali menatap matanya. "Kalau gue cium, boleh?"

Pertanyaan itu membuat Kathrin terdiam sesaat. Kemudian, tanpa menjawab dengan kata-kata, ia mengangguk kecil.

Senyum Christian muncul. Ia mendekat, memperkecil jarak di antara mereka, lalu mengecup bibir Kathrin dengan lembut.

Awalnya hanya sebentar. Namun, ketika mereka sedikit menjauh, Kathrin masih memejamkan mata. Tangannya yang semula berada di pinggang Christian kini naik, menggenggam bagian depan jaket cowok itu.

Christian membuka mata lebih dulu. "Kenapa?" bisiknya.

Kathrin menggeleng pelan. "Belum."

Christian tersenyum. "Belum apa?"

Kathrin membuka mata, menatapnya dengan pipi yang mulai memerah. "Belum mau selesai."

Christian tertawa pelan, kemudian kembali mendekat.

Kali ini, ciuman itu berlangsung sedikit lebih lama. Christian merangkul pinggang Kathrin, sementara Kathrin melingkarkan kedua tangannya di bahunya. Mereka saling mendekat tanpa tergesa-gesa, seolah ingin menyimpan lebih lama momen yang selama ini hanya bisa mereka rindukan.

Ketika akhirnya mereka berpisah, dahi keduanya masih saling bersentuhan. Christian tersenyum kecil. "I love you."

Kathrin membalas senyumnya. "I love you more."

"Kayaknya nggak."

"Kenapa?"

"Karena gue duluan yang jatuh cinta."

Kathrin tertawa. "Sok tahu."

Christian mengecup keningnya sekali lagi sebelum menariknya ke dalam pelukan. Kathrin menyandarkan kepala di dada Christian. Ia bisa mendengar detak jantung cowok itu.

Sementara tangan Christian mengusap punggungnya perlahan. Di sekeliling mereka, bunga-bunga bergerak mengikuti angin sore. Cahaya matahari yang tersisa menyentuh wajah keduanya, menciptakan suasana hangat yang tidak ingin mereka akhiri terlalu cepat.

Beberapa waktu lalu, mereka pernah berdiri sedekat ini tanpa benar-benar merasa saling memiliki. Mereka pernah duduk bersebelahan, berjalan berdampingan, bahkan bertemu hampir setiap hari, tetapi tetap merasa jauh.

Sekarang, Christian tidak lagi hanya berdiri di samping Kathrin. Ia menggenggam tangannya, mendengarkan ceritanya, dan memastikan bahwa gadis itu tahu dirinya tidak sedang berjalan sendirian.

Kathrin mengangkat wajah sekali lagi. "Chris?"

"Hm?"

"Jangan jauh-jauh lagi, ya."

Christian menatapnya, lalu mengecup keningnya dengan lembut. "Gue di sini."

"Janji?"

Christian mengulurkan jari kelingkingnya. "Janji."

Kathrin mengaitkan jari mereka.

Setelah itu, Christian kembali mengecup bibirnya. Kali ini Kathrin menyambutnya dengan senyum yang masih tertinggal di sela ciuman mereka.

Dan di tengah taman bunga itu, mereka akhirnya menemukan kembali sesuatu yang sempat hilang.

Bukan cinta yang baru.

Melainkan cinta yang sama, yang kini mereka pelajari untuk jaga bersama.

**Sebab sejauh apa pun dua hati pernah berjalan, selama keduanya masih mau saling mendekat, selalu ada jalan untuk pulang.**

`},
    ],
    epilogue: `
/"Pada akhirnya, yang membuat seseorang terasa dekat bukanlah seberapa sering kita bertemu, melainkan seberapa jauh kita bersedia saling memahami."/
/༺ ────── ❦ ────── ༻/
Tidak semua hal berubah dalam semalam.

Bahkan setelah percakapan panjang malam itu, setelah taman bunga, setelah segala janji yang mereka ucapkan, Christian dan Kathrin tetaplah dua orang yang sedang belajar.

Ada hari ketika Christian kembali terlalu sibuk dengan pikirannya sendiri. Ada saat ketika Kathrin merasa kesal karena sesuatu yang sebenarnya sederhana.

Sesekali mereka masih berbeda pendapat, saling diam beberapa menit, atau tidak tahu bagaimana memulai percakapan.

Bedanya, sekarang mereka tidak lagi membiarkan diam menjadi tempat persembunyian.

Christian mulai belajar mengatakan ketika ada sesuatu yang mengganggu pikirannya. Kathrin juga mulai belajar bahwa tidak semua hal harus disimpan sampai akhirnya berubah menjadi kekecewaan.

Mereka tidak selalu berhasil. Namun, mereka selalu berusaha kembali. Dan mungkin, itulah yang membuat hubungan mereka terasa jauh lebih berarti daripada sebelumnya.

Sore itu, hujan turun cukup deras di luar sebuah kedai kopi.

Tempat yang sama.

Meja yang sama.

Dua kursi yang dahulu pernah mereka duduki dalam keheningan panjang.

Christian duduk menghadap jendela, dengan segelas kopi dingin tanpa gula di hadapannya. Sementara Kathrin duduk di seberangnya, sibuk mengaduk minuman cokelat yang baru saja dipesan.

Sesekali, gadis itu melihat ke luar jendela. "Chris."

"Hm?"

"Kamu ingat nggak terakhir kali kita ke sini?"

Christian mengangguk. "Ingat."

"Kapan?"

"Pas kita masih aneh."

Kathrin langsung tertawa. "Aneh gimana?"

"Ya... gitu."

"Jawaban kamu nggak jelas." Christian tersenyum kecil. Kathrin meletakkan sendoknya. "Dulu kita duduk di sini, tapi rasanya kayak nggak saling kenal."

Christian mengikuti arah pandangnya menuju meja kecil di dekat jendela. "Iya."

"Kamu ingat aku waktu itu ngomong apa?"

Christian berpikir sebentar. "Katanya mau pulang."

Kathrin menggeleng. "Bukan."

"Terus?"

"Aku bilang, kamu nggak harus selalu punya sesuatu buat diceritain. Aku cuma pengin kamu ada."

Christian terdiam sebentar, kemudian mengangguk. "Ingat."

Kathrin tersenyum tipis. "Sekarang kamu lebih banyak cerita."

"Karena pacar gue cerewet."

"Christian!"

Ia tertawa kecil, sementara Kathrin mengambil tisu dan melemparkannya ke arah cowok itu. "Jahat banget."

Christian menangkap tisu tersebut, lalu meletakkannya di meja. "Kan bercanda."

Kathrin menggeleng, tetapi senyumnya tidak hilang. Beberapa detik kemudian, Christian meraih tangan Kathrin yang berada di atas meja.

"Kath."

"Apa?"

"Makasih."

Kathrin menatapnya. "Untuk apa lagi?"

"Karena dulu lo tetap mau ngajak gue ngobrol, meskipun gue sering nggak tahu harus jawab apa."

Kathrin tersenyum lembut. "Kalau aku berhenti ngajak kamu ngobrol, mungkin kita nggak akan sampai di sini."

Christian mengangguk. "Tapi gue juga nggak mau lo terus-terusan jadi orang yang mulai duluan."

Kathrin mengusap punggung tangannya dengan ibu jari. "Sekarang kan gantian."

Christian tersenyum. "Iya."

Hujan mulai mereda ketika mereka selesai menghabiskan minuman. Christian membayar pesanan, kemudian membantu Kathrin mengenakan jaketnya. Setelah itu, mereka keluar dari kedai dan berdiri sebentar di bawah atap depan.

Jalanan masih basah. Beberapa kendaraan melintas, meninggalkan suara air yang terpecah di atas aspal.

Kathrin mengulurkan tangannya. "Payung?"

Christian membuka payung yang dibawanya dari motor. "Sini."

Kathrin mendekat dan masuk ke bawah payung yang sama.

Mereka mulai berjalan menyusuri trotoar.

Christian memegang payung dengan satu tangan, sementara tangan lainnya menggenggam tangan Kathrin.

Langkah mereka tidak terlalu cepat.

Sesekali Kathrin menunjuk sesuatu di sepanjang jalan, lalu mulai bercerita. Christian mendengarkan, sesekali menanggapi dengan candaan kecil yang membuat gadis itu tertawa.

Sampai di sebuah persimpangan, Kathrin tiba-tiba berhenti.

Christian ikut berhenti dan menoleh.

"Kenapa?"

Kathrin menatapnya sambil tersenyum.

"Nggak."

"Terus?"

"Aku cuma mau lihat kamu."

Christian mengangkat sebelah alis.

"Kenapa?"

"Emang nggak boleh?"

Christian tertawa kecil.

"Boleh."

Kathrin tersenyum semakin lebar, kemudian kembali berjalan.

Christian menyesuaikan langkahnya agar tetap sejajar dengannya.

Tidak ada yang istimewa dari sore itu.

Tidak ada taman bunga, kejutan, ataupun kalimat romantis yang disiapkan sebelumnya.

Hanya dua orang yang berjalan di bawah satu payung, dengan tangan yang saling menggenggam.

Namun, bagi mereka, hal sederhana seperti itu kini terasa cukup.

Beberapa langkah kemudian, Kathrin menyandarkan kepalanya sebentar pada lengan Christian. "Chris?"

"Hm?"

"Kita masih akan kayak gini, kan?"

Christian menoleh. "Kayak gimana?"

"Ya... tetap bareng."

Christian memperlambat langkahnya. Ia memandang Kathrin beberapa saat sebelum menjawab. "Gue nggak bisa janji kalau semuanya bakal selalu mudah."

Kathrin mengangkat wajah.

"Tapi gue bisa janji buat nggak membiarkan lo menghadapi semuanya sendirian."

Christian menggenggam tangannya sedikit lebih erat. "Kalau suatu hari gue mulai menjauh lagi, ingetin gue. Tapi gue juga bakal berusaha supaya lo nggak perlu terus-terusan ngingetin."

Kathrin tersenyum. "Deal."

Christian mengangkat jari kelingkingnya. "Janji?"

Kathrin mengaitkan jari mereka. "Janji."

Mereka kembali berjalan.

Kali ini, Kathrin tidak lagi merasa harus menebak ke mana arah hubungan mereka akan pergi. Ia tahu perjalanan itu masih panjang, dan mungkin akan ada banyak hal yang harus mereka pelajari.

Namun, ia tidak lagi takut menghadapi semuanya bersama Christian. Sebab sekarang, ketika salah satu dari mereka mulai merasa jauh, mereka tahu harus melakukan apa. Mendekat.

Bukan menunggu, bukan menebak dan bukan membiarkan waktu menyelesaikan sesuatu yang seharusnya mereka bicarakan.

Di ujung jalan, Christian tiba-tiba berhenti. Kathrin menoleh. "Ada apa?"

Christian menatapnya dengan senyum tipis. "Love you."

Kathrin tertawa kecil. "Kenapa tiba-tiba?"

"Pengin aja."

Kathrin menggeleng, lalu berdiri sedikit berjinjit untuk mengecup pipinya. "Love you too."

Christian tersenyum lebih lebar. Ia kembali berjalan, kali ini dengan Kathrin yang merangkul lengannya.

Hujan perlahan berhenti. Awan mulai terbuka, menyisakan langit sore yang berwarna keemasan. Mereka terus melangkah berdampingan, melewati jalan yang sama, di bawah langit yang sama.

Dulu, mereka pernah berada begitu dekat hingga hanya berjarak beberapa sentimeter, tetapi tetap merasa jauh. Sekarang, mereka tahu bahwa jarak tidak selalu diukur dari seberapa dekat dua orang berdiri.

Sebab seseorang bisa berada tepat di sampingmu, tetapi hatinya terasa begitu jauh.

Dan seseorang juga bisa berjalan di sebelahmu tanpa harus mengucapkan banyak hal, tetapi kehadirannya terasa seperti rumah. Christian menoleh kepada Kathrin. "Kath, jangan lepas."

Kathrin menatap tangan mereka yang saling menggenggam, lalu tersenyum. "Nggak akan."

Mereka kembali berjalan, membiarkan sore membawa langkah keduanya pulang.

**Karena pada akhirnya, mereka tidak perlu menjadi dua orang yang tidak pernah menjauh. Mereka hanya perlu menjadi dua orang yang selalu bersedia menemukan jalan untuk kembali.**

/**DEKAT NAMUN JAUH**/

/**— SELESAI —**/
`,
    synopsis: `
Christian dan Kathrin pernah menjadi dua orang yang tidak pernah kehabisan alasan untuk berbicara. Hal-hal sederhana selalu terasa menarik ketika diceritakan kepada satu sama lain.

Namun, seiring berjalannya waktu, hubungan mereka mulai dipenuhi percakapan singkat, pesan yang terlambat dibalas, dan keheningan yang semakin sulit dijelaskan.

Kathrin mulai merasa kehilangan seseorang yang sebenarnya masih berada di sisinya. Sementara Christian tidak memahami bagaimana caranya menjelaskan bahwa ia masih menyayangi perempuan itu.

Di antara nasihat sahabat, kesalahpahaman kecil, dan perasaan yang terlalu lama disimpan, keduanya dihadapkan pada satu pertanyaan:

Apakah cinta masih cukup untuk mempertahankan dua orang yang perlahan kehilangan kedekatan?

Atau justru mereka harus belajar mengenal satu sama lain sekali lagi?
`
  },

  // =====================================
  // CERITA 5 — TOKOH UTAMA
  // =====================================
  {
    id: "tokohutama",
    title: "Aku adalah Tokoh Utama tapi Bukan Satu-satunya Cerita",
    subtitle: `
    Tentang luka yang tak terucap, warna yang kehilangan makna, dan seseorang yang belajar menulis kembali kehidupannya.
    `,
    type: "Short Story",
    genre: "PSYCHOLOGICAL DRAMA . SLICE OF LIFE . HEALING",
    status: "END",
    cover: "assets/cover/tokohutama.jpg",
    description: `
Tidak semua luka mampu dijelaskan melalui kata-kata. Sebagian tersembunyi di balik diam, sementara sebagian lainnya hidup dalam goresan warna.

Christian Aditama pandai melukis, tetapi tidak pernah pandai memahami dirinya sendiri. Hingga seseorang hadir dan membuatnya menyadari bahwa masa lalu bukanlah satu-satunya cerita yang pantas ia miliki.

Sebab, setiap manusia berhak menulis kisahnya sendiri.
    `,
    disclaimer: `
Cerita ini merupakan karya fiksi. Seluruh tokoh, peristiwa, dan latar di dalamnya dibuat untuk kepentingan cerita. Jika terdapat kesamaan nama, tempat, maupun kejadian dengan kehidupan nyata, hal tersebut tidak disengaja.

Cerita ini mengangkat tema keluarga, luka emosional, dan proses penerimaan diri. Beberapa bagian mungkin mengandung gambaran konflik keluarga dan tekanan psikologis.

Selamat membaca. Semoga ada bagian kecil dari cerita ini yang dapat kalian maknai.
    `,
    prologue: `
/"Barangkali, hal paling menyedihkan dari sebuah lukisan bukanlah ketika warnanya memudar, melainkan ketika pelukisnya tidak lagi tahu apa yang ingin ia ceritakan."/
/༺ ────── ❦ ────── ༻/
Ada sebuah lukisan yang tidak pernah Christian selesaikan. Lukisan itu telah berada di sudut kamarnya selama bertahun-tahun. Sebuah ruangan sempit dengan pintu setengah terbuka, seorang anak kecil yang duduk memeluk lutut, serta bayangan seseorang yang berdiri jauh di balik pintu.

Tidak ada wajah. Tidak ada nama. Hanya suasana yang terasa begitu akrab.

Christian pernah mencoba menyelesaikan lukisan itu berkali-kali. Menambahkan warna, mempertegas garis, bahkan mengganti sebagian latarnya. Namun, setiap kali kuas menyentuh kanvas, tangannya selalu berhenti pada bagian yang sama.

Wajah anak kecil itu.

Ia tidak pernah sanggup menggambarnya.

Mungkin karena ia tahu siapa anak itu.

Atau mungkin karena selama ini, tanpa disadarinya, ia masih menjadi anak kecil yang sama.

/༺ ────── ❦ ────── ༻/

Pagi itu, Christian duduk di depan meja kerjanya. Beberapa buku sketsa berserakan, ditemani pensil, kuas, dan cat air yang sudah mengering di palet.

Cahaya matahari masuk melalui celah tirai. Menyentuh sebagian kanvas yang sejak semalam belum juga selesai.

Christian mengamati lukisannya cukup lama.

Ada sesuatu yang ingin ia tambahkan, tetapi ia sendiri tidak tahu apa.

Tangannya mengambil pensil, membuat beberapa garis tipis, lalu menghapusnya kembali.

*"Kenapa selalu begini?"*

Ia menghela napas.

Orang-orang sering mengatakan bahwa menggambar adalah tentang imajinasi. Tentang kebebasan menciptakan sesuatu yang tidak bisa ditemukan dalam kehidupan nyata.

Namun, bagi Christian, menggambar justru menjadi cara untuk menyimpan sesuatu yang tidak sanggup ia hadapi dalam kehidupan nyata.

Ia bisa menggambarkan kesedihan seseorang tanpa harus menjelaskan mengapa dirinya sendiri bersedih.

Bisa melukiskan kesepian tanpa perlu mengakui bahwa ia sedang merasa sendirian.

Dan bisa menciptakan dunia yang begitu indah, meskipun terkadang ia sendiri tidak merasa memilikinya.

/༺ ────── ❦ ────── ༻/

Christian selalu percaya bahwa rumah seharusnya menjadi tempat paling aman.

Setidaknya, begitu yang pernah ia pahami ketika masih kecil.

Dahulu, ia mengira semua anak memiliki tempat untuk pulang tanpa perlu memikirkan bagaimana suasana di dalamnya. Ia mengira suara pintu yang terbuka akan selalu disambut dengan kehangatan, dan percakapan di meja makan seharusnya menjadi sesuatu yang menyenangkan.

Namun, semakin bertambah usianya, semakin ia memahami bahwa tidak semua rumah memiliki arti yang sama.

Ada rumah yang dipenuhi tawa.

Ada rumah yang menjadi tempat seseorang membagikan cerita.

Dan ada rumah yang mengajarkan penghuninya untuk berjalan tanpa suara.

Christian tumbuh dengan banyak pertanyaan yang tidak pernah benar-benar mendapatkan jawaban.

Ia belajar untuk tidak membantah, tidak bertanya terlalu banyak, dan tidak memperlihatkan ketakutannya.

Sebab, terkadang menjadi anak yang tidak merepotkan terasa lebih mudah daripada mencoba menjelaskan sesuatu yang bahkan orang dewasa tidak ingin dengarkan.

Sejak saat itu, ia mulai terbiasa menyimpan semuanya sendiri.

Bahkan ketika ia tidak baik-baik saja, Christian tetap menemukan cara untuk terlihat biasa.

/༺ ────── ❦ ────── ༻/

Di sekolah, Christian dikenal sebagai seseorang yang tenang. Tidak banyak bicara, tidak suka menjadi pusat perhatian, dan lebih sering menghabiskan waktu dengan buku sketsanya.

Ia bukan murid yang selalu mendapatkan nilai terbaik. Berbeda dengan Kenzie, kakaknya, yang memiliki sederet pencapaian dalam bidang akademik.

Perbandingan itu bukan sesuatu yang asing baginya.

Namun, Christian tidak pernah benar-benar membenci Kenzie karena hal tersebut. Ia hanya terkadang merasa bahwa apa pun yang dilakukannya akan selalu terlihat kurang ketika diletakkan di samping pencapaian orang lain.

Padahal, ada banyak hal yang bisa ia lakukan.

Hanya saja, tidak semuanya bisa diukur melalui angka. Dan mungkin, salah satu hal yang paling ia kuasai adalah memahami warna.

Hari itu, seperti biasanya, Christian memilih perpustakaan sebagai tempat menghabiskan waktu istirahat.

Ia duduk di dekat jendela dengan buku sketsa terbuka di hadapannya. Pensil bergerak perlahan, membentuk sosok seorang anak kecil yang sedang duduk sendirian.

Beberapa menit berlalu.

Sampai sebuah suara terdengar dari hadapannya. "Kamu suka menggambar?"

Christian mengangkat kepala.

Seorang perempuan berdiri sambil membawa beberapa buku. Rambutnya tergerai sederhana, dengan senyum kecil yang terlihat begitu alami.

"Iya."

"Sering?"

Christian mengangguk. Perempuan itu memperhatikan sketsa di atas meja. "Kenapa selalu menggambar anak kecil?"

Christian menutup bukunya sedikit. "Hanya gambar biasa."

Perempuan itu tersenyum. "Menurutku bukan."

Christian mengerutkan dahi. "Kenapa?"

"Karena gambar biasa nggak selalu membuat orang ingin tahu cerita di baliknya."

Christian terdiam. Perempuan itu kemudian menarik kursi di hadapannya. "Namaku Kathrina Irene."

Christian menatapnya sebentar sebelum kembali menjawab. "Christian Aditama."

"Aku tahu."

"Kenapa?"

"Namamu ada di beberapa lukisan yang dipajang di sekolah."

"Oh."

Jawaban itu membuat Irene terkekeh kecil.

Percakapan mereka tidak berlangsung lama. Tidak ada pertanyaan yang terlalu pribadi, tidak pula cerita yang harus dipaksakan keluar.

Hanya dua orang yang kebetulan duduk di meja yang sama.

Namun, sebelum kembali membaca bukunya, Irene sempat memperhatikan sketsa Christian sekali lagi.

"Ngomong-ngomong, menurutku kamu punya cara yang menarik untuk bercerita."

Christian mengangkat pandangan. "Aku nggak sedang bercerita."

Irene tersenyum. "Mungkin kamu sendiri belum menyadarinya."

Setelah mengatakan itu, ia kembali membuka bukunya.

Sementara Christian hanya diam, memandangi halaman sketsa yang sejak tadi terbuka.

Untuk pertama kalinya, ada seseorang yang melihat lukisannya bukan sekadar sebagai kumpulan garis dan warna.

Dan entah mengapa, hal itu membuatnya sedikit penasaran.

/༺ ────── ❦ ────── ༻/

Christian belum tahu siapa sebenarnya Kathrina Irene. Ia juga belum tahu bahwa pertemuan sederhana di perpustakaan itu perlahan akan membawanya pada banyak hal yang selama ini berusaha ia hindari.

Tentang keluarga.

Tentang kenangan.

Tentang dirinya sendiri.

Namun, ada satu hal yang belum ia pahami.

Bahwa tidak semua orang yang datang ke dalam kehidupan seseorang ditakdirkan untuk memberikan jawaban.

Sebagian hanya hadir untuk mengajarkan bahwa pertanyaan-pertanyaan tertentu tidak harus terus disimpan sendirian.

Sebab, ada cerita yang tidak pernah ditulis.

Bukan karena tidak ada yang ingin diceritakan.

Melainkan karena pemiliknya belum pernah merasa cukup aman untuk memulainya.

/༺ ────── ❦ ────── ༻/
`,
    introVideo: "",
    introVideoCaption: ``,
    characters: [
         {name:"Christian Aditama", nickname:"Christian", photo:"assets/tokoh/tokohutama/christian.jpg", description:"Seorang pemuda yang pendiam, cenderung tertutup, dan lebih suka menghabiskan waktu dengan buku sketsa. Ia memiliki bakat dalam seni, tetapi kesulitan mengungkapkan perasaan melalui kata-kata. Di balik sikap tenangnya, tersimpan banyak hal yang tidak pernah ia ceritakan."},
         {name:"Kathrina Irene", nickname:"Irene", photo:"assets/tokoh/tokohutama/irene.jpg", description:"Perempuan yang hangat, peka, dan menyukai buku serta rangkaian kalimat sederhana. Tidak suka memaksakan kehendak, tetapi memiliki rasa ingin tahu yang besar. Ia tahu bahwa tidak semua kesedihan membutuhkan nasihat."},
         {name:"Kenzie Aditama", nickname:"Zee", photo:"assets/tokoh/tokohutama/kenzie.jpg", description:"Kakak Christian yang cerdas, berprestasi, dan unggul dalam bidang akademik. Memiliki kepribadian yang cukup percaya diri dan terkadang usil. Meski sering menjadi pembanding bagi Christian, Kenzie tidak pernah menganggap adiknya harus menjadi seperti dirinya."},
         {name:"Seanaditama", nickname:"Sean", photo:"assets/tokoh/tokohutama/sean.jpg", description:"Ayah Christian dan Kenzie. Sosok yang cenderung keras dan memiliki ekspektasi tertentu terhadap keluarganya. Kehadirannya menyimpan bagian dari masa lalu yang membentuk kehidupan Christian."},
         {name:"Anindita Aditama", nickname:"Anin", photo:"assets/tokoh/tokohutama/anin.jpg", description:"Ibu Christian dan Kenzie. Seorang perempuan yang tenang dan penyayang, tetapi tidak selalu mampu mengungkapkan apa yang sebenarnya ia rasakan. Memiliki tempat tersendiri dalam dinamika keluarga Aditama."},
         {name:"Shane Grace", nickname:"Grace", photo:"assets/tokoh/tokohutama/grace.jpg", description:"Guru seni yang tegas, observatif, dan menghargai proses kreatif. Ia memiliki kepekaan terhadap karya-karya muridnya dan mampu melihat sesuatu yang terkadang tidak disadari oleh pembuatnya sendiri."},
    ],
    chapters: [
{title: "BAHASA YANG TIDAK TERUCAPKAN",
    text: `
/"Ada orang-orang yang pandai menyusun kalimat, tetapi tidak pernah menemukan satu pun kata yang tepat untuk menjelaskan dirinya sendiri."/
/༺ ────── ❦ ────── ༻/
Pagi memiliki cara tersendiri untuk membangunkan setiap orang.

Bagi sebagian orang, pagi adalah awal dari kesibukan. Bagi yang lain, pagi merupakan kesempatan untuk memulai sesuatu yang baru. Namun, bagi Christian Aditama, pagi hanyalah pergantian waktu yang tidak pernah benar-benar ia nantikan.

Cahaya matahari masuk melalui celah tirai kamarnya. Menyentuh meja kerja yang dipenuhi buku sketsa, beberapa pensil, dan kuas yang belum sempat ia bersihkan sejak malam sebelumnya.

Christian duduk di hadapan sebuah kanvas. Rambutnya masih sedikit berantakan, sementara kaus putih yang dikenakannya tampak sederhana. Tangannya menggenggam pensil, berusaha menyelesaikan gambar seorang anak kecil yang sudah beberapa kali ia buat.

Ia memperhatikan garis-garis pada kertas itu.

Kemudian menghapus salah satunya.

Mencoba lagi.

Lalu berhenti.

*"Kenapa selalu berhenti di bagian yang sama?"*

Christian menghela napas, meletakkan pensilnya, kemudian menyandarkan punggung ke kursi. Ia menatap langit-langit kamar sejenak sebelum akhirnya mengambil ponsel yang tergeletak di samping buku sketsa.

Beberapa notifikasi muncul di layar. Salah satunya berasal dari grup keluarga.
Anindita: *"Jangan lupa sarapan. Mama sudah siapkan di meja."*
Christian membaca pesan itu tanpa langsung membalas. Ia kemudian meletakkan ponselnya kembali dan bangkit dari kursi.

Sebelum keluar kamar, pandangannya sempat tertuju pada sebuah lukisan besar yang bersandar di sudut ruangan.

Lukisan yang sama.

Lukisan yang belum pernah berhasil ia selesaikan.

/༺ ────── ❦ ────── ༻/

Ruang makan keluarga Aditama sudah cukup ramai ketika Christian tiba. Kenzie duduk di salah satu kursi sambil membaca sesuatu pada tablet miliknya, sementara Anindita sedang menyiapkan beberapa hidangan.

"Baru bangun?" tanya Anindita ketika melihat putra bungsunya.

Christian menarik kursi. "Dari tadi."

Kenzie menurunkan tabletnya sebentar. "Dari tadi apaan? Gue aja udah selesai baca dua bab."

Christian mengambil sepotong roti. "Terus?"

"Ya nggak apa-apa. Informasi aja."

Anindita tersenyum kecil melihat kedua putranya. "Sudah, jangan mulai pagi-pagi. Christian, makan yang benar. Kenzie juga jangan terlalu sibuk dengan tabletnya."

Kenzie meletakkan perangkatnya.

"Siap, Ma."

Christian hanya mengangguk sambil mengoleskan selai pada rotinya.

Tidak lama kemudian, Sean memasuki ruang makan. Penampilannya rapi dengan kemeja yang sudah dikenakan sejak pagi. Ia menarik kursi, kemudian melihat kedua putranya secara bergantian. "Kenzie, bagaimana hasil ujian kemarin?"

"Bagus, Pa. Nilainya sudah keluar sebagian."

Sean mengangguk puas. "Bagus. Pertahankan."

Kemudian pandangannya beralih kepada Christian. "Kamu sendiri?"

Christian berhenti mengunyah sebentar. "Belum keluar semuanya."

"Jangan sampai nilaimu tertinggal terlalu jauh dari kakakmu. Kamu seharusnya bisa lebih serius."

Christian mengangguk pelan. "Iya, Pa."

Kenzie melirik adiknya, tetapi memilih tidak ikut berkomentar.

Anindita kemudian mencoba mengalihkan pembicaraan. "Christian sedang ada tugas seni, kan? Katanya harus membuat lukisan untuk penilaian akhir."

"Iya, Ma."

"Sudah selesai?"

"Belum."

Sean meletakkan sendoknya. "Jangan terlalu banyak menghabiskan waktu untuk hal yang tidak terlalu penting. Sekolah tetap yang utama."

Christian tidak menjawab. Ia hanya kembali menunduk, menyelesaikan sarapannya.

Bukan kali pertama ia mendengar kalimat semacam itu. Bahkan, mungkin sudah terlalu sering sampai dirinya tidak lagi merasa perlu memberikan tanggapan.

Di meja makan itu, tidak ada pertengkaran besar. Tidak ada suara keras atau benda yang dibanting. Hanya beberapa kalimat sederhana yang terkadang mampu tinggal lebih lama daripada yang seharusnya.

/༺ ────── ❦ ────── ༻/

Perjalanan menuju sekolah berlangsung seperti biasanya. Christian duduk di kursi penumpang sambil memperhatikan jalanan dari balik jendela. Kenzie berada di kursi kemudi, sesekali melirik adiknya yang sejak tadi tidak banyak bicara.

"Lo kenapa?"

Christian menoleh. "Kenapa apanya?"

"Diam banget."

"Emang biasanya gue berisik?"

Kenzie tertawa kecil. "Nggak juga."

Mobil berhenti di lampu merah. Kenzie kemudian melirik buku sketsa yang diletakkan di atas paha Christian.

"Masih gambar?"

"Iya."

"Gambar apa sekarang?"

"Belum tahu."

Kenzie mengangkat alis. "Lah, terus kenapa digambar?"

Christian menatap kakaknya datar. "Biar ada kegiatan."

Kenzie tertawa.

Lampu berubah hijau. Mobil kembali bergerak melewati jalanan yang mulai dipenuhi kendaraan.

"Eh, Chris."

"Hm?"

"Kalau nanti ada pameran seni di sekolah, kasih tahu gue."

Christian menoleh sedikit. "Buat apa?"

"Mau lihat."

"Lo ngerti seni?"

"Nggak harus ngerti buat lihat, kan?"

Christian tidak menjawab, tetapi sudut bibirnya sedikit terangkat.

Mungkin, di antara semua orang yang mengenalnya, Kenzie adalah salah satu dari sedikit orang yang terkadang mampu membuatnya tertawa tanpa harus berusaha terlalu keras.

Hanya saja, hubungan mereka tidak selalu sesederhana itu.

/༺ ────── ❦ ────── ༻/

Sekolah selalu memiliki suara yang tidak pernah benar-benar berhenti.

Langkah kaki di koridor, kursi yang bergeser, percakapan antarteman, hingga suara bel yang terkadang terdengar terlalu nyaring.

Christian berjalan melewati semuanya dengan kedua tangan di saku celana. Sesekali ia menyapa seseorang yang dikenalnya, meskipun tidak pernah benar-benar berhenti untuk berbincang.

"Christian!"

Ia menoleh ketika mendengar seseorang memanggil namanya. Seorang teman sekelas menghampiri sambil membawa beberapa lembar kertas.

"Lo udah ngerjain tugas Bu Grace?"

Christian menggeleng.

"Belum selesai."

"Serius? Dikumpulin hari ini, tahu."

"Masih ada waktu."

Temannya menghela napas. "Gue heran sama lo. Kalau urusan gambar bisa berjam-jam, tapi kalau tugas lain selalu mepet."

Christian hanya tersenyum tipis.

Ia tidak merasa perlu menjelaskan bahwa terkadang menggambar justru menjadi satu-satunya hal yang membuatnya mampu bertahan menghadapi hari yang terasa panjang.

/༺ ────── ❦ ────── ༻/

Pelajaran seni berlangsung menjelang siang.

Ruangan tersebut memiliki beberapa jendela besar yang memungkinkan cahaya masuk dengan leluasa. Di sepanjang dinding terdapat lukisan hasil karya siswa dari berbagai angkatan. Sebagian terlihat sederhana, sementara yang lain memiliki detail yang cukup mengesankan.

Shane Grace berdiri di depan kelas sambil membawa beberapa lembar kertas penilaian.

"Baik, sebelum kalian mulai, saya ingin mengingatkan sesuatu. Tugas kali ini bukan tentang siapa yang paling bagus menggambar atau siapa yang paling cepat menyelesaikan lukisannya."

Beberapa siswa mulai memperhatikan.

"Saya ingin kalian membuat sesuatu yang benar-benar memiliki makna bagi diri kalian sendiri. Tidak perlu mengikuti karya orang lain. Tidak perlu memikirkan apakah hasilnya akan disukai semua orang."

Grace berjalan menyusuri beberapa meja.

"Karena seni bukan hanya tentang apa yang dilihat orang lain, tetapi juga tentang apa yang ingin disampaikan oleh pembuatnya."

Christian membuka buku sketsanya. Ia sudah memiliki gambaran tentang apa yang ingin dibuat. Namun, seperti biasanya, ada sesuatu yang membuatnya ragu untuk memulai.

Grace berhenti di samping mejanya. "Christian, kamu sudah punya ide?"

Christian mengangguk kecil. "Sedikit, Bu."

"Sedikit itu berarti sudah ada sesuatu yang bisa dikembangkan."

Christian tersenyum tipis.

Grace memperhatikan halaman buku sketsanya. Ada beberapa gambar yang dibuat dengan detail cukup baik. Sebuah ruangan, jendela, dan seorang anak kecil yang duduk sendirian. Guru itu tidak langsung berkomentar.

Ia hanya memperhatikan beberapa saat sebelum akhirnya berkata, "Kamu punya kemampuan yang bagus. Tapi jangan terlalu sibuk membuat semuanya terlihat sempurna sampai lupa menikmati prosesnya."

Christian mengangkat pandangan. "Baik, Bu."

Grace mengangguk lalu melanjutkan berkeliling. Sementara Christian kembali menatap kertasnya. *"Mungkin memang belum ada yang benar-benar selesai."*

Jam istirahat tiba. Seperti kebiasaannya, Christian memilih menghabiskan waktu di perpustakaan. Ia mengambil tempat di dekat jendela, membuka buku sketsa, lalu mulai menggambar.

Suasana di sana cukup tenang. Hanya terdengar suara halaman buku yang dibalik dan beberapa langkah kaki dari pengunjung yang datang maupun pergi.

Christian sedang mempertegas garis pada sebuah gambar ketika seseorang meletakkan buku di meja hadapannya.

Ia mengangkat kepala.

Seorang perempuan berdiri sambil membawa dua buku tebal. Rambutnya tergerai sederhana, sementara ekspresinya terlihat cukup santai.

"Tempatnya kosong?"

Christian mengangguk. Perempuan itu menarik kursi, lalu duduk di hadapannya.

Beberapa saat berlalu sebelum ia kembali berbicara. "Kamu Christian, kan?"

Christian mengangkat pandangan. "Iya."

"Aku pernah lihat kamu di kelas seni."

Christian mengangguk singkat.

Perempuan itu tersenyum. "Kathrina Irene."

"Christian Aditama."

"Aku tahu."

Christian sedikit mengernyit. "Kenapa?"

"Karena Bu Grace pernah beberapa kali membicarakan hasil lukisan kamu."

"Oh."

Irene tertawa kecil melihat jawaban singkat itu. Ia kemudian memperhatikan buku sketsa yang terbuka di hadapan Christian. "Kamu suka gambar?"

Christian melihat bukunya. "Kelihatannya begitu."

"Jawaban kamu selalu sesingkat itu?"

"Memangnya harus panjang?"

"Nggak juga."

Irene tersenyum sambil membuka bukunya.

Christian kembali menggambar. Namun, beberapa menit kemudian, ia menyadari bahwa perempuan di hadapannya beberapa kali melirik ke arah buku sketsanya. "Ada apa?"

Irene mengangkat kepala. "Nggak ada."

"Dari tadi lihat ke sini."

"Karena gambarnya menarik."

Christian menutup sedikit bukunya. "Hanya gambar biasa."

Irene memperhatikan ekspresinya, kemudian tersenyum tipis. "Menurutku bukan."

Christian mengerutkan dahi. "Kenapa?"

"Karena gambar biasa nggak selalu membuat orang penasaran sama cerita di baliknya."

Christian terdiam. Irene menunjuk salah satu sketsa di halaman tersebut. "Kenapa selalu menggambar anak kecil?"

Tangan Christian yang memegang pensil perlahan berhenti.

Ia memperhatikan gambar itu sebentar sebelum akhirnya menjawab, "Nggak tahu. Kebiasaan."

Irene tidak langsung menanggapi.

Ia hanya mengangguk, seolah memahami bahwa tidak semua pertanyaan harus mendapatkan jawaban saat itu juga.

"Kalau begitu, semoga suatu hari kamu bisa menyelesaikan gambarnya."

Christian menatapnya. "Maksudnya?"

Irene tersenyum kecil. "Soalnya sayang kalau terus-terusan dibiarkan setengah jadi."

Setelah mengatakan itu, ia kembali membaca bukunya. Christian tidak membalas.

Namun, untuk beberapa saat, perhatiannya tidak lagi tertuju pada sketsa yang sedang dibuat.

Ada sesuatu dalam ucapan Kathrina yang terasa sederhana, tetapi entah mengapa menetap di pikirannya.

/༺ ────── ❦ ────── ༻/

Bel pulang berbunyi beberapa jam kemudian.

Christian memasukkan buku sketsanya ke dalam tas. Ia berjalan keluar kelas sambil memeriksa ponselnya.

Sebuah pesan dari Kenzie muncul.

Kenzie: *"Gue ada urusan. Pulang sendiri dulu, ya."*
Christian membalas singkat.
Christian: *"Oke."*
Ia memasukkan kembali ponselnya, kemudian berjalan menuju gerbang sekolah.

Hari itu tidak ada sesuatu yang istimewa. Tidak ada kejadian besar, tidak pula percakapan yang benar-benar mengubah hidupnya.

Setidaknya, begitulah yang ia pikirkan.

Namun, sebelum meninggalkan halaman sekolah, ia sempat melihat seseorang yang dikenalnya sedang berdiri di dekat taman.

Irene.

Perempuan itu sedang berbicara dengan salah satu temannya sambil memegang buku yang tadi dibawanya ke perpustakaan.

Christian tidak berniat menghampiri. Ia hanya melewati tempat tersebut tanpa banyak memperhatikan.

Tetapi Irene masih sempat melihatnya. "Christian!"

Langkah Christian terhenti.

Ia menoleh.

Irene melambaikan tangan kecil. "Hati-hati di jalan!"

Christian mengangguk. "Iya."

Sederhana.

Hanya sebuah sapaan singkat yang mungkin akan segera dilupakan oleh orang lain.

Namun, ketika kembali melangkah, Christian mendapati dirinya tersenyum tipis tanpa alasan yang jelas.

/༺ ────── ❦ ────── ༻/

Malam datang dengan suasana yang lebih tenang.

Christian sudah berada di kamarnya. Buku sketsa kembali terbuka di atas meja, sementara sebuah lagu mengalun pelan dari pengeras suara kecil di sudut ruangan.

Ia mengambil pensil dan membuka halaman kosong. Beberapa saat ia hanya memandangi kertas tersebut.

Kemudian, perlahan, tangannya mulai bergerak.

Ia menggambar sebuah meja perpustakaan, dua buah buku, dan seseorang yang duduk di seberangnya.

Christian berhenti sejenak. Ia memperhatikan gambar itu, lalu menyandarkan pensil di antara jari-jarinya.

*"Kathrina Irene."*

Nama itu terlintas begitu saja. Christian menggeleng kecil, seolah menertawakan pikirannya sendiri. Ia kembali melanjutkan gambar.

Di luar jendela, malam semakin larut. Sementara di dalam kamar, sebuah halaman baru mulai terisi oleh goresan-goresan sederhana.

Christian belum menyadari bahwa terkadang perubahan besar tidak dimulai dari sesuatu yang luar biasa.

Ada kalanya, semuanya bermula dari percakapan singkat di sebuah perpustakaan.

Dari seseorang yang bertanya tentang sebuah gambar.

Dan dari sebuah pertanyaan sederhana yang membuat seseorang mulai memikirkan kembali hal-hal yang selama ini ia abaikan.

Barangkali, begitulah sebuah cerita dimulai.

Bukan dengan sesuatu yang istimewa.

Melainkan dengan sesuatu yang perlahan menjadi berarti.

 /༺ ────── ❦ ────── ༻/
`},
{title: "SESUATU YANG TIDAK TERLIHAT",
    text: `
/"Terkadang, seseorang tidak benar-benar ingin dimengerti. Ia hanya berharap ada yang menyadari bahwa dirinya sedang tidak baik-baik saja."/
/༺ ────── ❦ ────── ༻/
Pagi berikutnya berjalan seperti biasa.

Christian duduk di tepi tempat tidurnya sambil memperhatikan buku sketsa yang terbuka di atas meja. Gambar perpustakaan yang ia buat semalam masih terlihat jelas. Dua buah buku, sebuah meja dekat jendela, dan sosok perempuan yang duduk di seberangnya.

Ia memperhatikan gambar itu beberapa saat sebelum akhirnya menutup buku.

*"Kenapa malah digambar lagi?"*

Christian menggeleng kecil, kemudian bangkit untuk bersiap ke sekolah.

/༺ ────── ❦ ────── ༻/

Ruang makan keluarga Aditama sudah dipenuhi aroma sarapan ketika Christian turun. Kenzie sedang duduk sambil memainkan ponselnya, sementara Anindita menuangkan teh ke dalam cangkir.

"Morning, anak-anak Mama," sapa Anindita.

Kenzie mengangkat tangan. "Morning, Ma."

Christian menarik kursi. "Pagi."

Anindita meletakkan sepiring makanan di hadapan Christian. "Tidurnya cukup?"

"Cukup."

"Semalam masih menggambar?"

Christian mengangguk sambil mengambil sendok.

Kenzie langsung menyahut, "Palingan gambar yang itu lagi."

Christian melirik kakaknya. "Lo tahu dari mana?"

"Feeling."

"Feeling lo nggak pernah benar."

Kenzie terkekeh. "Tapi kalau soal kebiasaan lo, gue cukup hafal."

Anindita tersenyum melihat keduanya. Ada sesuatu yang menyenangkan ketika melihat kedua putranya berbincang tanpa perdebatan.

Tidak lama kemudian, Sean memasuki ruang makan. Ia mengambil tempat duduk, lalu memperhatikan Kenzie yang sedang membuka sesuatu di ponselnya.

"Kenzie, hasil seleksi olimpiade yang kemarin bagaimana?"

"Sudah diumumkan, Pa. Saya lolos."

Sean mengangguk puas. "Bagus. Pertahankan."

"Terima kasih, Pa."

Christian tetap melanjutkan sarapannya.

"Christian, tugas sekolahmu bagaimana?" tanya Sean kemudian.

"Sudah dikerjakan sebagian."

"Jangan hanya sebagian. Kamu harus lebih memperhatikan pendidikanmu."

"Iya, Pa."

"Kenzie saja bisa membagi waktu antara kegiatan dan pelajaran. Kamu juga seharusnya bisa."

Christian meletakkan sendoknya sebentar.

Anindita melirik suaminya, kemudian mencoba menengahi. "Christian juga sedang mengerjakan tugas seninya, Pa. Kemarin Mama lihat dia membawa beberapa lukisan."

Sean tidak memberikan tanggapan panjang. Ia hanya kembali meminum tehnya.

Kenzie memperhatikan adiknya sekilas. Ia sebenarnya ingin mengatakan sesuatu, tetapi urung melakukannya.

Pagi itu kembali berjalan seperti biasanya.

Dan Christian kembali memilih diam.

/༺ ────── ❦ ────── ༻/

Sesampainya di sekolah, Christian langsung menuju kelas. Ia meletakkan tas di kursinya, kemudian mengeluarkan buku sketsa.

Belum sempat membuka halaman, seseorang sudah berdiri di samping mejanya.

"Christian."

Ia mendongak.

Irene berdiri sambil membawa sebuah buku.

Christian mengangkat alis. "Kenapa?"

"Kamu kemarin lupa sesuatu."

Irene meletakkan sebuah penghapus kecil di atas meja. Christian memperhatikannya sebentar sebelum menyadari bahwa benda itu memang miliknya. "Oh. Makasih."

"Iya."

Irene menarik kursi di dekatnya. "Kamu selalu datang sepagi ini?"

"Kadang."

"Berarti hari ini kebetulan?"

Christian mengangguk.

Irene tersenyum. "Aku kira kamu memang penghuni tetap sekolah."

Christian tertawa kecil. "Kalau begitu, kamu juga."

"Bedanya aku masih punya kehidupan di luar sekolah."

"Memangnya aku nggak?"

Irene berpura-pura berpikir. "Belum tahu. Sejauh ini yang aku tahu kamu cuma punya buku sketsa."

Christian menggeleng sambil tersenyum tipis.

Percakapan mereka terhenti ketika beberapa teman Irene datang memanggilnya. Ia kemudian berdiri dan merapikan bukunya.

"Sampai nanti, Christian."

Christian mengangguk. "Iya."

Irene berjalan meninggalkan kelas.

Christian memperhatikannya sebentar sebelum kembali membuka buku sketsanya. Entah mengapa, pagi itu terasa sedikit lebih ramai dari biasanya.

Pelajaran seni kembali berlangsung setelah jam istirahat pertama.

Grace berdiri di depan kelas dengan beberapa lembar kertas. Ia meminta seluruh siswa mengumpulkan perkembangan tugas yang sudah dikerjakan.

Christian menyerahkan buku sketsanya. Grace membuka beberapa halaman, memperhatikan garis-garis yang dibuat dengan teliti. Sesekali ia berhenti pada gambar tertentu.

"Christian."

"Iya, Bu?"

Grace menunjukkan salah satu halaman.

"Ini gambar yang sama seperti minggu lalu?"

Christian melihatnya. "Iya, Bu."

"Kenapa belum kamu selesaikan?"

"Belum menemukan bagian akhirnya."

Grace mengangguk pelan. "Kadang memang tidak mudah menentukan kapan sebuah karya harus selesai. Tapi kamu juga perlu belajar menerima bahwa tidak semua bagian harus sempurna."

Christian memperhatikan gambar tersebut. Grace menutup buku sketsanya, lalu mengembalikannya. "Saya tidak meminta kamu mengubah gaya menggambarmu. Justru pertahankan. Hanya saja, jangan sampai kamu terlalu sibuk memperbaiki sesuatu yang sebenarnya sudah cukup baik."

"Baik, Bu."

Grace tersenyum kecil sebelum melanjutkan memeriksa karya siswa lainnya.

Christian kembali duduk. Ia membuka buku sketsanya dan memperhatikan gambar yang tadi ditunjukkan Grace.

Ada sesuatu yang mengganggunya.

Bukan karena gambarnya buruk.

Melainkan karena ia sendiri tidak tahu mengapa selalu berhenti pada bagian yang sama.

/༺ ────── ❦ ────── ༻/

Sepulang sekolah, Christian tidak langsung pulang.

Ia memilih duduk di bangku taman belakang sekolah sambil menggambar. Tempat itu tidak terlalu ramai, sehingga cukup nyaman untuk menghabiskan waktu.

Beberapa menit kemudian, ponselnya bergetar.
Kenzie: *"Lo di mana?"*
Christian: *"Sekolah."*
Kenzie: *"Ya gue tahu. Maksudnya di bagian mana?"*
Christian: *"Taman belakang."*
Kenzie: *"Lima menit lagi gue ke sana."*
Christian membaca pesan itu, kemudian meletakkan ponselnya.

Tidak lama berselang, Kenzie benar-benar datang. Ia membawa dua minuman dingin dan langsung duduk di samping adiknya. "Nih."

Christian menerima minuman yang diberikan. "Makasih."

Kenzie melirik buku sketsa di pangkuannya. "Masih gambar?"

"Menurut lo?"

"Ya siapa tahu sekarang lo lagi belajar matematika."

Christian tertawa kecil.

Kenzie kemudian memperhatikan halaman yang terbuka. "Ini gambar siapa?"

Christian melihatnya. "Nggak ada."

"Orang kok nggak ada?"

"Cuma sketsa."

Kenzie mengangguk, meskipun terlihat tidak sepenuhnya percaya.

Beberapa saat mereka duduk tanpa banyak bicara. Kenzie sesekali memainkan ponselnya, sedangkan Christian kembali melanjutkan gambar. "Eh, Chris."

"Hm?"

"Papa tadi ngomong apa lagi soal nilai lo?"

Christian menghentikan pensilnya. "Nggak ada."

"Serius?"

"Iya."

Kenzie menghela napas kecil. "Kalau ada apa-apa, ngomong aja."

Christian menoleh. "Kenapa?"

"Ya karena gue kakak lo."

Christian tersenyum tipis. "Tumben bijak."

"Anjir. Gue dari dulu bijak."

"Nggak kelihatan."

Kenzie menyenggol bahunya. Keduanya tertawa kecil. Namun, setelah itu Kenzie kembali menatap adiknya. "Lo tahu, kan, kalau lo nggak harus selalu ngikutin apa yang gue lakuin?"

Christian tidak langsung menjawab.

Kenzie melanjutkan, "Gue tahu Papa kadang suka membandingkan. Tapi bukan berarti lo harus jadi seperti gue."

Christian menunduk, memperhatikan pensil di tangannya. "Iya."

Kenzie mengangguk. "Bagus. Soalnya kalau lo tiba-tiba jadi kutu buku kayak gue, siapa yang bakal bikin lukisan aneh-aneh di rumah?"

Christian terkekeh. "Lukisan gue nggak aneh."

"Ya, menurut lo."

Suasana kembali ringan. Mereka kemudian bangkit dari bangku taman dan berjalan menuju area parkir.

Untuk beberapa saat, Christian merasa bahwa memiliki seorang kakak tidak selalu berarti harus berada di bawah bayang-bayangnya.

Mungkin, ada hal-hal yang belum pernah mereka bicarakan.

Dan mungkin juga, suatu hari nanti, mereka akan menemukan cara untuk saling memahami.

/༺ ────── ❦ ────── ༻/

Malamnya, Christian kembali berada di kamar.

Ia duduk di depan kanvas dengan kuas di tangan. Kali ini ia tidak langsung menggambar anak kecil yang biasa muncul dalam sketsanya.

Ia mencoba membuat sesuatu yang berbeda.

Sebuah jendela.

Pemandangan dari luar.

Cahaya sore yang jatuh di atas lantai.

Namun, ketika sampai pada bagian tengah kanvas, tangannya kembali berhenti.

Christian menatap bagian kosong itu.

Ia kemudian mengambil pensil dan menambahkan sebuah siluet kecil di dekat jendela. Tidak jelas siapa sosok tersebut. Tidak pula terlihat ke mana ia sedang memandang.

Christian meletakkan kuasnya.

Ponselnya kembali bergetar.

Sebuah pesan masuk dari nomor yang belum lama tersimpan dalam daftar kontaknya.
Irene: *"Christian, kamu sudah menyelesaikan gambar yang kemarin?"*

Christian memperhatikan layar beberapa saat sebelum membalas.
Christian: *"Belum."*
Irene: *"Kenapa?"*
Christian: *"Belum tahu mau dibawa ke mana."*
Irene: *"Kalau begitu, jangan dipaksakan. Kadang sesuatu memang butuh waktu untuk menemukan bentuknya."*
Christian membaca pesan itu sekali lagi.

Kemudian mengetik balasan.
Christian: *"Kamu selalu punya jawaban begitu?"*

Irene: *"Nggak. Aku cuma suka membaca."*
Christian tersenyum kecil.
Christian: *"Pantas."*
Irene: *"Pantas apa?"*
Christian: *"Banyak omong."*
Irene: *"Ih, padahal aku lagi berusaha baik."*
Christian tertawa pelan.

Ia meletakkan ponselnya di atas meja, lalu kembali menatap kanvas.

Untuk pertama kalinya dalam beberapa hari terakhir, ia tidak merasa terganggu oleh bagian kosong yang belum berhasil ia isi.

Mungkin Grace benar.

Tidak semua hal harus diselesaikan dengan sempurna.

Dan mungkin, seperti yang dikatakan Irene, beberapa hal memang membutuhkan waktu.

Christian mengambil kuasnya kembali.

Ia menambahkan sedikit warna pada bagian jendela, membiarkan cahaya sore memenuhi ruang kosong yang sebelumnya hanya berisi garis-garis samar.

Malam semakin larut.

Namun, kali ini ia tidak terburu-buru menyelesaikan lukisannya.

Sebab, ada sesuatu yang mulai ia pahami, meskipun belum sepenuhnya mampu ia jelaskan.

Bahwa tidak semua keheningan berarti tidak ada yang ingin dikatakan.

Terkadang, seseorang hanya sedang mencari cara untuk memulai.

 /༺ ────── ❦ ────── ༻/
`},
{title: "SESUATU DIBALIK KEHENINGAN",
    text: `
/"Manusia sering kali tidak takut pada masa lalu. Mereka hanya takut pada kemungkinan bahwa suatu hari, masa lalu itu akan kembali terasa seperti hari ini."/
/༺ ────── ❦ ────── ༻/
Pagi itu, langit tampak mendung.

Awan kelabu menggantung di atas bangunan sekolah, sementara angin membawa udara dingin yang membuat beberapa siswa memilih menghabiskan waktu di dalam kelas.

Christian duduk di bangkunya dengan satu tangan menopang dagu. Buku sketsanya terbuka, tetapi tidak ada satu pun garis baru yang ia buat.

Sejak semalam, ia masih memikirkan lukisan yang belum selesai.

Bukan karena ia kehabisan ide. Justru ada terlalu banyak hal yang ingin ia gambarkan, tetapi tidak satu pun terasa cukup tepat.

"Melamun?"

Suara seseorang membuat Christian mengangkat kepala.

Irene berdiri di samping mejanya dengan sebuah kotak susu di tangan.

Christian kembali menatap bukunya. "Nggak."

"Terus kenapa dari tadi lihat kertas kosong?"

"Karena memang belum digambar."

Irene menarik kursi di depannya. "Jawaban kamu selalu berhasil bikin orang kehabisan pertanyaan."

Christian tersenyum kecil. "Berarti berhasil."

Irene tertawa. Ia kemudian meletakkan kotak susu di atas meja. "Nih."

Christian melihat benda tersebut. "Apa?"

"Susu."

"Kelihatan."

"Ya diminum."

Christian mengangkat alis. "Buat gue?"

"Nggak. Buat meja kamu."

Christian terkekeh sebelum akhirnya mengambil kotak susu itu. "Makasih."

"Sama-sama."

Irene membuka bukunya sendiri. Namun, sebelum mulai membaca, ia sempat melirik buku sketsa Christian. "Ngomong-ngomong, kamu pernah kepikiran buat ikut pameran seni?"

Christian menggeleng.

"Kenapa?"

"Nggak terlalu suka."

"Kenapa nggak suka?"

Christian berpikir sebentar. "Nggak nyaman kalau banyak orang lihat."

Irene mengangguk pelan.

"Padahal sayang, lho. Karya kamu bagus."

Christian tidak menjawab.

Ia hanya menusukkan sedotan ke kotak susu yang diberikan Irene.

Ada sesuatu yang masih sulit ia pahami. Mengapa orang lain bisa begitu mudah melihat sesuatu yang baik dalam dirinya, sementara ia sendiri sering kesulitan melakukan hal yang sama.

Pelajaran seni dimulai setelah bel berbunyi.

Grace masuk ke kelas dengan membawa sebuah map besar. Ia meletakkannya di meja, kemudian memperhatikan murid-murid yang mulai menyiapkan perlengkapan menggambar.

"Hari ini saya ingin memberikan tugas yang sedikit berbeda."

Beberapa siswa mulai memperhatikan.

"Untuk tugas berikutnya, kalian tidak perlu menggambar pemandangan, benda mati, atau potret seseorang seperti biasanya. Saya ingin kalian membuat sebuah karya dengan tema yang lebih personal."

Grace menuliskan sesuatu di papan tulis.

**A PART OF ME.**

"Bagian dari diri saya."

Ia kemudian berbalik menghadap kelas.

"Kalian bebas menerjemahkan tema ini dengan cara masing-masing. Bisa melalui sebuah tempat, kenangan, seseorang, atau sesuatu yang mungkin tidak pernah kalian ceritakan kepada siapa pun."

Beberapa siswa mulai berdiskusi.

Grace melanjutkan, "Saya tidak ingin menilai seberapa indah lukisan kalian saja. Saya ingin melihat bagaimana kalian menyampaikan sesuatu melalui karya tersebut."

Christian memperhatikan tulisan di papan.

A part of me.

Entah mengapa, empat kata itu terasa jauh lebih sulit daripada tugas menggambar lainnya.

"Christian."

Ia mengangkat kepala.

Grace berdiri tidak jauh dari mejanya. "Kamu sudah punya gambaran?"

Christian menggeleng. "Belum, Bu."

Grace tersenyum tipis. "Tidak apa-apa. Jangan terburu-buru."

Ia kemudian menunjuk buku sketsa Christian.

"Barangkali, kamu bisa mulai dari sesuatu yang selama ini selalu kamu gambar."

Christian terdiam.

Grace tidak melanjutkan pertanyaannya. Ia hanya berpindah ke meja berikutnya.

Sementara Christian kembali memperhatikan halaman bukunya. Seorang anak kecil. Ruangan sempit. Pintu yang setengah terbuka.

Mungkin memang ada sesuatu yang belum selesai di sana.

/༺ ────── ❦ ────── ༻/

Hujan turun ketika jam pelajaran berakhir.

Sebagian siswa bergegas menuju gerbang, sementara yang lain memilih menunggu di koridor.

Christian berdiri di dekat jendela sambil memperhatikan air yang jatuh membasahi halaman sekolah.

Suara hujan selalu memiliki cara aneh untuk mengingatkannya pada sesuatu. Ia tidak tahu sejak kapan suara itu menjadi begitu akrab.

Namun, setiap kali hujan turun cukup deras, ada bagian dari dirinya yang seolah kembali ke suatu tempat yang tidak ingin ia kunjungi.

Pandangannya perlahan kehilangan fokus.

Untuk sesaat, suara di sekitarnya terasa menjauh.

-"Jangan berisik!"

Suara itu.

Christian menegang.

-"Duduk di kamar. Jangan keluar sebelum disuruh!"

Napasnya tertahan.

Ia memejamkan mata sebentar, mencoba mengembalikan dirinya pada keadaan sekarang.

Bukan.

Itu sudah lama berlalu. Ia tidak lagi berada di ruangan itu. Tangannya perlahan menggenggam tali tas.

"Christian?"

Suara perempuan terdengar dari sampingnya.

Christian tersentak kecil.

Irene berdiri tidak jauh dari tempatnya. "Kamu nggak apa-apa?"

Christian segera mengalihkan pandangan. "Iya."

Irene memperhatikannya beberapa saat. "Kamu pucat."

"Cuma kurang tidur."

Irene tidak langsung percaya, tetapi ia juga tidak memaksanya untuk menjelaskan.

Ia berdiri di samping Christian, ikut memperhatikan hujan yang belum menunjukkan tanda-tanda akan berhenti.

"Kamu mau pulang sekarang?"

"Nanti."

"Aku juga."

Christian menoleh. "Kenapa?"

"Karena hujan."

Christian mengangguk kecil.

Keduanya kembali diam.

Beberapa menit kemudian, Irene membuka payung yang dibawanya dari dalam tas. "Kalau mau, kita bisa jalan sampai halte bersama."

Christian melihat payung itu, kemudian mengangguk. "Boleh."

Irene tersenyum. Mereka berjalan berdampingan melewati halaman sekolah yang mulai sepi. Sesekali angin membawa percikan air hujan mengenai sepatu mereka.

Irene bercerita tentang sebuah buku yang baru saja selesai dibacanya. Christian mendengarkan tanpa banyak menyela.

Namun, kali ini ia tidak merasa perlu mencari alasan untuk mengakhiri percakapan.

Barangkali karena Irene tidak pernah menuntutnya untuk selalu memberikan jawaban.

Atau mungkin karena untuk pertama kalinya, ia mulai menikmati kehadiran seseorang tanpa harus memikirkan apa yang perlu ia sembunyikan.

/༺ ────── ❦ ────── ༻/

Malam harinya, Christian duduk di ruang keluarga.

Anindita sedang membaca majalah di sofa, sementara Sean belum pulang dari pekerjaannya.

Tidak lama kemudian, Kenzie datang dengan pakaian olahraga dan rambut yang sedikit basah oleh keringat. "Chris."

Christian menoleh. "Kenapa?"

"Besok ikut gue lari pagi."

"Nggak."

Kenzie mengernyit. "Belum gue jelasin."

"Jawabannya tetap nggak."

"Lo tuh belum dicoba udah nolak."

Christian kembali melihat ponselnya.

Kenzie duduk di sebelahnya. "Serius, sekali-kali olahraga. Jangan cuma duduk sama kertas."

"Emang kenapa?"

"Ya biar badan lo nggak kaku."

Anindita yang mendengar percakapan mereka ikut tersenyum. "Bagus tuh. Sesekali olahraga bersama kakakmu."

Christian menoleh kepada ibunya. "Mama juga?"

Anindita tertawa kecil. "Mama mendukung kegiatan positif."

Kenzie langsung menyandarkan punggung dengan bangga. "Dengar tuh. Jadi besok jangan banyak alasan."

Christian menghela napas. "Jam berapa?"

"Jam enam."

"Jam sembilan."

"Jam enam!"

"Jam delapan."

Kenzie menatap adiknya beberapa saat sebelum akhirnya mengulurkan tangan. "Deal. Jam tujuh."

Christian menjabat tangannya.

Anindita menggeleng sambil tersenyum melihat tingkah kedua putranya.

Untuk beberapa saat, suasana rumah terasa cukup hangat.

Christian bahkan sempat tertawa ketika Kenzie mulai bercerita tentang pengalamannya mengikuti kegiatan olahraga di sekolah.

Namun, ketika percakapan beralih pada pencapaian akademik Kenzie, suasana kembali berubah sedikit.

Sean yang baru tiba di rumah ikut bergabung. "Kenzie, Papa dengar kamu mendapat nilai tertinggi lagi?"

Kenzie mengangguk. "Iya, Pa."

"Bagus. Pertahankan."

Sean kemudian melihat Christian. "Kamu juga harus belajar lebih giat. Jangan sampai terlalu jauh tertinggal."

Christian mengangguk. "Iya, Pa."

Ia tidak mengatakan apa-apa lagi. Bukan karena tidak memiliki sesuatu untuk disampaikan.

Hanya saja, ada kalanya ia merasa bahwa menjelaskan dirinya sendiri membutuhkan tenaga yang jauh lebih besar daripada sekadar mengangguk.

/༺ ────── ❦ ────── ༻/

Malam semakin larut.

Christian kembali ke kamar dan membuka buku sketsanya. Ia mengingat tugas yang diberikan Grace tadi siang.

*A Part of Me.*

Ia mengambil pensil, kemudian mulai menggambar. Kali ini, ia tidak langsung membuat ruangan sempit atau sosok anak kecil.

Ia menggambar sebuah rumah.

Rumah dengan beberapa jendela, pintu utama, dan halaman yang cukup luas. Christian berhenti ketika sampai pada bagian pintu.

Ia memperhatikan gambar tersebut cukup lama. Kemudian, perlahan, ia menambahkan sebuah jendela kecil di lantai atas.

Seseorang berdiri di baliknya. Tidak terlihat wajahnya. Hanya siluet seorang anak yang sedang memandang ke luar.

Christian meletakkan pensil.

Dadanya terasa sedikit berat. Namun, ia tidak menutup bukunya seperti yang biasa dilakukan.

Ia justru menuliskan sebuah kalimat kecil di bagian bawah halaman.

*"Tidak semua tempat yang disebut rumah terasa seperti tempat untuk pulang."*

Christian membaca tulisan itu sekali lagi. Lalu menutup buku sketsanya.

Di luar, hujan masih turun meskipun tidak sederas sebelumnya.

Dan di dalam kamar yang diterangi lampu meja, seorang anak laki-laki mulai mencoba memahami sesuatu yang selama ini hanya mampu ia gambarkan.

Bahwa terkadang, bagian paling sulit dari mengenali diri sendiri adalah menerima bahwa ada kenangan yang masih terasa menyakitkan, bahkan setelah bertahun-tahun berlalu.

Sementara itu, di antara halaman-halaman yang belum selesai, sebuah cerita perlahan menemukan jalannya.

 /༺ ────── ❦ ────── ༻/
`},
{title: "PERTANYAAN YANG TIDAK PEELU DIJAWAB",
    text: `
/"Ada orang yang datang tanpa direncanakan, lalu perlahan menjadi bagian dari hal-hal kecil yang kita nantikan."/
/༺ ────── ❦ ────── ༻/
Pukul tujuh pagi.

Christian sebenarnya masih ingin menghabiskan waktu beberapa menit lagi di tempat tidur. Namun, suara ketukan pintu yang disusul suara Kenzie membuat niatnya untuk kembali tidur harus diurungkan.

"Chris! Bangun!"

Christian menarik selimut hingga menutupi sebagian wajahnya. "Berisik."

"Katanya mau lari pagi?"

"Nggak jadi."

Kenzie tertawa dari balik pintu. "Enak aja. Gue udah pakai sepatu."

Christian akhirnya bangkit dengan enggan. Ia berjalan menuju kamar mandi sambil mengusap wajahnya.

Beberapa menit kemudian, keduanya sudah berada di halaman rumah. Christian mengenakan kaus hitam dan celana olahraga, sedangkan Kenzie memakai pakaian olahraga berwarna abu-abu.

Kenzie memperhatikan adiknya dari atas sampai bawah. "Lo mau lari atau mau kondangan?"

Christian menatapnya datar. "Kenapa?"

"Kausnya hitam banget."

"Terus?"

"Ya nggak apa-apa. Gue cuma komentar."

Christian menggeleng, kemudian mulai berjalan meninggalkan halaman rumah. Kenzie segera menyusul. "Eh, tunggu. Pemanasan dulu!"

"Katanya mau lari."

"Ya pemanasan juga bagian dari lari, bodoh."

Christian tertawa kecil.

Udara pagi masih terasa sejuk. Jalanan belum terlalu ramai, hanya beberapa kendaraan yang sesekali melintas dan orang-orang yang mulai melakukan aktivitas masing-masing.

Kenzie berlari dengan kecepatan sedang, sementara Christian berada beberapa langkah di belakangnya. "Chris, cepetan!"

"Lo duluan aja."

"Baru lima menit!"

Christian tidak menjawab.

Mereka kemudian melewati sebuah taman kecil yang berada tidak jauh dari kompleks perumahan. Beberapa orang terlihat berjalan santai, sementara sebagian lainnya melakukan olahraga ringan.

Kenzie memperlambat langkah ketika melihat sebuah kedai minuman yang baru buka. "Berhenti bentar."

Christian ikut berhenti. "Kenapa?"

"Minum."

"Baru juga sebentar."

"Daripada lo pingsan."

Christian menghela napas, lalu mengikuti kakaknya menuju sisi taman.

Saat sedang mengambil botol minuman dari tas kecil yang dibawa Kenzie, sebuah suara perempuan terdengar tidak jauh dari mereka.

"Christian?"

Christian menoleh.

Seorang perempuan dengan pakaian olahraga berwarna putih berdiri sambil memegang botol minum. Rambutnya diikat sederhana, beberapa helai jatuh di sisi wajahnya.

Irene.

Christian sedikit mengangkat alis. "Irene?"

Perempuan itu tersenyum. "Lagi olahraga?"

"Iya."

Irene melirik Kenzie yang berdiri di sampingnya. "Kakak kamu?"

Kenzie langsung menoleh kepada Christian.

Christian mengangguk. "Iya. Kenzie."

Irene tersenyum ramah. "Hai, aku Irene."

Kenzie membalas dengan anggukan. "Kenzie."

Sementara Christian membuka tutup botol minumannya, Kenzie memperhatikan keduanya secara bergantian.

Ada sesuatu yang membuatnya penasaran.

Ia kemudian mendekat sedikit ke arah Christian dan bertanya dengan suara yang sengaja dibuat pelan, meskipun masih cukup terdengar oleh Irene. "Cewek lo?"

Christian langsung menoleh. "Hah?"

Kenzie mengangkat alisnya dengan ekspresi penuh selidik. "Cewek lo?" ulangnya.

Christian menghela napas. "Bukan."

Irene yang mendengar pertanyaan tersebut langsung tertawa kecil. "Teman, Kak."

Kenzie mengangguk perlahan. "Oh, teman."

Ia melirik Christian lagi, kemudian tersenyum jahil. "Teman, katanya."

Christian menatap kakaknya dengan tatapan memperingatkan. "Ken."

Kenzie mengangkat kedua tangannya. "Oke, oke. Gue nggak nanya lagi."

Irene hanya tersenyum melihat interaksi keduanya. "Memang kakak kamu selalu begitu?"

Christian meneguk minumannya sebelum menjawab. "Sayangnya."

Kenzie langsung menyela, "Eh, gue dengar."

"Bagus."

Irene tertawa. Pagi yang awalnya hanya direncanakan untuk berolahraga perlahan berubah menjadi percakapan kecil yang cukup menyenangkan.

/༺ ────── ❦ ────── ༻/

Kenzie kemudian duduk di bangku taman, sementara Christian berdiri tidak jauh darinya.

Irene masih berada di sana. Ternyata ia juga sedang berolahraga di sekitar taman sebelum memutuskan untuk beristirahat.

"Kamu sering lari pagi di sini?" tanya Christian.

Irene mengangguk. "Kadang-kadang. Kalau nggak malas."

Kenzie langsung tertawa. "Nah, berarti sama kayak adik gue."

Christian meliriknya. "Lo sendiri juga tadi males bangun."

"Tapi gue tetap bangun."

"Karena lo yang ngajak."

Irene tersenyum sambil memutar tutup botol minumannya. "Kalian sering olahraga bareng?"

"Nggak," jawab Christian singkat.

Kenzie langsung menoleh. "Baru hari ini."

"Dan mungkin terakhir," tambah Christian.

Kenzie tertawa lebar.

Irene memperhatikan keduanya. Ada perbedaan yang cukup jelas di antara mereka.

Kenzie terlihat lebih ekspresif dan mudah memulai percakapan, sedangkan Christian cenderung memberikan jawaban seperlunya.

Namun, ia juga bisa melihat bahwa Christian tidak sepenuhnya berbeda ketika bersama kakaknya. Ada sisi ringan yang sesekali muncul dari dirinya.

"Ngomong-ngomong, kalian satu sekolah?" tanya Kenzie kepada Irene.

Irene mengangguk. "Iya, Kak."

"Seangkatan?"

"Iya."

Kenzie kemudian melirik Christian. "Teman sekelas?"

"Beda kelas," jawab Irene.

"Oh."

Kenzie mengangguk seolah baru saja mendapatkan informasi penting. Christian memperhatikan kakaknya dengan curiga. "Kenapa sih?"

"Nggak kenapa-kenapa."

"Lo dari tadi banyak nanya."

"Namanya juga kenalan."

Irene tertawa kecil. "Nggak apa-apa, kok. Kakak kamu ramah."

Kenzie langsung tersenyum bangga. "Dengar tuh, Chris."

Christian menggeleng pelan. "Jangan dipuji. Nanti makin menjadi."

Kenzie tertawa.

Beberapa saat kemudian, Irene melihat jam pada ponselnya. "Sepertinya aku harus pulang. Sudah cukup lama di sini."

Christian mengangguk. "Oh, iya."

Irene tersenyum kepada Kenzie. "Senang kenal, Kak."

"Sama-sama. Hati-hati."

Kemudian Irene menoleh kepada Christian. "Sampai ketemu di sekolah."

Christian membalas dengan anggukan kecil. "Iya."

Irene melambaikan tangan sebelum berjalan meninggalkan taman. Christian masih memperhatikan arah kepergiannya beberapa detik.

Sampai sebuah suara mengganggu lamunannya. "Kenapa dilihatin?"

Christian menoleh. Kenzie sedang tersenyum lebar. "Apaan?"

"Enggak. Cuma nanya."

Christian mengambil botol minumannya. "Berisik."

Kenzie tertawa.

Mereka kembali melanjutkan lari setelah beristirahat cukup lama.

Kali ini Kenzie sengaja berlari sedikit lebih dekat dengan Christian. "Chris."

"Hm?"

"Namanya Irene, ya?"

Christian mengangguk. "Kathrina Irene?"

Christian menoleh. "Lo tahu?"

"Taulah, orang satu sekolah."

Kenzie tersenyum kecil. "Bagus juga namanya."

Christian tidak menanggapi. Kenzie kemudian kembali bertanya, "Udah lama kenal?"

"Belum."

"Sejak kapan?"

Christian menghela napas. "Ken, lo mau lari atau wawancara?"

Kenzie tertawa. "Ya penasaran aja. Jarang-jarang gue lihat lo ngobrol sama cewek."

"Gue juga ngobrol sama orang lain."

"Ya, tapi biasanya cuma jawab satu dua kata."

Christian tidak membantah.

Kenzie memperlambat langkah, kemudian menepuk bahu adiknya. "Baguslah kalau punya teman baru."

Christian meliriknya. "Kenapa?"

"Nggak kenapa-kenapa. Biar hidup lo nggak cuma sama pensil dan kertas."

Christian tersenyum tipis.

Mereka kembali berlari tanpa melanjutkan percakapan.

Namun, sepanjang perjalanan pulang, Kenzie beberapa kali terlihat tersenyum sendiri.

Christian tahu kakaknya sedang memikirkan sesuatu.

Dan ia cukup yakin bahwa sesuatu itu berkaitan dengan Irene.

/༺ ────── ❦ ────── ༻/

Sesampainya di rumah, Kenzie langsung menuju dapur untuk mengambil air minum. Christian menyusul beberapa saat kemudian.

Anindita yang sedang menyiapkan sarapan memperhatikan keduanya. "Bagaimana larinya?"

Kenzie meletakkan botol minum di meja. "Lumayan, Ma."

Christian menarik kursi. "Capek."

Anindita tertawa kecil. "Namanya juga olahraga."

Kenzie mengambil buah dari piring. "Oh iya, Ma. Tadi kami ketemu teman sekolah Christian."

Anindita menoleh. "Siapa?"

"Namanya Irene."

Christian langsung melirik kakaknya. Kenzie pura-pura tidak menyadari. "Anaknya ramah."

Anindita tersenyum. "Oh, teman Christian?"

"Iya."

Christian menghela napas pelan. "Kenapa jadi dibahas?"

Kenzie tertawa.

"Kenapa? Malu?"

"Nggak."

Anindita hanya tersenyum melihat tingkah kedua putranya. "Sudah, jangan digoda terus adiknya."

Kenzie mengangguk, tetapi senyumnya belum juga hilang. Christian mengambil segelas air, kemudian meminumnya sampai habis.

Pagi itu, ia hanya ingin berolahraga bersama kakaknya. Namun, sepertinya Kenzie menemukan sesuatu yang jauh lebih menarik untuk dibicarakan.

/༺ ────── ❦ ────── ༻/

Siang harinya, Christian kembali membuka buku sketsanya.

Ia duduk di dekat jendela kamar dengan suasana yang cukup tenang. Pensil bergerak perlahan membentuk beberapa garis pada halaman kosong.

Kali ini ia menggambar taman kecil.

Sebuah bangku, dua botol minuman, dan dua sosok yang berdiri tidak jauh dari satu sama lain. Christian memperhatikan gambar itu.

Kemudian ponselnya bergetar.
Irene: *"Kamu sudah sampai rumah?"*
Christian: *"Sudah."*
Irene: *"Tadi kakak kamu lucu juga."*
Christian tersenyum kecil.
Christian: *"Jangan bilang begitu ke orangnya."*
Irene: *"Kenapa?"*

Christian: *"Nanti besar kepala."*
Irene: *"HAHAHA. Kalian memang mirip."*
Christian membaca pesan tersebut.
Christian: *"Bagian mananya?"*
Irene: *"Sama-sama suka menyebalkan."*
Christian menggeleng sambil tersenyum.
Christian: *"Makasih penilaiannya."*
Irene: *"Sama-sama. Sampai ketemu besok, Christian."*
Christian: *"Iya."*

Percakapan itu berakhir. Christian meletakkan ponselnya, kemudian kembali memperhatikan buku sketsa. Untuk beberapa alasan, ia tidak segera melanjutkan gambar.

Ia justru memperhatikan dua sosok kecil yang tadi dibuatnya. Salah satunya memiliki rambut yang digambar sedikit lebih panjang.

Christian tersenyum tipis.

*"Ternyata nggak buruk juga menggambar sesuatu yang terjadi hari ini."*

Ia mengambil pensilnya kembali.

Di luar jendela, matahari siang menyinari halaman rumah. Tidak ada yang istimewa dari hari itu, tidak ada kejadian besar yang perlu dikenang.

Namun, mungkin justru dari hal-hal sederhana seperti itulah seseorang mulai menemukan warna baru dalam kehidupannya.

Dan tanpa Christian sadari, pagi itu telah memberikan satu hal kecil yang mungkin akan ia ingat lebih lama dari yang ia kira.

Sebuah pertemuan.

Sebuah pertanyaan jahil dari kakaknya.

Dan seseorang bernama Kathrina Irene.

──────────── ❦ ────────────
`},
{title: "PERBEDAAN",
    text: `
/"Tidak semua orang menyambut kebahagiaan kecil dengan cara yang sama. Ada yang ikut tersenyum, ada pula yang menganggapnya sebagai sesuatu yang tidak penting."/
/༺ ────── ❦ ────── ༻/
Pagi itu, suasana ruang makan keluarga Aditama cukup tenang.

Anindita sedang menyiapkan sarapan, sementara Sean duduk di salah satu kursi sambil membaca berita melalui tabletnya. Kenzie sudah lebih dahulu berada di sana, menikmati roti panggang dengan segelas susu.

Beberapa saat kemudian, Christian turun dengan rambut yang masih sedikit berantakan. Ia menarik kursi di samping kakaknya, lalu mengambil segelas air putih.

"Pagi, Ma."

Anindita menoleh sambil tersenyum. "Pagi, Sayang. Tidurnya nyenyak?"

"Nyenyak."

Kenzie yang sejak tadi terlihat sibuk dengan makanannya tiba-tiba mengangkat kepala. Sudut bibirnya mulai membentuk senyum jahil.

"Ma, Mama harus tahu sesuatu."

Anindita menoleh. "Apa?"

Kenzie sengaja melirik Christian sebelum kembali menghadap ibunya.

"Christian punya gebetan, lho~"

Christian yang baru saja hendak minum langsung menghentikan gerakannya.

"Ken."

Kenzie tertawa kecil. "Apa? Gue cuma kasih tahu Mama."

Anindita langsung menunjukkan ekspresi terkejut sekaligus penasaran. "Hah? Serius?"

Christian menghela napas. "Nggak, Ma. Dia ngarang."

"Namanya Irene," lanjut Kenzie tanpa merasa bersalah.

Anindita meletakkan piring yang dibawanya ke meja, kemudian duduk dengan senyum yang semakin lebar. "Irene? Teman sekolah kamu?"

Christian menatap kakaknya dengan tatapan meminta pertolongan yang jelas tidak akan pernah didapatkannya.

"Iya, Ma. Teman sekolah."

Anindita mengangguk antusias. "Terus bagaimana orangnya? Cantik?"

Kenzie langsung menyahut, "Cantik, Ma. Ramah juga. Kemarin ketemu waktu Kenzie sama Christian lari pagi."

Christian menutup wajahnya sebentar. "Ken, bisa nggak sih?"

Anindita justru tertawa melihat tingkah putra bungsunya. "Lho, Mama cuma bertanya. Memangnya nggak boleh Mama penasaran?"

"Boleh, tapi Kenzie lebay."

Kenzie menunjuk dirinya sendiri. "Gue? Gue justru membantu Mama mendapatkan informasi."

"Informasi apaan?"

"Informasi perkembangan kehidupan sosial adik gue."

Anindita tertawa semakin lepas. "Ya sudah, nanti kalau ada kesempatan, ajak teman kamu itu ke rumah. Mama mau kenalan."

Christian menggeleng kecil. "Belum tentu mau, Ma."

"Kenapa nggak mau? Mama nggak galak, kok."

Kenzie langsung menyela, "Kalau Papa mungkin beda cerita."

Kalimat itu membuat suasana sedikit berubah ketika Sean menurunkan tabletnya. "Ada apa?"

Kenzie menoleh kepada ayahnya. "Christian punya gebetan, Pa."

Sean memandang Christian sebentar.

Kemudian kembali meletakkan tabletnya di meja. "Urusin nilai lebih dulu. Jangan sampai urusan seperti itu mengganggu sekolahmu."

Senyum Anindita perlahan memudar, sementara Christian hanya menunduk dan mengambil rotinya.

Kenzie yang menyadari perubahan suasana mencoba menanggapi dengan nada bercanda. "Tenang, Pa. Belum tentu juga Christian punya kesempatan."

Christian langsung menoleh. "Lo sebenarnya mau bantu atau nambah masalah?"

Kenzie tertawa.

Namun, Sean tidak ikut tertawa. "Papa tidak melarang kamu berteman dengan siapa pun. Tapi kamu harus tahu mana yang lebih penting. Pendidikan dan masa depanmu jangan sampai terbengkalai hanya karena hal-hal seperti itu."

Christian mengangguk pelan. "Iya, Pa."

Anindita memperhatikan putra bungsunya sebelum akhirnya berbicara.

"Kenal teman baru juga bukan sesuatu yang salah, Pa. Selama Christian tetap tahu tanggung jawabnya."

Sean tidak memberikan tanggapan lebih jauh. Ia kembali mengambil tabletnya, kemudian melanjutkan membaca berita.

Sementara Kenzie melirik adiknya dari samping. Christian tetap menyantap sarapannya tanpa banyak bicara.

Seolah pembicaraan tadi bukan sesuatu yang perlu dipikirkan lagi. Padahal, ada sedikit perasaan yang tertinggal di sana.

Bukan karena ia berharap ayahnya akan ikut merasa senang.

Hanya saja, terkadang ia ingin sesuatu yang sederhana bisa diterima tanpa harus selalu dikaitkan dengan pencapaian atau tanggung jawab.

 /༺ ────── ❦ ────── ༻/

Setelah sarapan, Christian berjalan menuju ruang depan sambil membawa tas sekolahnya. Kenzie menyusul beberapa langkah di belakang.

"Chris."

Christian menoleh. "Apa?"

Kenzie mendekat sambil memasukkan kedua tangan ke saku celana.

"Jangan dimasukin hati omongan Papa."

Christian mengangkat bahu. "Biasa aja."

Kenzie memperhatikannya sebentar. "Serius?"

"Iya."

Kenzie mengangguk, kemudian menepuk bahu adiknya. "Ya sudah. Yang penting jangan lupa kalau lo punya kakak yang siap mendukung hubungan percintaan lo."

Christian menatapnya datar. "Justru itu yang paling gue khawatirin."

Kenzie tertawa keras. "Anjir, nggak tahu terima kasih."

Christian menggeleng sambil berjalan menuju pintu. Kenzie mengikutinya dengan senyum yang belum juga hilang.

Di balik semua godaannya, Kenzie sebenarnya cukup senang melihat adiknya mulai memiliki seseorang untuk diajak berbicara.

Setidaknya, kehidupan Christian tidak selalu berputar di antara kamar, buku sketsa, dan kesunyian.

 /༺ ────── ❦ ────── ༻/

Sebelum berangkat, Anindita sempat menghampiri Christian yang sedang mengenakan sepatu.

"Chris."

Christian mendongak. "Iya, Ma?"

Anindita merapikan sedikit bagian kerah bajunya. "Jangan terlalu dipikirkan omongan Papa tadi, ya."

Christian tersenyum kecil. "Nggak kok, Ma."

"Mama senang kalau kamu punya teman baru. Nggak harus selalu cerita sama Mama juga. Kamu boleh punya kehidupan sendiri."

Christian terdiam sebentar.

Anindita kemudian mengusap rambut putranya. "Tapi jangan lupa sarapan dan jaga kesehatan. Itu saja."

Christian mengangguk. "Iya, Ma."

Ia berdiri, kemudian mencium tangan ibunya sebelum berjalan keluar rumah. Anindita memperhatikan putranya sampai menghilang dari pandangan.

Ada banyak hal yang ingin ia tanyakan kepada Christian. Namun, ia tahu bahwa tidak semua pertanyaan harus disampaikan pada waktu yang sama.

Terkadang, seorang ibu hanya perlu memastikan bahwa anaknya tahu masih ada tempat untuk pulang.

 /༺ ────── ❦ ────── ༻/

Di dalam mobil, Kenzie kembali mengungkit percakapan tadi. "Eh, Chris."

Christian yang duduk di sampingnya menoleh. "Apa lagi?"

"Kalau nanti Irene datang ke rumah, gue harus manggil apa?"

Christian menghela napas. "Kenapa harus datang?"

"Ya siapa tahu."

Christian tidak lagi menjawab, dia kembali memandang keluar jendela. Kenzie kemudian menambahkan dengan nada yang lebih santai. "Tapi serius, kalau lo memang suka sama dia, nggak usah buru-buru. Kenal dulu orangnya."

Christian tidak langsung menjawab. Ia hanya memperhatikan jalanan yang bergerak mundur di balik jendela mobil. "Siapa bilang gue suka?"

Kenzie tersenyum kecil. "Ya... siapa tau?."

Christian menggeleng. Mobil terus melaju menuju sekolah.

Sementara pagi itu, tanpa Christian sadari, ada dua hal yang mulai ia pahami. Bahwa tidak semua orang akan menyambut hal-hal kecil dengan cara yang sama.

Dan bahwa terkadang, dukungan tidak selalu datang dari tempat yang paling kita harapkan. Namun, selama masih ada seseorang yang bersedia mendengarkan, mungkin tidak semua hal harus dihadapi sendirian.

──────────── ❦ ────────────
`},

    ],
    epilogue: ``,
    synopsis: ``
  }

];
// ==========================================
// UBAH SEMUA KATA PONSEL DI DALAM CHAPTER
// ==========================================

STORY_DATA.forEach(story => {
  if (!story.chapters) return;

  story.chapters.forEach(chapter => {
    if (typeof chapter.text !== "string") return;

    chapter.text = chapter.text.replace(
      /ponsel(?:[\s-]*nya)?/gi,
      match => /nya$/i.test(match) ? "Hp-nya" : "Hp"
    );
  });
});
// Elemen halaman
const $ = (id) => document.getElementById(id);
const screens = ["welcomePage", "libraryPage", "readerPage"];
const music = $("backgroundMusic");
const welcomeMusic = $("welcomeMusic");

// SEMBUNYIKAN KONTROL MUSIK DI HALAMAN SAMBUTAN
function updateWelcomeMenu() {
  const menu = $("libraryMenu");
  if (!menu) return;

  const musicHeading = Array.from(
    menu.querySelectorAll(".menu-section-title")
  ).find(item => item.textContent.trim() === "Musik");

  const musicRow = menu.querySelector(".menu-music-row");
  const divider = musicHeading?.previousElementSibling;

  const isWelcome = $("welcomePage")?.classList.contains("active");

  [divider, musicHeading, musicRow].forEach(element => {
    if (element) {
      element.style.display = isWelcome ? "none" : "";
    }
  });
}

// Terapkan langsung ketika website dibuka
updateWelcomeMenu();

// NIGHT READING MODE
const nightModeButton = document.createElement("button");

nightModeButton.id = "nightModeToggle";
nightModeButton.className = "icon-button";
nightModeButton.type = "button";
nightModeButton.textContent = "☾";
nightModeButton.title = "Night Reading Mode";

document.querySelector(".reader-tools").appendChild(nightModeButton);

nightModeButton.addEventListener("click", () => {
  const reader = $("readerPage");

  reader.classList.toggle("night-reading");

  const isNight = reader.classList.contains("night-reading");

  nightModeButton.textContent = isNight ? "☀" : "☾";
  nightModeButton.title = isNight
    ? "Matikan Night Reading Mode"
    : "Aktifkan Night Reading Mode";

  showReaderControls();
});

// Efek suara membalik halaman
const pageFlipSound = new Audio("assets/music/page-flip.mp3");

pageFlipSound.volume = 0.35;
pageFlipSound.loop = false;
pageFlipSound.preload = "auto";

function playPageFlipSound() {
  pageFlipSound.pause();
  pageFlipSound.currentTime = 0;

  pageFlipSound.play().catch(() => {
    // Abaikan jika audio gagal diputar
  });
}

let selectedStory = null;
let readingPages = [];
let currentPage = 0;
// =========================================
// SISTEM LANJUTKAN MEMBACA
// =========================================

const READING_PROGRESS_PREFIX = "dmitrive_reading_";

// Ambil posisi terakhir cerita
function getReadingProgress(storyId) {
  try {
    const saved = localStorage.getItem(
      READING_PROGRESS_PREFIX + storyId
    );

    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    return null;
  }
}

// Simpan posisi bacaan setiap berpindah halaman
function saveReadingProgress() {
  if (!selectedStory) return;

  if (!$("readerPage").classList.contains("active")) return;

  if ($("paperPage").classList.contains("hidden")) return;

  try {
    localStorage.setItem(
      READING_PROGRESS_PREFIX + selectedStory.id,
      JSON.stringify({
        page: currentPage,
        updatedAt: Date.now()
      })
    );
  } catch (error) {
    console.warn("Posisi bacaan tidak dapat disimpan:", error);
  }
}
let chapterPageNumber = 0;
let readerFont = 18;

$("year").textContent = new Date().getFullYear();


// SISTEM PERPINDAHAN HALAMAN + MUSIK + VIDEO
// Riwayat internal agar gestur Back Android kembali ke halaman sebelumnya,
// bukan langsung menutup website.
const APP_HISTORY_KEY = "ruangDmitriveScreen";

if (!history.state || !history.state[APP_HISTORY_KEY]) {
  history.replaceState(
    { ...(history.state || {}), [APP_HISTORY_KEY]: "welcomePage" },
    "",
    location.href
  );
}

function showScreen(id, options = {}) {
  const { fromHistory = false, replaceHistory = false } = options;

  // Simpan perpindahan halaman ke riwayat browser.
  if (!fromHistory && screens.includes(id)) {
    const currentScreen = history.state?.[APP_HISTORY_KEY];

    if (currentScreen !== id) {
      const nextState = {
        ...(history.state || {}),
        [APP_HISTORY_KEY]: id
      };

      if (replaceHistory) {
        history.replaceState(nextState, "", location.href);
      } else {
        history.pushState(nextState, "", location.href);
      }
    }
  }

  // Pindah halaman
  screens.forEach(screenId => {
    const page = $(screenId);

    if (screenId === id) {
      page.classList.add("active");

      page.style.display =
        screenId === "welcomePage" ? "grid" : "block";

    } else {
      page.classList.remove("active");
      page.style.display = "none";
    }
  });

  // Atur tampilan menu musik berdasarkan halaman
  const menu = $("libraryMenu");

  if (menu) {
    const menuTitles = menu.querySelectorAll(".menu-section-title");
    const musicHeading = menuTitles[1];
    const musicRow = menu.querySelector(".menu-music-row");
    const musicDivider = musicHeading?.previousElementSibling;

    const hideMusic = id === "welcomePage";

    [musicDivider, musicHeading, musicRow].forEach(element => {
      if (element) {
        element.style.display = hideMusic ? "none" : "";
      }
    });
  }

  // KEMBALI KE HALAMAN SAMBUTAN
  if (id === "welcomePage") {

    // Matikan musik perpustakaan
    music.pause();
    music.currentTime = 0;
    syncMusicButtons();

    // Nyalakan musik sambutan
    welcomeMusic.volume = 0.7;

    welcomeMusic.play().catch(error => {
      console.log("Musik sambutan menunggu interaksi:", error);
    });

    // Ulangi video tiga karakter dari awal
    const video = document.querySelector(
      "#welcomePage .welcome-characters"
    );

    if (video) {
      video.pause();
      video.currentTime = 0;

      video.play().catch(error => {
        console.log("Video sambutan menunggu browser:", error);
      });
    }

  } else {

    // Pastikan musik sambutan mati ketika meninggalkan halaman
    welcomeMusic.pause();
    welcomeMusic.currentTime = 0;

  }

  updateWelcomeMenu();
window.scrollTo(0, 0);
}

// Tangani gestur Back/Forward browser (termasuk swipe dari tepi layar HP).
window.addEventListener("popstate", event => {
  // Jika popup detail cerita sedang terbuka, gestur Back menutup popup dahulu.
  if ($("storyModal")?.classList.contains("open")) {
    closeModal(true);
  }

  const targetScreen = event.state?.[APP_HISTORY_KEY] || "welcomePage";

  // Jika sedang membaca, kembali ke perpustakaan.
  // Jika di perpustakaan, kembali ke halaman sambutan.
  // Jika sudah di sambutan, tahan di halaman ini agar web tidak tertutup.
  if (screens.includes(targetScreen)) {
    showScreen(targetScreen, { fromHistory: true });

    if (targetScreen === "welcomePage") {
      history.pushState(
        { ...(history.state || {}), [APP_HISTORY_KEY]: "welcomePage" },
        "",
        location.href
      );
    }
  } else {
    showScreen("welcomePage", { fromHistory: true });
  }
});


// EFEK KILAPAN SAAT MEMASUKI PERPUSTAKAAN
function playLibraryShine() {
  const library = $("libraryPage");

  library.classList.remove("shine-in");

  // Memulai ulang animasi
  void library.offsetWidth;

  library.classList.add("shine-in");

  // Bersihkan class setelah animasi selesai
  setTimeout(() => {
    library.classList.remove("shine-in");
  }, 1900);
}


// =====================================
// MASUK KE PERPUSTAKAAN + FADE IN MUSIK
// =====================================

let libraryMusicFadeTimer = null;

function fadeInLibraryMusic(audio, targetVolume = 0.7, duration = 2000) {
  if (libraryMusicFadeTimer) {
    clearInterval(libraryMusicFadeTimer);
    libraryMusicFadeTimer = null;
  }

  audio.volume = 0;

  const steps = 40;
  const intervalTime = duration / steps;
  const volumeStep = targetVolume / steps;
  let currentStep = 0;

  libraryMusicFadeTimer = setInterval(() => {
    currentStep++;

    audio.volume = Math.min(
      targetVolume,
      volumeStep * currentStep
    );

    if (currentStep >= steps) {
      clearInterval(libraryMusicFadeTimer);
      libraryMusicFadeTimer = null;
      audio.volume = targetVolume;
    }
  }, intervalTime);
}

$("enterLibraryBtn").addEventListener("click", async () => {

  // Hentikan musik sambutan
  welcomeMusic.pause();
  welcomeMusic.currentTime = 0;

  // Pindah ke perpustakaan
  showScreen("libraryPage");
  playLibraryShine();

  // Hentikan fade sebelumnya jika ada
  if (libraryMusicFadeTimer) {
    clearInterval(libraryMusicFadeTimer);
    libraryMusicFadeTimer = null;
  }

  // Mulai musik perpustakaan dari volume nol
  music.pause();
  music.currentTime = 0;
  music.volume = 0;

  try {
    // Mulai pemutaran langsung dari interaksi tombol
    const playRequest = music.play();

    await playRequest;

    // Naikkan volume secara perlahan
    fadeInLibraryMusic(music, 0.7, 2000);

    syncMusicButtons();

  } catch (error) {
    console.log("Musik perpustakaan gagal diputar:", error);
    syncMusicButtons();
  }

});

// =====================================
// KONTROL MUSIK — PERPUSTAKAAN & READER
// =====================================

function syncMusicButtons() {
  const isPlaying = !music.paused;

  const libraryButton = $("musicToggle");
  const readerButton = $("readerMusicToggle");
  const musicState = $("musicState");

  if (libraryButton) {
    libraryButton.textContent = isPlaying ? "Ⅱ" : "▶";
    libraryButton.title = isPlaying ? "Jeda musik" : "Putar musik";
  }

  if (readerButton) {
    readerButton.textContent = isPlaying ? "Ⅱ" : "▶";
    readerButton.title = isPlaying ? "Jeda musik" : "Putar musik";
  }

  if (musicState) {
    musicState.textContent = isPlaying
      ? "♫ Musik aktif"
      : "Musik dijeda";
  }
}

async function toggleBackgroundMusic() {
  if (music.paused) {
    try {
      await music.play();
    } catch (error) {
      console.log("Musik gagal diputar:", error);
    }
  } else {
    music.pause();
  }

  syncMusicButtons();
}

// Tombol musik di perpustakaan
$("musicToggle").addEventListener("click", toggleBackgroundMusic);

// Tombol musik di dalam buku
$("readerMusicToggle").addEventListener("click", toggleBackgroundMusic);

// Sinkronisasi jika kondisi audio berubah
music.addEventListener("play", syncMusicButtons);
music.addEventListener("pause", syncMusicButtons);

// MENU HAMBURGER — SATU MENU UNTUK SEMUA HALAMAN
const libraryMenu = $("libraryMenu");
const menuToggles = document.querySelectorAll(".menu-toggle");

function closeLibraryMenu() {
  if (!libraryMenu) return;
  libraryMenu.classList.remove("open");
  libraryMenu.setAttribute("aria-hidden", "true");
  menuToggles.forEach(button => button.setAttribute("aria-expanded", "false"));
}

menuToggles.forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    const isOpen = libraryMenu.classList.toggle("open");
    libraryMenu.setAttribute("aria-hidden", String(!isOpen));
    menuToggles.forEach(toggle => toggle.setAttribute("aria-expanded", String(isOpen)));
  });
});

libraryMenu?.addEventListener("click", event => event.stopPropagation());

document.addEventListener("click", event => {
  if (libraryMenu &&
      !libraryMenu.contains(event.target) &&
      !Array.from(menuToggles).some(button => button.contains(event.target))) {
    closeLibraryMenu();
  }
});


// ============================================
// PENGATURAN BAHASA ANTARMUKA WEBSITE
// Isi cerita tetap menggunakan bahasa Indonesia.
// ============================================

const UI_TRANSLATIONS = {
  id: {},

  en: {
    "A PRIVATE WORLD OF STORIES": "A PRIVATE WORLD OF STORIES",
    "Selamat datang di ruang kecil tempat cerita menemukan rumahnya.": "Welcome to a little space where stories find their home.",
    "Welcome to a quiet place where every story finds its home.": "Welcome to a quiet place where every story finds its home.",
    "Masuk ke Perpustakaan": "Enter the Library",
    "Buka halaman, temukan cerita, dan biarkan dirimu tenggelam di dalamnya.": "Open the pages, discover stories, and let yourself get lost in them.",
    "THE STORY ARCHIVE": "THE STORY ARCHIVE",
    "Perpustakaan": "Library",
    "kita.": "ours.",
    "Setiap sampul menyimpan dunia yang berbeda. Pilih satu, lalu mulailah perjalananmu.": "Every cover holds a different world. Choose one and begin your journey.",
    "PENGATURAN": "SETTINGS",
    "Bahasa / Language": "Language",
    "Musik": "Music",
    "♫ Musik aktif": "♫ Music on",
    "Musik dijeda": "Music paused",
    "A STORY WAITING FOR YOU": "A STORY WAITING FOR YOU",
    "Baca sekarang": "Read now",
    "Tutup": "Close",
    "Kembali ke Perpustakaan": "Back to Library",
    "Buka buku": "Open book",
    "Cari halaman": "Search page",
    "Cari nomor halaman": "Search page number",
    "Halaman sebelumnya": "Previous page",
    "Halaman berikutnya": "Next page",
    "Jeda atau lanjutkan musik": "Pause or resume music",
    "Jeda atau putar musik": "Pause or play music",
    "Perkecil tulisan": "Decrease font size",
    "Perbesar tulisan": "Increase font size",
    "Keluar dari buku": "Exit book"
  },

  ja: {
    "A PRIVATE WORLD OF STORIES": "物語だけの小さな世界",
    "Selamat datang di ruang kecil tempat cerita menemukan rumahnya.": "物語たちが居場所を見つける小さな空間へようこそ。",
    "Welcome to a quiet place where every story finds its home.": "すべての物語が居場所を見つける静かな場所へようこそ。",
    "Masuk ke Perpustakaan": "ライブラリーへ入る",
    "Buka halaman, temukan cerita, dan biarkan dirimu tenggelam di dalamnya.": "ページを開き、物語を見つけ、その世界に浸ってください。",
    "THE STORY ARCHIVE": "物語アーカイブ",
    "Perpustakaan": "ライブラリー",
    "kita.": "わたしたちの。",
    "Setiap sampul menyimpan dunia yang berbeda. Pilih satu, lalu mulailah perjalananmu.": "それぞれの表紙には違う世界があります。ひとつ選んで旅を始めましょう。",
    "PENGATURAN": "設定",
    "Bahasa / Language": "言語",
    "Musik": "音楽",
    "♫ Musik aktif": "♫ 音楽再生中",
    "Musik dijeda": "音楽一時停止",
    "A STORY WAITING FOR YOU": "あなたを待つ物語",
    "Baca sekarang": "今すぐ読む",
    "Tutup": "閉じる",
    "Kembali ke Perpustakaan": "ライブラリーに戻る",
    "Buka buku": "本を開く",
    "Cari halaman": "ページを検索",
    "Cari nomor halaman": "ページ番号を検索",
    "Halaman sebelumnya": "前のページ",
    "Halaman berikutnya": "次のページ",
    "Jeda atau lanjutkan musik": "音楽を一時停止／再生",
    "Jeda atau putar musik": "音楽を一時停止／再生",
    "Perkecil tulisan": "文字を小さくする",
    "Perbesar tulisan": "文字を大きくする",
    "Keluar dari buku": "本を閉じる"
  },

  ko: {
    "A PRIVATE WORLD OF STORIES": "이야기만을 위한 작은 세계",
    "Selamat datang di ruang kecil tempat cerita menemukan rumahnya.": "이야기들이 보금자리를 찾는 작은 공간에 오신 것을 환영합니다.",
    "Welcome to a quiet place where every story finds its home.": "모든 이야기가 보금자리를 찾는 조용한 곳에 오신 것을 환영합니다.",
    "Masuk ke Perpustakaan": "도서관 입장",
    "Buka halaman, temukan cerita, dan biarkan dirimu tenggelam di dalamnya.": "페이지를 열고 이야기를 발견하며 그 세계에 빠져보세요.",
    "THE STORY ARCHIVE": "이야기 아카이브",
    "Perpustakaan": "도서관",
    "kita.": "우리의.",
    "Setiap sampul menyimpan dunia yang berbeda. Pilih satu, lalu mulailah perjalananmu.": "각 표지에는 서로 다른 세계가 담겨 있습니다. 하나를 선택하고 여행을 시작하세요.",
    "PENGATURAN": "설정",
    "Bahasa / Language": "언어",
    "Musik": "음악",
    "♫ Musik aktif": "♫ 음악 재생 중",
    "Musik dijeda": "음악 일시정지",
    "A STORY WAITING FOR YOU": "당신을 기다리는 이야기",
    "Baca sekarang": "지금 읽기",
    "Tutup": "닫기",
    "Kembali ke Perpustakaan": "도서관으로 돌아가기",
    "Buka buku": "책 열기",
    "Cari halaman": "페이지 검색",
    "Cari nomor halaman": "페이지 번호 검색",
    "Halaman sebelumnya": "이전 페이지",
    "Halaman berikutnya": "다음 페이지",
    "Jeda atau lanjutkan musik": "음악 일시정지 또는 재생",
    "Jeda atau putar musik": "음악 일시정지 또는 재생",
    "Perkecil tulisan": "글자 크기 줄이기",
    "Perbesar tulisan": "글자 크기 키우기",
    "Keluar dari buku": "책 나가기"
  }
};

// Ambil bahasa yang terakhir dipilih.
let selectedLanguage =
  localStorage.getItem("dmitriveLanguage") || "id";

if (!UI_TRANSLATIONS[selectedLanguage]) {
  selectedLanguage = "id";
}

// Simpan teks asli agar bisa dikembalikan saat bahasa diganti.
const originalUIText = new WeakMap();

// Bagian ini berisi data cerita yang tidak boleh diterjemahkan.
const UI_TEXT_EXCLUSIONS = [
  "#storyGrid",
  "#modalTitle",
  "#modalGenre",
  "#modalDescription",
  "#readerBookTitle",
  "#bookCoverTitle",
  "#bookCoverSubtitle",
  "#paperContent"
];

function translateInterface() {
  const dictionary = UI_TRANSLATIONS[selectedLanguage] || {};

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );

  const textNodes = [];

  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach(node => {
    const parent = node.parentElement;

    if (!parent) return;

    const excluded = UI_TEXT_EXCLUSIONS.some(selector =>
      parent.closest(selector)
    );

    if (excluded) return;

    if (!originalUIText.has(node)) {
      originalUIText.set(node, node.nodeValue);
    }

    const original = originalUIText.get(node);
    const trimmed = original.trim();

    if (!trimmed) return;

    const translated =
      selectedLanguage === "id"
        ? trimmed
        : dictionary[trimmed];

    if (translated) {
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];

      node.nodeValue = leading + translated + trailing;
    } else if (selectedLanguage === "id") {
      node.nodeValue = original;
    }
  });

  // Terjemahkan placeholder dan label tombol.
  document.querySelectorAll(
    "input[placeholder], button[aria-label], button[title]"
  ).forEach(element => {

    ["placeholder", "aria-label", "title"].forEach(attribute => {

      if (!element.hasAttribute(attribute)) return;

      const key = "original" + attribute
        .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

      if (!element.dataset[key]) {
        element.dataset[key] = element.getAttribute(attribute);
      }

      const original = element.dataset[key];

      element.setAttribute(
        attribute,
        selectedLanguage === "id"
          ? original
          : (dictionary[original] || original)
      );
    });
  });

  // Perbarui tanda bahasa yang sedang aktif.
  document.querySelectorAll(".language-option").forEach(button => {
    const active =
      button.dataset.language === selectedLanguage;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.documentElement.lang = selectedLanguage;
}

// Klik pilihan bahasa.
document.querySelectorAll(".language-option").forEach(button => {

  button.addEventListener("click", () => {

    const requestedLanguage = button.dataset.language;

    if (!UI_TRANSLATIONS[requestedLanguage]) return;

    selectedLanguage = requestedLanguage;

    localStorage.setItem(
      "dmitriveLanguage",
      selectedLanguage
    );

    translateInterface();

    closeLibraryMenu();
  });

});

// Terapkan bahasa tersimpan ketika halaman dibuka.
translateInterface();

// Kondisi ikon awal
syncMusicButtons();

$("homeBtn").addEventListener("click", e => {
  e.preventDefault();
  showScreen("welcomePage");
});

function renderLibrary() {
  const grid = $("storyGrid");
  grid.innerHTML = "";

  [...STORY_DATA]
  .sort((a, b) => {
    const statusA = (a.status || "").toLowerCase();
    const statusB = (b.status || "").toLowerCase();

    if (statusA === "end" && statusB !== "end") return -1;
    if (statusA !== "end" && statusB === "end") return 1;

    return 0;
  })
  .forEach((story, index) => {
    const card = document.createElement("button");
    card.className = "story-card";
    card.style.animationDelay = `${index * 0.13}s`;

    card.innerHTML = `
  ${
    story.cover
      ? `<img
          src="${story.cover}"
          alt="Sampul ${escapeHTML(story.title)}"
          onerror="this.style.background='#303747';this.style.minHeight='230px'"
        >`
      : `<div class="story-placeholder">
          <span>✦</span>
          <small>COMING SOON</small>
        </div>`
  }

  <strong>${escapeHTML(story.title)}</strong>

${story.subtitle ? `
  <div class="story-subtitle">
    ${formatText(story.subtitle.trim())}
  </div>
` : ""}

<div class="story-labels">
    <span class="story-type">
      ${escapeHTML(story.type || "Belum dikategorikan")}
    </span>

    <span class="story-status ${String(story.status || "On Going").toLowerCase().replace(/\s+/g, "-")}">
      ${escapeHTML(story.status || "On Going")}
    </span>
  </div>

  <small>${escapeHTML(story.genre)}</small>
`;

    card.addEventListener("click", () => openStoryModal(story));
    grid.appendChild(card);
  });
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function openStoryModal(story) {
  selectedStory = story;
  $("modalCover").src = story.cover;

    $("modalCover").alt = "Sampul " + story.title;
  $("modalTitle").textContent = story.title;
// Tampilkan tombol lanjutkan jika cerita memiliki riwayat
const savedProgress = getReadingProgress(story.id);
const continueButton = $("continueReadingBtn");

if (savedProgress && Number.isInteger(Number(savedProgress.page))) {
  continueButton.hidden = false;
} else {
  continueButton.hidden = true;
}
$("modalType").textContent = story.type || "";

$("modalGenre").textContent = story.genre || "";
  $("modalDescription").innerHTML = formatText(story.description);

  $("storyModal").classList.add("open");
  $("storyModal").setAttribute("aria-hidden", "false");

  // Jadikan popup bagian dari riwayat agar gestur Back cukup menutup popup.
  if (!history.state?.storyModalOpen) {
    history.pushState(
      {
        ...(history.state || {}),
        [APP_HISTORY_KEY]: "libraryPage",
        storyModalOpen: true
      },
      "",
      location.href
    );
  }
}

function closeModal(fromHistory = false) {
  if (!fromHistory && history.state?.storyModalOpen) {
    history.back();
    return;
  }

  // Saat berpindah ke halaman baca, bersihkan entri popup agar tombol Back
  // dari reader langsung kembali ke perpustakaan (tanpa langkah kosong).
  if (fromHistory && history.state?.storyModalOpen) {
    const cleanState = { ...(history.state || {}) };
    delete cleanState.storyModalOpen;
    history.replaceState(cleanState, "", location.href);
  }

  $("storyModal").classList.remove("open");
  $("storyModal").setAttribute("aria-hidden", "true");
}

$("closeModal").addEventListener("click", closeModal);

$("storyModal").addEventListener("click", e => {
  if (e.target.dataset.close) closeModal();
});

// MULAI MEMBACA DARI AWAL
$("readNowBtn").addEventListener("click", () => {
  closeModal(true);

  if (!selectedStory) return;

  prepareReader(selectedStory);
  showScreen("readerPage");
});

// LANJUTKAN DARI HALAMAN TERAKHIR
$("continueReadingBtn").addEventListener("click", () => {
  if (!selectedStory) return;

  const savedProgress = getReadingProgress(selectedStory.id);

  if (!savedProgress) return;

  prepareReader(selectedStory);

  currentPage = Math.max(
    0,
    Math.min(
      Number(savedProgress.page) || 0,
      readingPages.length - 1
    )
  );

  closeModal(true);
  showScreen("readerPage");

  $("frontCover").classList.add("hidden");
  $("paperPage").classList.remove("hidden");
  $("readerNavigation").classList.remove("hidden");

  renderCurrentPage();
  showReaderControls();
});
// Penanda internal untuk pemisah adegan
const SCENE_BREAK_TOKEN = "\uE000SCENE_BREAK\uE001";
const INDENT_SPACE_TOKEN = "\uE000INDENT_SPACE\uE001";
// Markdown mini: bold, italic, bold-italic; satu newline = baris baru,
// dua newline = paragraf baru.
// Markdown mini dan pemisah adegan
// Format teks, pesan digital, dan pemisah adegan
function formatText(raw) {
  const digitalMessages = [];
  const flashbackItems = [];
  const centeredBlocks = [];

  // Samakan penanda pemisah adegan lama dan baru
  let sourceText = String(raw || "")
    .replaceAll(
        "SCENEBREAKPLACEHOLDERXYZ",
        SCENE_BREAK_TOKEN
    )
    // Pertahankan spasi berulang
    .replace(/ {2,}/g, spaces =>
        INDENT_SPACE_TOKEN.repeat(spaces.length)
    );
    // FORMAT BLOK RATA TENGAH
  sourceText = sourceText.replace(
    /(^|\n)[ \t]*\/([\s\S]*?)\/[ \t]*(?=\n|$)/g,
    (match, lineBreak, content) => {
      const token =
        `CENTERBLOCKPLACEHOLDER${centeredBlocks.length}TOKEN`;

      centeredBlocks.push({
        token,
        content
      });

           return lineBreak + "\n\n" + token + "\n\n";
    }
  );
// Koreksi variasi penulisan nama Kathrina
sourceText = sourceText.replace(
  /(?<![\p{L}\p{N}_])Kathrin(?:e|a)?(?![\p{L}\p{N}_])/giu,
  "Kathrina"
);
  // Komentar tanpa nama pengirim
sourceText = sourceText.replace(
  /(^|\n)([ \t]*)\.[ \t]+\*"([^"\n]*)"\*[ \t]*(?=\n|$)/gm,
 (match, lineBreak, indentation, message) => {
      const token =
        `DIGITALCOMMENTPLACEHOLDER${digitalMessages.length}TOKEN`;

      digitalMessages.push({
        token,
        html: `
          <span class="digital-message digital-comment">
      <span class="digital-message-text">"${escapeHTML(message)}"</span>
          </span>
        `
      });

return lineBreak + indentation + token;
    }
  );

  // Pesan dengan nama pengirim
  const preparedText = sourceText.replace(
    /(^|\n)([^:\n]{1,50}):\s*\*"([^"\n]*)"\*(?=\n|$)/g,
    (match, lineBreak, sender, message) => {
const isChristian =
    sender.trim().replace(/^[^\p{L}]+/u, "").toLowerCase() === "christian";

      const className = isChristian
        ? "digital-message christian-message"
        : "digital-message";

      const token =
        `DIGITALMSGPLACEHOLDER${digitalMessages.length}TOKEN`;

      digitalMessages.push({
        token,
        html: `
          <span class="${className}">
            <strong>${escapeHTML(sender.trim())}:</strong>
  <span class="digital-message-text">"${escapeHTML(message)}"</span>
          </span>
        `
      });

      return lineBreak + token;
    }
  );

 // Deteksi flashback tanpa harus berada di awal baris
const preparedWithFlashbacks = preparedText.replace(
  /-"([^"\n]*)"/g,
  (match, flashbackText) => {
    const token =
      `FLASHBACKPLACEHOLDER${flashbackItems.length}TOKEN`;

    flashbackItems.push({
      token,
      html: `<span class="flashback-line">"${escapeHTML(flashbackText)}"</span>`
    });

    return token;
  }
);
  // Format teks dengan garis vertikal di sebelah kiri
  const verticalLineItems = [];

  const preparedWithVerticalLines = preparedWithFlashbacks.replace(
    /(ib|i|b)?\|([\s\S]*?)\|/g,
    (match, format, content) => {
      const token =
        `VERTICALLINEPLACEHOLDER${verticalLineItems.length}TOKEN`;

      let className = "vertical-line-text";

      if (format === "i") className += " italic";
      if (format === "b") className += " bold";
      if (format === "ib") className += " italic bold";

      verticalLineItems.push({
        token,
        html: `<div class="${className}">${escapeHTML(content).replace(/\n/g, "<br>")}</div>`
      });

      return token;
    }
  );
  // Lindungi penanda pemisah adegan dari proses format
  const safe = escapeHTML(preparedWithVerticalLines).replaceAll(
    SCENE_BREAK_TOKEN,
    "SCENEBREAKHTMLTOKENXYZ"
  );

  let formatted = safe
    .replace(/\*\*\*([\s\S]+?)\*\*\*/g,
      "<strong><em>$1</em></strong>")

    .replace(/\*\*([\s\S]+?)\*\*/g,
      "<strong>$1</strong>")

    .replace(/\*([^*\n]+)\*/g,
      "<em>$1</em>")

    .split(/\n{2,}/)
    .map(paragraph => {

      if (
        paragraph.trim() === "SCENEBREAKHTMLTOKENXYZ"
      ) {
        return `
          <div class="scene-break"
               aria-label="Pemisah adegan">
            <span>☙</span>
            <span class="scene-break-line"></span>
            <span>❧</span>
          </div>
        `;
      }

      return `<p>${paragraph.replace(/\n/g, "<br>")}</p>`;
    })
    .join("");

// Kembalikan elemen pesan digital
digitalMessages.forEach(item => {
  formatted = formatted.replace(item.token, item.html);
});
// Kembalikan elemen flashback
flashbackItems.forEach(item => {
  formatted = formatted.replace(item.token, item.html);
});
  // Kembalikan teks dengan garis vertikal
verticalLineItems.forEach(item => {
  formatted = formatted.replace(item.token, item.html);
});
// HTML ornamen pemisah adegan
const sceneBreakHTML = `
  <div class="scene-break" aria-label="Pemisah adegan">
    <span>☙</span>
    <span class="scene-break-line"></span>
    <span>❧</span>
  </div>
`;

// Bersihkan semua variasi token pemisah adegan
formatted = formatted.replace(
  /<p>\s*(?:SCENEBREAKHTMLTOKENXYZ|SCENEBREAKPLACEHOLDERXYZ|SCENE_BREAK)\s*<\/p>/g,
  sceneBreakHTML
);

formatted = formatted.replace(
  /SCENEBREAKHTMLTOKENXYZ|SCENEBREAKPLACEHOLDERXYZ/g,
  sceneBreakHTML
);
// KEMBALIKAN BLOK RATA TENGAH
centeredBlocks.forEach(item => {
    let content = escapeHTML(item.content.trim());

    // Format italic, bold, dan bold italic
    content = content
        .replace(/\*\*\*([\s\S]+?)\*\*\*/g,
            "<strong><em>$1</em></strong>")
        .replace(/\*\*([\s\S]+?)\*\*/g,
            "<strong>$1</strong>")
        .replace(/\*([^*\n]+)\*/g,
            "<em>$1</em>");

    // Pertahankan Enter dan rapikan spasi
    content = content
        .split("\n")
        .map(line => line.trim())
        .join("<br>");

    // Ganti token di mana pun berada
    formatted = formatted.replaceAll(
        item.token,
        `<div class="centered-story-text">${content}</div>`
    );
});

// Kembalikan spasi manual menjadi spasi HTML
formatted = formatted.replaceAll(
    INDENT_SPACE_TOKEN,
    "&nbsp;"
);

return formatted;
}

function addPage(label, html, number = null, extraClass = "") {
  readingPages.push({ label, html, number, extraClass });
}

// Mengatur panjang teks berdasarkan ukuran layar
function getReaderChunkLimit() {
  const width = window.innerWidth;
  const font = readerFont || 18;

  let limit;

  if (width <= 600) {
    limit = 520;
  } else if (width <= 900) {
    limit = 780;
  } else {
    limit = 1050;
  }

  return Math.max(420, Math.floor(limit * (18 / font)));
}

// Menggabungkan blok center agar tanda / tidak terpisah saat pembagian halaman
function getReaderParagraphs(source) {
  const rawParagraphs = String(source || "")
    .replace(/\r\n?/g, "\n")
    .split(/\n{2,}/)
    .map(paragraph => paragraph.trim())
    .filter(Boolean);

  const paragraphs = [];
  let centerBuffer = null;

  rawParagraphs.forEach(paragraph => {
    if (centerBuffer !== null) {
      if (paragraph === "/") {
        centerBuffer.push("/");
        paragraphs.push(centerBuffer.join("\n\n"));
        centerBuffer = null;
      } else {
        centerBuffer.push(paragraph);
      }
      return;
    }

    if (paragraph === "/") {
      centerBuffer = ["/"];
      return;
    }

    // Blok yang seluruhnya berada dalam satu paragraf (Enter tunggal).
    if (/^\/[\s\S]*\/$/.test(paragraph)) {
      paragraphs.push(paragraph);
      return;
    }

    // Blok yang dimulai dengan slash dan berlanjut ke paragraf berikutnya.
    if (paragraph.startsWith("/\n")) {
      centerBuffer = ["/", paragraph.slice(2)];
      return;
    }

    paragraphs.push(paragraph);
  });

  if (centerBuffer !== null) {
    // Jika tanda penutup belum ada, jangan hilangkan isi tulisan.
    paragraphs.push(centerBuffer.join("\n\n"));
  }

  return paragraphs;
}

// Membagi Chapter berdasarkan tinggi teks yang benar-benar tampil
function splitChapterByHeight(rawText, title) {
 const source = String(rawText || "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n{3,}/g, "\n\n" + SCENE_BREAK_TOKEN + "\n\n")
    .replace(/ {2,}/g, spaces =>
        INDENT_SPACE_TOKEN.repeat(spaces.length)
    )
    .trim();

  if (!source) return [""];

  const measure = document.createElement("div");
  measure.className = "paper-content";

  const mobile = window.innerWidth <= 600;

  const horizontalPadding = mobile
    ? 25
    : Math.min(100, Math.max(25, window.innerWidth * 0.08));

  const topPadding = mobile ? 70 : 75;
  const bottomPadding = mobile ? 80 : 85;

  const availableWidth =
    window.innerWidth - horizontalPadding * 2;

  const availableHeight =
    window.innerHeight - topPadding - bottomPadding;

  Object.assign(measure.style, {
    height: "auto",
    overflow: "visible",
    position: "fixed",
    left: "-10000px",
    top: "0",
    width: availableWidth + "px",
    visibility: "hidden",
    pointerEvents: "none",
    boxSizing: "border-box",
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: readerFont + "px",
    lineHeight: "1.75",
    overflowWrap: "anywhere"
  });

  document.body.appendChild(measure);

  const pages = [];
  let currentBlocks = [];

  function resetMeasure() {
    measure.innerHTML = pages.length === 0
      ? `<h2>${escapeHTML(title)}</h2>`
      : "";
  }

  resetMeasure();

  // Tambahkan teks tanpa membangun ulang isi halaman sebelumnya.
  function tryAdd(block) {
    const holder = document.createElement("div");
    holder.innerHTML = formatText(block);

    const addedNodes = Array.from(holder.childNodes);

    addedNodes.forEach(node => {
      measure.appendChild(node);
    });

    if (
      measure.getBoundingClientRect().height <= availableHeight
    ) {
      return true;
    }

    addedNodes.forEach(node => node.remove());

    return false;
  }

  function finishPage() {
    if (!currentBlocks.length) return;

    pages.push(currentBlocks.join("\n\n"));
    currentBlocks = [];
    resetMeasure();
  }

  function addLongParagraph(paragraph) {
    const sentences = paragraph.match(
      /[^.!?]+[.!?]+["'”’)]*|[^.!?]+$/g
    ) || [paragraph];

    let part = "";

    sentences.forEach(sentence => {
      sentence = sentence.trim();

      const nextPart = part
        ? part + " " + sentence
        : sentence;

      if (tryAdd(nextPart)) {
        part = nextPart;
        return;
      }

      if (part) {
        finishPage();
        part = "";
      }

      if (tryAdd(sentence)) {
        part = sentence;
        return;
      }

      const words = sentence.split(/\s+/);
      let wordPart = "";

      words.forEach(word => {
        const nextWordPart = wordPart
          ? wordPart + " " + word
          : word;

        if (tryAdd(nextWordPart)) {
          wordPart = nextWordPart;
          return;
        }

        if (wordPart) {
          finishPage();
          wordPart = "";
        }

        if (tryAdd(word)) {
          wordPart = word;
        } else {
          // Pertahankan kata yang terlalu panjang agar tidak hilang.
          currentBlocks.push(word);
          finishPage();
        }
      });

      if (wordPart) {
        part = wordPart;
      }
    });

    if (part) {
      currentBlocks.push(part);
    }
  }

  const paragraphs = getReaderParagraphs(source);

  paragraphs.forEach(paragraph => {
    if (tryAdd(paragraph)) {
      currentBlocks.push(paragraph);
      return;
    }

    if (currentBlocks.length) {
      finishPage();
    }

    if (tryAdd(paragraph)) {
      currentBlocks.push(paragraph);
      return;
    }

    addLongParagraph(paragraph);
  });

  if (currentBlocks.length) {
    pages.push(currentBlocks.join("\n\n"));
  }

  measure.remove();

  return pages.length ? pages : [""];
}

// Membuat halaman teks dengan judul hanya di halaman pertama
function addTextPages(
  label,
  title,
  rawText,
  numbered = false,
  customLimit = null
) {
  const isDisclaimer = label === "Disclaimer";

  const chunks = splitIntoPages(
    rawText,
    customLimit || getReaderChunkLimit(),
    isDisclaimer ? 0 : (title ? 90 : 0)
  );

  chunks.forEach((chunk, index) => {
    let pageNumber = null;

    if (numbered) {
      chapterPageNumber++;
      pageNumber = chapterPageNumber;
    }

    const heading = index === 0
      ? `<h2>${escapeHTML(title)}</h2>`
      : "";

    addPage(
      label,
      `${heading}${formatText(chunk)}`,
      pageNumber
    );
  });
}

/* =========================================
   HALLOWEEN COVER ANIMATION
========================================= */

function animateHalloweenCover() {
  const cover = $("frontCover");
  if (!cover) return;

  const oldAnimation = cover.querySelector(".halloween-animation");
  if (oldAnimation) oldAnimation.remove();

  const animation = document.createElement("div");
  animation.className = "halloween-animation";

  // JARING LABA-LABA
  const web = document.createElement("div");
  web.className = "halloween-web";
  web.innerHTML = `
  <svg
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g
      fill="none"
      stroke="rgba(210,195,175,0.45)"
      stroke-width="1"
      stroke-linecap="round"
    >

      <!-- TITIK ASAL DI SUDUT ATAS -->
      <path d="M200 0 L0 0"/>
      <path d="M200 0 L200 200"/>
      <path d="M200 0 L150 200"/>
      <path d="M200 0 L100 200"/>
      <path d="M200 0 L50 200"/>
      <path d="M200 0 L0 150"/>

      <!-- BENANG MELENGKUNG DARI SUDUT -->
      <path d="M170 0 Q190 25 200 50"/>
      <path d="M140 0 Q180 45 200 80"/>
      <path d="M110 0 Q160 65 200 110"/>
      <path d="M80 0 Q140 90 200 140"/>
      <path d="M50 0 Q120 115 200 170"/>
      <path d="M20 0 Q100 140 200 200"/>

    </g>
  </svg>
`;

  animation.appendChild(web);

  // LABA-LABA YANG LEBIH JELAS
  const spider = document.createElement("div");
  spider.className = "halloween-spider";

  spider.innerHTML = `
    <svg viewBox="0 0 100 120" width="70" height="90">
      <!-- Benang laba-laba panjang dari atas cover -->
<line
  x1="50"
  y1="-1000"
  x2="50"
  y2="30"
  stroke="rgba(220,210,195,0.65)"
  stroke-width="1.5"
/>

      <!-- Kaki kiri -->
      <g
        fill="none"
        stroke="#17120f"
        stroke-width="5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M35 45 L12 28 L4 15"/>
        <path d="M35 52 L10 48 L2 38"/>
        <path d="M35 60 L12 70 L4 85"/>
        <path d="M35 68 L18 92 L8 108"/>

        <!-- Kaki kanan -->
        <path d="M65 45 L88 28 L96 15"/>
        <path d="M65 52 L90 48 L98 38"/>
        <path d="M65 60 L88 70 L96 85"/>
        <path d="M65 68 L82 92 L92 108"/>
      </g>

      <!-- Tubuh -->
      <ellipse
        cx="50"
        cy="58"
        rx="17"
        ry="22"
        fill="#17120f"
      />

      <!-- Abdomen -->
      <ellipse
        cx="50"
        cy="83"
        rx="20"
        ry="25"
        fill="#241b16"
      />

      <!-- Detail abdomen -->
      <path
        d="M42 72 Q50 65 58 72
           M40 82 Q50 76 60 82
           M43 92 Q50 87 57 92"
        fill="none"
        stroke="#a34b35"
        stroke-width="2.5"
        opacity="0.9"
      />

      <!-- Mata -->
      <circle cx="44" cy="48" r="3" fill="#d7a13b"/>
      <circle cx="56" cy="48" r="3" fill="#d7a13b"/>
    </svg>
  `;

  animation.appendChild(spider);

  // KELELAWAR DENGAN SILUET YANG LEBIH NATURAL
  const batSVG = `
    <svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg">
      <path
        d="
          M80 28
          L72 18
          L65 8
          L62 25

          L48 12
          L46 32

          L30 22
          L34 40

          L18 35
          L24 52

          L5 48
          L12 62

          L32 70
          L48 58
          L60 65
          L72 55

          L80 62

          L88 55
          L100 65
          L112 58
          L128 70
          L148 62
          L155 48
          L136 52
          L142 35
          L126 40
          L130 22
          L114 32
          L112 12
          L98 25
          L95 8
          L88 18
          Z
        "
        fill="#17120f"
      />

      <!-- Kepala -->
      <ellipse cx="80" cy="35" rx="10" ry="13" fill="#17120f"/>

      <!-- Telinga -->
      <path d="M73 28 L68 12 L77 24 Z" fill="#17120f"/>
      <path d="M87 28 L92 12 L83 24 Z" fill="#17120f"/>

      <!-- Mata -->
      <circle cx="76" cy="35" r="1.5" fill="#d9a44b"/>
      <circle cx="84" cy="35" r="1.5" fill="#d9a44b"/>
    </svg>
  `;

  // TIGA KELELAWAR
  for (let i = 0; i < 3; i++) {
    const bat = document.createElement("div");
    bat.className = `halloween-bat halloween-bat-${i + 1}`;
    bat.innerHTML = batSVG;

    animation.appendChild(bat);
  }

  cover.appendChild(animation);

  requestAnimationFrame(() => {
    animation.classList.add("active");
  });

  setTimeout(() => {
    animation.classList.add("finished");
  }, 8000);
}

/* =========================================
   DEKAT NAMUN JAUH — AUTUMN COVER ANIMATION
========================================= */

function animateDekatCover() {
  const cover = $("frontCover");
  if (!cover) return;

  const oldAnimation = cover.querySelector(".dekat-animation");
  if (oldAnimation) oldAnimation.remove();

  const animation = document.createElement("div");
  animation.className = "dekat-animation";

  // Daun musim gugur campuran
   // DAUN MUSIM GUGUR — RAMAI DAN TERUS BERTERBANGAN
  const leaves = ["🍁", "🍂", "🍁", "🍂", "🍂"];

  for (let i = 0; i < 28; i++) {
    const leaf = leaves[Math.floor(Math.random() * leaves.length)];

    const el = document.createElement("span");
    el.className = "autumn-leaf";
    el.textContent = leaf;

    el.style.setProperty("--size", `${17 + Math.random() * 25}px`);
    el.style.setProperty("--start-y", `${Math.random() * 100}%`);
    el.style.setProperty("--delay", `${Math.random() * -12}s`);
    el.style.setProperty("--duration", `${8 + Math.random() * 9}s`);
    el.style.setProperty("--drift", `${180 + Math.random() * 400}px`);
    el.style.setProperty("--rotation", `${Math.random() * 360}deg`);
    el.style.setProperty("--sway", `${35 + Math.random() * 110}px`);

    animation.appendChild(el);
  }
  // BUTIRAN DEBU HALUS
  for (let i = 0; i < 38; i++) {
    const dust = document.createElement("span");
    dust.className = "dekat-dust";

    dust.style.setProperty("--dust-x", `${Math.random() * 100}%`);
    dust.style.setProperty("--dust-y", `${Math.random() * 100}%`);
    dust.style.setProperty("--dust-size", `${1 + Math.random() * 2}px`);
    dust.style.setProperty("--dust-delay", `${Math.random() * 8}s`);
    dust.style.setProperty("--dust-duration", `${5 + Math.random() * 8}s`);
    dust.style.setProperty("--dust-drift", `${-25 + Math.random() * 50}px`);

    animation.appendChild(dust);
  }
  cover.appendChild(animation);

  requestAnimationFrame(() => {
    animation.classList.add("active");
  });

 
}
function animateAndaiCover() {
  const cover = $("frontCover");
  if (!cover) return;

  const oldAnimation = cover.querySelector(".andai-animation");
  if (oldAnimation) oldAnimation.remove();

  const animation = document.createElement("div");
  animation.className = "andai-animation";

  // Cahaya utama
  const lightRay = document.createElement("div");
  lightRay.className = "andai-light-ray";
  animation.appendChild(lightRay);

  // Pantulan cahaya
  const flare = document.createElement("div");
  flare.className = "andai-lens-flare";
  animation.appendChild(flare);

  // Partikel debu bercahaya
  for (let i = 0; i < 24; i++) {
    const particle = document.createElement("span");
    particle.className = "andai-particle";

    particle.style.setProperty(
      "--particle-x",
      `${Math.random() * 100}%`
    );

    particle.style.setProperty(
      "--particle-y",
      `${Math.random() * 100}%`
    );

    particle.style.setProperty(
      "--particle-size",
      `${2 + Math.random() * 4}px`
    );

    particle.style.setProperty(
      "--particle-delay",
      `${Math.random() * 5}s`
    );

    particle.style.setProperty(
      "--particle-duration",
      `${3 + Math.random() * 5}s`
    );

    animation.appendChild(particle);
  }

  cover.appendChild(animation);

  requestAnimationFrame(() => {
    animation.classList.add("active");
  });

  // Efek cahaya perlahan menghilang
  setTimeout(() => {
    animation.classList.add("finished");
  }, 10000);
}
function animateEurikaCover() {
  const cover = $("frontCover");
  if (!cover) return;

  const oldAnimation = cover.querySelector(".eurika-rain");
  if (oldAnimation) oldAnimation.remove();

  const rain = document.createElement("div");
  rain.className = "eurika-rain";

  // TETES HUJAN
  for (let i = 0; i < 55; i++) {
    const drop = document.createElement("span");
    drop.className = "rain-drop";

    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${0.7 + Math.random() * 1.2}s`;
    drop.style.animationDelay = `${Math.random() * 2}s`;
    drop.style.opacity = `${0.15 + Math.random() * 0.4}`;
    drop.style.height = `${10 + Math.random() * 18}px`;

    rain.appendChild(drop);
  }

  // TETES HUJAN BESAR DI DEPAN KAMERA
  for (let i = 0; i < 8; i++) {
    const drop = document.createElement("span");
    drop.className = "rain-drop rain-drop-large";

    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${1.5 + Math.random() * 2}s`;
    drop.style.animationDelay = `${Math.random() * 4}s`;

    rain.appendChild(drop);
  }

  // EMBUN / KABUT TIPIS
  const mist = document.createElement("div");
  mist.className = "eurika-mist";

  rain.appendChild(mist);
  cover.appendChild(rain);
}
function prepareReader(story) {
  readingPages = [];
  chapterPageNumber = 0;
  
$("bookCoverTitle").textContent = story.title;

// JENIS CERITA PADA SAMPUL
const coverTypeNames = {
    "novel": "A NOVEL",
    "short story": "A SHORT STORY",
    "one shot": "A ONE-SHOT",
    "one-shot": "A ONE-SHOT",
    "oneshot": "A ONE-SHOT"
};

const storyType = (story.type || "Novel")
    .trim()
    .toLowerCase();

$("bookCoverType").textContent =
    coverTypeNames[storyType] ||
    `A ${story.type.toUpperCase()}`;

$("bookCoverSubtitle").innerHTML =
    formatText(story.subtitle || "");
   
// Tema visual sampul berdasarkan cerita
const coverThemes = [
  "theme-andai",
  "theme-eurika",
  "theme-halloween",
  "theme-dekat",
  "theme-tokohutama"
];

$("frontCover").classList.remove(...coverThemes);

// HAPUS SEMUA ANIMASI SAMPUL CERITA SEBELUMNYA
$("frontCover").querySelectorAll(
  ".halloween-animation, .dekat-animation, .andai-animation, .eurika-rain"
).forEach(animation => animation.remove());

// Terapkan tema cerita yang baru
$("frontCover").classList.add(`theme-${story.id}`);
$("frontCover").classList.remove("hidden");
  // ANIMASI KHUSUS SAMPUL THE LAST HALLOWEEN
if (story.id === "halloween") {
  animateHalloweenCover();
}
  // ANIMASI KHUSUS SAMPUL DEKAT NAMUN JAUH
if (story.id === "dekat") {
  animateDekatCover();
}
  if (story.id === "andai") {
  animateAndaiCover();
  }
if (story.id === "eurika") {
  animateEurikaCover();
}
  $("paperPage").classList.add("hidden");
  $("readerNavigation").classList.add("hidden");
// HALAMAN PEMBUKA KOSONG
addPage(
  "Halaman Pembuka",
  "",
  null,
  "story-opening-paper"
);
  addTextPages("Disclaimer", "Disclaimer", story.disclaimer);
// =========================================
// PROLOG — PEMBAGIAN BERDASARKAN TINGGI HALAMAN
// =========================================

if (story.prologue) {
    const prologChunks = splitChapterByHeight(
        story.prologue,
        "Prolog"
    );

    prologChunks.forEach((chunk, index) => {
        const heading = index === 0
            ? `<h2>Prolog</h2>`
            : "";

        addPage(
            "Prolog",
            `${heading}${formatText(chunk)}`
        );
    });
}
// =========================================
// VIDEO PERKENALAN — OPSIONAL + FULLSCREEN
// =========================================

if (story.introVideo) {
  const videoHTML = `
    <div class="character-intro-video">

      <h2>Video Perkenalan</h2>

      <div class="intro-video-wrapper">

        <video
          class="intro-video-player"
          src="${escapeHTML(story.introVideo)}"
          controls
          playsinline
          preload="metadata"
        ></video>

        <button
          type="button"
          class="intro-video-fullscreen"
          aria-label="Tampilkan video fullscreen"
          title="Fullscreen"
        >⛶</button>

      </div>

      ${
        story.introVideoCaption
          ? `<div class="video-caption">
              ${formatText(story.introVideoCaption)}
            </div>`
          : ""
      }

    </div>
  `;

  addPage("Video Perkenalan", videoHTML);
}
// =========================================
// GALERI PERKENALAN TOKOH
// Semua tokoh dalam satu halaman
// =========================================

if (story.characters?.length) {
  let chars = `
    <h2 class="character-gallery-title">
      Pengenalan Tokoh
    </h2>

    <div class="character-gallery">
  `;

  story.characters.forEach((c, index) => {
    chars += `
      <button
        type="button"
        class="character-gallery-card"
        data-character-index="${index}"
        aria-label="Lihat profil ${escapeHTML(c.nickname || c.name)}"
      >
        <div class="character-photo-frame">
          <img
            src="${escapeHTML(c.photo)}"
            alt="${escapeHTML(c.nickname || c.name)}"
            loading="lazy"
            onerror="this.style.visibility='hidden'"
          >
        </div>

        <span class="character-gallery-nickname">
          ${escapeHTML(c.nickname || c.name)}
        </span>
      </button>
    `;
  });

  chars += `</div>`;

  addPage("Perkenalan Tokoh", chars);
}

  (story.chapters || []).forEach(chapter => {
    const title = chapter.title;

    const chunks = splitChapterByHeight(
      chapter.text,
      title
    );

    chunks.forEach((chunk, index) => {
      chapterPageNumber++;

      const heading = index === 0
        ? `<h2>${escapeHTML(title)}</h2>`
        : "";

      addPage(
        title,
        `${heading}${formatText(chunk)}`,
        chapterPageNumber,
        index === 0
          ? "chapter-opening-page"
          : "chapter-continuation-page"
      );
    });
  });

if (story.epilogue) {
  // Epilog dibagi berdasarkan tinggi halaman sebenarnya
  const epilogueChunks = splitChapterByHeight(
    story.epilogue,
    "Epilog"
  );

  epilogueChunks.forEach((chunk, index) => {
    chapterPageNumber++;

    const heading = index === 0
      ? `<h2>Epilog</h2>`
      : "";

    addPage(
      "Epilog",
      `${heading}${formatText(chunk)}`,
      chapterPageNumber
    );
  });
}

// =========================================
// EXTRA PART — OPSIONAL SETELAH EPILOG
// =========================================

if (
  story.extraPart &&
  typeof story.extraPart.text === "string" &&
  story.extraPart.text.trim()
) {
  const extraTitle =
    story.extraPart.title || "Extra Part";

  const extraChunks = splitChapterByHeight(
    story.extraPart.text,
    extraTitle
  );

  extraChunks.forEach((chunk, index) => {
    chapterPageNumber++;

    const heading = index === 0
      ? `<h2>${escapeHTML(extraTitle)}</h2>`
      : "";

    addPage(
      extraTitle,
      `${heading}${formatText(chunk)}`,
      chapterPageNumber,
      index === 0
        ? "chapter-opening-page"
        : "chapter-continuation-page"
    );
  });
}

  
  // SINOPSIS — PEMBAGIAN BERDASARKAN TINGGI HALAMAN
  if (story.synopsis) {
    const synopsisChunks = splitChapterByHeight(
      story.synopsis,
      "Sinopsis"
    );

    synopsisChunks.forEach((chunk, index) => {
      const heading = index === 0
        ? `<h2>Sinopsis</h2>`
        : "";

      addPage(
        "Sinopsis",
        `${heading}${formatText(chunk)}`
      );
    });
  }


addPage(
  "Sampul Belakang",
  `
    <div class="back-cover-image-container">
      <div class="back-cover-frame">
        <img
          class="back-cover-image"
          src="${escapeHTML(story.cover)}"
          alt="Sampul belakang ${escapeHTML(story.title)}"
        >
      </div>
    </div>
  `
);
  currentPage = 0;
  lastRenderedPage = 0;
}
// =========================================
// POPUP DETAIL TOKOH — FLIP & SHINE
// =========================================

function openCharacterPopup(index) {
  const character = selectedStory?.characters?.[index];

  if (!character) return;

  let popup = $("characterDetailPopup");

  // Buat popup jika belum tersedia
  if (!popup) {
    popup = document.createElement("div");
    popup.id = "characterDetailPopup";
    popup.className = "character-detail-popup";

    document.body.appendChild(popup);

    popup.addEventListener("click", event => {
      if (
        event.target === popup ||
        event.target.closest("[data-character-close]")
      ) {
        popup.classList.remove("open");
      }
    });
  }

  popup.innerHTML = `
    <div class="character-popup-backdrop"
         data-character-close></div>

    <section class="character-popup-card">

      <button
        type="button"
        class="character-popup-close"
        data-character-close
        aria-label="Tutup"
      >×</button>

      <div class="character-popup-photo">
        <div class="character-photo-frame">
          <img
            src="${escapeHTML(character.photo)}"
            alt="${escapeHTML(character.name)}"
          >
        </div>
      </div>

      <div class="character-popup-info">

        <span class="character-popup-label">
          CHARACTER PROFILE
        </span>

        <h2>${escapeHTML(character.name)}</h2>

        <div class="character-popup-nickname">
          ${escapeHTML(character.nickname || character.name)}
        </div>

        <div class="character-popup-description">
          ${formatText(character.description || "Belum ada deskripsi tokoh.")}
        </div>

      </div>
    </section>
  `;

  popup.classList.add("open");
}


// =========================================
// KONTROL FULLSCREEN VIDEO — PERBAIKAN
// =========================================

document.addEventListener("click", async function(event) {

  const button = event.target.closest(".intro-video-fullscreen");
  if (!button) return;

  event.preventDefault();
  event.stopPropagation();

  const wrapper = button.closest(".intro-video-wrapper");
  const video = wrapper?.querySelector(".intro-video-player");

  if (!video) return;

  try {

    // Android/iOS yang mendukung fullscreen native video
    if (typeof video.webkitEnterFullscreen === "function") {
      video.webkitEnterFullscreen();
      return;
    }

    // Coba fullscreen langsung pada video
    if (typeof video.requestFullscreen === "function") {
      await video.requestFullscreen();
      return;
    }

    // Alternatif fullscreen pada pembungkus video
    if (typeof wrapper.requestFullscreen === "function") {
      await wrapper.requestFullscreen();
      return;
    }

    alert("Browser ini belum mendukung fullscreen video.");

  } catch (error) {
    console.error("Gagal membuka fullscreen:", error);
    alert("Fullscreen dibatasi oleh browser preview. Coba buka website melalui browser Chrome.");
  }

}, true);

// Klik foto untuk membuka popup
$("paperContent").addEventListener("click", event => {
  const card = event.target.closest(
    ".character-gallery-card"
  );

  if (!card) return;

  const index = Number(card.dataset.characterIndex);

  openCharacterPopup(index);
});

// Tutup popup dengan tombol Escape
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    $("characterDetailPopup")?.classList.remove("open");
  }
});
// Membagi teks menjadi halaman yang lebih seimbang
function splitIntoPages(text, maxChars, titleSpace = 0) {
  const source = String(text || "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n{3,}/g, "\n\n" + SCENE_BREAK_TOKEN + "\n\n")
    .replace(/ {2,}/g, spaces =>
        INDENT_SPACE_TOKEN.repeat(spaces.length)
    )
    .trim();

  if (!source) return [""];

  // Pecah berdasarkan paragraf
  const paragraphs = getReaderParagraphs(source);

  const blocks = [];

  // Pecah paragraf yang terlalu panjang
  paragraphs.forEach(paragraph => {
    if (paragraph.length <= maxChars) {
      blocks.push(paragraph);
      return;
    }

    const sentences = paragraph.match(
      /[^.!?]+[.!?]+["'”’)]*|[^.!?]+$/g
        ) || [paragraph];

    let part = "";

    sentences.forEach(sentence => {
      sentence = sentence.trim();

      if (sentence.length > maxChars) {
        if (part) {
          blocks.push(part);
          part = "";
        }

        const words = sentence.split(/\s+/);
        let wordPart = "";

        words.forEach(word => {
          const candidate = wordPart
            ? wordPart + " " + word
            : word;

          if (candidate.length > maxChars && wordPart) {
            blocks.push(wordPart);
            wordPart = word;
          } else {
            wordPart = candidate;
          }
        });

        if (wordPart) blocks.push(wordPart);
        return;
      }

      const candidate = part
        ? part + " " + sentence
        : sentence;

      if (candidate.length > maxChars && part) {
        blocks.push(part);
        part = sentence;
      } else {
        part = candidate;
      }
    });

    if (part) blocks.push(part);
  });

  // Hitung panjang keseluruhan teks
  const totalLength = blocks.reduce(
    (sum, block) => sum + block.length + 2,
    0
  );

  // Tentukan jumlah halaman
  const pageCount = Math.max(
    1,
    Math.ceil(totalLength / maxChars)
  );

  // Target isi setiap halaman
  const baseTarget = totalLength / pageCount;

  const pages = [];
  let blockIndex = 0;

  // Bagikan isi ke setiap halaman
  for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
    const remainingPages = pageCount - pageIndex;
    const remainingBlocks = blocks.length - blockIndex;

    const target = pageIndex === 0
      ? Math.max(180, baseTarget - titleSpace)
      : baseTarget +
        titleSpace / Math.max(1, pageCount - 1);

    let pageBlocks = [];
    let pageLength = 0;

    while (blockIndex < blocks.length) {
      const block = blocks[blockIndex];
      const extra = pageBlocks.length ? 2 : 0;
      const nextLength = pageLength + extra + block.length;

      const blocksAfterThis = blocks.length - blockIndex - 1;

      // Sisakan blok yang cukup untuk halaman berikutnya
      const mustSaveBlocks =
        remainingPages > 1 &&
        blocksAfterThis < remainingPages - 1;

      if (mustSaveBlocks && pageBlocks.length) {
        break;
      }

      // Periksa apakah memasukkan blok berikutnya
      // membuat halaman lebih jauh dari target.
      if (
        pageBlocks.length &&
        nextLength > target &&
        Math.abs(pageLength - target) <=
        Math.abs(nextLength - target)
      ) {
        break;
      }

      pageBlocks.push(block);
      pageLength = nextLength;
      blockIndex++;

      if (
        pageLength >= target &&
        blocks.length - blockIndex >= remainingPages - 1
      ) {
        break;
      }
    }

    if (pageBlocks.length) {
      pages.push(pageBlocks.join("\n\n"));
    }
  }

  // Gabungkan sisa teks jika masih ada
  if (blockIndex < blocks.length) {
    const remaining = blocks.slice(blockIndex).join("\n\n");

    if (pages.length) {
      pages[pages.length - 1] += "\n\n" + remaining;
    } else {
      pages.push(remaining);
    }
  }

  return pages;
}

function toRoman(num) {
  const vals = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
  ];

  let out = "";

  for (const [v, s] of vals) {
    while (num >= v) {
      out += s;
      num -= v;
    }
  }

  return out;
}

// =====================================
// SISTEM MEMBUKA BUKU DAN PANEL KONTROL
// =====================================

// Menampilkan panel pembaca
function showReaderControls() {
  $("readerPage").classList.add("controls-visible");
}

// Menyembunyikan panel pembaca
function hideReaderControls() {
  $("readerPage").classList.remove("controls-visible");
}

// Mengubah kondisi panel
function toggleReaderControls() {
  $("readerPage").classList.toggle("controls-visible");
}

// Membuka lembar pertama
function openBook() {
  $("frontCover").classList.add("hidden");
  $("paperPage").classList.remove("hidden");
  $("readerNavigation").classList.remove("hidden");

  renderCurrentPage();
  playPageFlipSound();
  showReaderControls();
}

$("openBookBtn").addEventListener("click", openBook);

// Ketuk area buku untuk menyembunyikan atau menampilkan semua panel
$("readerPage").addEventListener("pointerdown", (event) => {
  // Jangan toggle ketika tombol panel disentuh
  if (event.target.closest(".reader-toolbar, .reader-navigation")) {
    return;
  }

  toggleReaderControls();
});

// MOTIF KERTAS PEMBUKA CHAPTER
// Tambahkan cerita baru di sini jika diperlukan.
const CHAPTER_ORNAMENTS = {
  andai: "assets/ornaments/andai.png",
  eurika: "assets/ornaments/eurika.png",
  halloween: "assets/ornaments/halloween.png",
  dekat: "assets/ornaments/dekat.png",
  tokohutama: "assets/ornaments/tokohutama.png"
};
// MOTIF KERTAS HALAMAN PEMBUKA SETIAP CERITA
const STORY_PAPERS = {
  andai: "assets/paper/andai-paper.jpg",
  eurika: "assets/paper/eurika-paper.jpg",
  halloween: "assets/paper/halloween-paper.jpg",
  dekat: "assets/paper/dekat-paper.jpg",
  tokohutama: "assets/paper/tokohutama-paper.jpg"
};

// Gambar halaman pembuka saat Night Mode
const STORY_PAPERS_NIGHT = {
  eurika: "assets/cover/eurikamilikkita.jpg",
  andai: "assets/cover/andaikaubukanidola.jpg",
  halloween: "assets/cover/halloween.jpg",
  dekat: "assets/cover/dekat.jpg",
  tokohutama: "assets/cover/tokohutama.jpg"
  
};
function renderCurrentPage() {
  const page = readingPages[currentPage];
  if (!page) return;

  // Aktifkan mode fullscreen khusus sampul belakang
  $("paperPage").classList.toggle(
    "back-cover-active",
    page.label === "Sampul Belakang"
  );
// Tema sampul belakang mengikuti cerita aktif
const backCoverThemes = [
  "theme-andai",
  "theme-eurika",
  "theme-halloween",
  "theme-dekat",
  "theme-tokohutama"
];

$("paperPage").classList.remove(...backCoverThemes);

if (page.label === "Sampul Belakang") {
  $("paperPage").classList.add(`theme-${selectedStory.id}`);
}
  // Tampilkan isi halaman
  const paperContent = $("paperContent");

  paperContent.classList.toggle(
    "disclaimer-active",
    page.label === "Disclaimer"
  );

  paperContent.innerHTML = page.html;

// MOTIF KERTAS HALAMAN PEMBUKA
const isStoryOpeningPaper =
  page.extraClass === "story-opening-paper";

paperContent.classList.toggle(
  "story-opening-paper",
  isStoryOpeningPaper
);

if (isStoryOpeningPaper) {
  const storyId = selectedStory.id;

  const paperImage = STORY_PAPERS[storyId];
  const nightImage = STORY_PAPERS_NIGHT[storyId];

  if (paperImage) {
    paperContent.style.setProperty(
      "--story-paper-image",
      `url("${paperImage}")`
    );
  }

  if (nightImage) {
    paperContent.style.setProperty(
      "--story-paper-night-image",
      `url("${nightImage}")`
    );
  } else {
    paperContent.style.removeProperty(
      "--story-paper-night-image"
    );
  }

} else {
  paperContent.style.removeProperty("--story-paper-image");
  paperContent.style.removeProperty("--story-paper-night-image");
}
  
// PEMBERITAHUAN HALAMAN TOKOH
if (page.label === "Perkenalan Tokoh") {
  const notice = document.createElement("div");

  notice.className = "character-guide-notice";
  notice.innerHTML = `
    <span class="guide-notice-icon">✦</span>
    <strong>CHARACTER GUIDE</strong>
    <p>
      Ketuk foto karakter untuk melihat profil lengkap
      dan deskripsinya.
    </p>
    <small>Selamat mengenal setiap tokoh!</small>
  `;

  paperContent.appendChild(notice);

  setTimeout(() => {
    notice.classList.add("hide");
    setTimeout(() => notice.remove(), 500);
  }, 4500);
}
  // =====================================
  // SISTEM KERTAS KHUSUS CHAPTER
  // =====================================

  const paperPage = $("paperPage");

  // Deteksi jenis halaman Chapter
  const isChapterOpening =
    page.extraClass === "chapter-opening-page";

  const isChapterContinuation =
    page.extraClass === "chapter-continuation-page";

  // Aktifkan class sesuai jenis halaman
  paperPage.classList.toggle(
    "chapter-opening-active",
    isChapterOpening
  );

  paperPage.classList.toggle(
    "chapter-continuation-active",
    isChapterContinuation
  );

  // Ambil motif berdasarkan ID cerita
  if (isChapterOpening) {
    const ornament = CHAPTER_ORNAMENTS[selectedStory.id];

    if (ornament) {
      paperPage.style.setProperty(
        "--chapter-ornament-image",
        `url("${ornament}")`
      );
    } else {
      paperPage.style.removeProperty(
        "--chapter-ornament-image"
      );
    }
  } else {
    paperPage.style.removeProperty(
      "--chapter-ornament-image"
    );
  }

  // Tentukan arah animasi
  const slideDirection = currentPage >= lastRenderedPage ? 1 : -1;

  // Jalankan animasi slide
  paperContent.style.setProperty(
    "--slide-from",
    slideDirection > 0 ? "35px" : "-35px"
  );

  paperContent.classList.remove("page-slide-in");
  void paperContent.offsetWidth;
  paperContent.classList.add("page-slide-in");

  // Simpan posisi halaman
  lastRenderedPage = currentPage;

  $("paperContent").style.setProperty(
    "--reader-size",
    readerFont + "px"
  );

  // Tampilkan nomor halaman jika halaman memiliki nomor
  $("pageNumber").textContent =
    page.number !== null && page.number !== undefined
      ? page.number
      : "";

  // Hitung jumlah halaman yang memiliki nomor
  const numberedPages = readingPages.filter(
    item => item.number !== null && item.number !== undefined
  );

  $("pageTotal").textContent = `/ ${numberedPages.length}`;

  // Tampilkan nomor halaman saat ini pada kolom pencarian
  $("pageSearch").value =
    page.number !== null && page.number !== undefined
      ? page.number
      : "";

  $("prevPage").disabled = currentPage === 0;
  $("nextPage").disabled = currentPage === readingPages.length - 1;

  $("prevPage").style.opacity = currentPage === 0 ? ".3" : "1";
  $("nextPage").style.opacity =
    currentPage === readingPages.length - 1 ? ".3" : "1";
// Simpan posisi membaca secara otomatis
saveReadingProgress();
}

// Navigasi halaman dengan swipe
let touchStartX = 0;
let touchStartY = 0;

// SWIPE SAMPUL DEPAN UNTUK MEMBUKA BUKU
let coverStartX = 0;
let coverStartY = 0;

$("frontCover").addEventListener("touchstart", (event) => {
  coverStartX = event.changedTouches[0].screenX;
  coverStartY = event.changedTouches[0].screenY;
}, { passive: true });

$("frontCover").addEventListener("touchend", (event) => {
  const endX = event.changedTouches[0].screenX;
  const endY = event.changedTouches[0].screenY;

  const differenceX = endX - coverStartX;
  const differenceY = endY - coverStartY;

  // Abaikan gerakan vertikal atau sentuhan pendek
  if (
    differenceX > -60 ||
    Math.abs(differenceX) < Math.abs(differenceY)
  ) {
    return;
  }

  // Swipe kanan ke kiri = buka buku
  openBook();
}, { passive: true });

$("paperContent").addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
  touchStartY = event.changedTouches[0].screenY;
}, { passive: true });

$("paperContent").addEventListener("touchend", (event) => {
  const touchEndX = event.changedTouches[0].screenX;
  const touchEndY = event.changedTouches[0].screenY;

  const differenceX = touchEndX - touchStartX;
  const differenceY = touchEndY - touchStartY;

  // Abaikan gerakan vertikal
  if (
    Math.abs(differenceX) < 60 ||
    Math.abs(differenceX) < Math.abs(differenceY)
  ) {
    return;
  }

  // Geser ke kiri = halaman berikutnya
  if (differenceX < 0) {
    if (currentPage < readingPages.length - 1) {
      currentPage++;
      renderCurrentPage();
      playPageFlipSound();
    }
  } else {
    // Geser ke kanan = halaman sebelumnya
    if (currentPage > 0) {
      currentPage--;
      renderCurrentPage();
      playPageFlipSound();
    } else {
      // Jika berada di halaman pertama,
      // tutup buku kembali ke sampul depan
      $("paperPage").classList.add("hidden");
      $("readerNavigation").classList.add("hidden");
      $("frontCover").classList.remove("hidden");

      hideReaderControls();
      playPageFlipSound();
    }
  }
}, { passive: true });

// HALAMAN SEBELUMNYA
$("prevPage").addEventListener("click", () => {
  if (currentPage > 0) {
    currentPage--;

    renderCurrentPage();
    playPageFlipSound();
    showReaderControls();
  }
});

// HALAMAN BERIKUTNYA
$("nextPage").addEventListener("click", () => {
  if (currentPage < readingPages.length - 1) {
    currentPage++;

    renderCurrentPage();
    playPageFlipSound();
    showReaderControls();
  }
});

// PENCARIAN LANGSUNG NOMOR HALAMAN
$("pageSearch").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;

  const targetNumber = Number($("pageSearch").value);

  if (!Number.isInteger(targetNumber) || targetNumber < 1) {
    return;
  }

  const targetIndex = readingPages.findIndex(
    page => page.number === targetNumber
  );

  if (targetIndex === -1) {
    $("pageSearch").value = "";
    alert("Nomor halaman tidak ditemukan.");
    return;
  }

  currentPage = targetIndex;

  renderCurrentPage();
  playPageFlipSound();
  showReaderControls();

  $("pageSearch").blur();
});

$("fontDown").addEventListener("click", () => {
  readerFont = Math.max(14, readerFont - 1);

  $("paperContent").style.setProperty(
    "--reader-size",
    readerFont + "px"
  );
});

$("fontUp").addEventListener("click", () => {
  readerFont = Math.min(26, readerFont + 1);

  $("paperContent").style.setProperty(
    "--reader-size",
    readerFont + "px"
  );
});

$("backToLibrary").addEventListener("click", () => {
  showScreen("libraryPage");
});

$("exitReader").addEventListener("click", () => {
  showScreen("libraryPage");
});

// Navigasi keyboard untuk kenyamanan membaca.
document.addEventListener("keydown", e => {
  if (
    !$("readerPage").classList.contains("active") ||
    $("paperPage").classList.contains("hidden")
  ) {
    return;
  }

  if (e.key === "ArrowRight") $("nextPage").click();
  if (e.key === "ArrowLeft") $("prevPage").click();
  if (e.key === "Escape") showScreen("libraryPage");
});

renderLibrary();

/* CATATAN FITUR SOSIAL:
   Vote dan komentar yang benar-benar bisa dilihat SEMUA pengunjung
   membutuhkan backend/database (misalnya Firebase atau Supabase).
*/
// MUSIK KHUSUS HALAMAN SAMBUTAN
$("welcomePage").addEventListener("click", () => {

  // Hanya aktif ketika berada di halaman sambutan
  if (!$("welcomePage").classList.contains("active")) {
    return;
  }

  // Jangan mulai ulang jika sudah diputar
  if (!welcomeMusic.paused) {
    return;
  }

  welcomeMusic.volume = 0.7;

  welcomeMusic.play().catch(error => {
    console.log("Musik sambutan gagal diputar:", error);
  });

});
// PASTIKAN VIDEO SAMBUTAN SEGERA DIPUTAR
const welcomeVideo = document.querySelector(
  "#welcomePage .welcome-characters"
);

if (welcomeVideo) {
  welcomeVideo.muted = true;
  welcomeVideo.autoplay = true;
  welcomeVideo.playsInline = true;
  welcomeVideo.preload = "auto";

  welcomeVideo.load();

  welcomeVideo.play().catch(error => {
    console.log("Video sambutan menunggu browser:", error);
  });
}
