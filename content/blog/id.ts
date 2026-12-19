import type { BlogArticle } from "@/lib/blog/types";

// Indonesian: all 12 guides. Links to other guides use "/blog/@<id>" (see lib/blog/index.ts).
const posts: BlogArticle[] = [
  {
    id: "dissertation-structure",
    slug: "struktur-skripsi-tesis",
    title: "Struktur skripsi dan tesis: panduan bab demi bab",
    description:
      "Penjelasan struktur standar skripsi, tesis, dan disertasi bab demi bab, lengkap dengan jumlah kata yang umum dan apa yang dinilai penguji di setiap bagian.",
    body: `
Sebagian besar skripsi, tesis, dan disertasi mengikuti struktur dasar yang sama, baik untuk S1, S2, maupun S3. Mengetahui isi setiap bab dan perkiraan panjangnya membuat seluruh proyek lebih mudah direncanakan. Selalu periksa pedoman penulisan jurusan Anda terlebih dahulu: jika berbeda dengan panduan ini, ikuti pedoman jurusan.

## Struktur standar

Karya tulis empiris yang umum terdiri dari bagian-bagian berikut, dengan urutan ini:

1. Halaman judul
2. Abstrak
3. Kata pengantar (opsional)
4. Daftar isi, daftar gambar dan tabel
5. Pendahuluan
6. Tinjauan pustaka
7. Metodologi
8. Hasil
9. Pembahasan
10. Kesimpulan
11. Daftar pustaka
12. Lampiran

Karya di bidang humaniora sering mengganti bab metodologi, hasil, dan pembahasan dengan bab-bab tematik yang masing-masing mengembangkan satu bagian argumen. Pendahuluan, kesimpulan, dan daftar pustaka tetap sama.

## Abstrak

Abstrak adalah ringkasan seluruh karya dalam 150 hingga 300 kata. Isinya: pertanyaan penelitian, cara Anda menelitinya, temuan utama, dan maknanya. Tulis abstrak paling akhir, ketika Anda sudah tahu persis apa yang ditemukan.

## Pendahuluan (sekitar 10% dari jumlah kata)

Pendahuluan memberi tahu pembaca apa yang Anda teliti dan mengapa penting. Biasanya mencakup:

- latar belakang dan konteks topik
- masalah penelitian atau celah penelitian
- tujuan serta pertanyaan penelitian atau hipotesis
- signifikansi penelitian
- garis besar singkat bab-bab berikutnya

> **Tips:** akhiri pendahuluan dengan satu kalimat untuk setiap bab. Penguji memakai "peta jalan" ini untuk memeriksa apakah karya Anda memenuhi janjinya.

## Tinjauan pustaka (sekitar 20–30%)

Tinjauan pustaka menunjukkan apa yang sudah diketahui dan di mana posisi penelitian Anda. Tinjauan yang kuat disusun per tema atau perdebatan, bukan daftar ringkasan, dan diakhiri dengan celah yang akan diisi penelitian Anda. Panduan kami [cara menulis tinjauan pustaka](/blog/@literature-review) menjelaskannya langkah demi langkah.

## Metodologi (sekitar 10–15%)

Metodologi menjelaskan bagaimana Anda menjawab pertanyaan penelitian dan mengapa pendekatan itu tepat. Uraikan desain penelitian (kualitatif, kuantitatif, atau campuran), partisipan atau sumber dan cara memilihnya, pengumpulan data, analisis data, serta pertimbangan etika. Berikan alasan untuk setiap pilihan dan akui keterbatasannya, agar penguji dapat menilai seberapa andal hasil Anda.

## Hasil (sekitar 15–20%)

Sajikan temuan Anda tanpa menafsirkannya dulu. Gunakan tabel dan gambar jika membuat data lebih jelas, dan rujuk masing-masing di dalam teks. Pada penelitian kualitatif, bab ini sering disusun per tema dengan kutipan sebagai bukti.

## Pembahasan (sekitar 15–20%)

Pembahasan menafsirkan hasil Anda. Jelaskan maknanya, bandingkan dengan studi dalam tinjauan pustaka, apa yang mengejutkan dan mengapa, serta apa keterbatasan penelitian Anda. Di sinilah nilai tertinggi biasanya diraih atau hilang, karena bab ini menunjukkan apakah Anda mampu berpikir kritis tentang karya sendiri.

## Kesimpulan (sekitar 5–10%)

Kesimpulan menjawab pertanyaan penelitian secara langsung dan merangkum temuan utama. Lalu jelaskan kontribusi penelitian Anda dan berikan saran praktis atau saran untuk penelitian berikutnya. Jangan memasukkan data baru di sini.

## Daftar pustaka dan lampiran

Cantumkan semua sumber yang Anda kutip dengan gaya sitasi yang diminta jurusan (lihat panduan kami tentang [APA, Harvard, MLA, dan Chicago](/blog/@citation-styles)). Lampiran berisi materi yang mendukung karya Anda tetapi akan mengganggu teks utama: kuesioner, pedoman wawancara, formulir persetujuan, data mentah, atau tabel tambahan.

## Seberapa panjang setiap bab?

Untuk tesis S2 berbahasa Inggris sepanjang 10.000 kata, pembagian yang umum adalah:

- Pendahuluan: 1.000 kata
- Tinjauan pustaka: 2.500 kata
- Metodologi: 1.500 kata
- Hasil: 2.000 kata
- Pembahasan: 2.000 kata
- Kesimpulan: 1.000 kata

Abstrak, daftar pustaka, dan lampiran biasanya tidak dihitung dalam batas kata, tetapi periksa pedoman Anda.

## Kesalahan umum yang perlu dihindari

- Tinjauan pustaka yang menjelaskan studi satu per satu alih-alih membandingkannya.
- Mencampur hasil dan penafsiran dalam satu bab (kecuali jurusan meminta bab gabungan).
- Kesimpulan yang tidak benar-benar menjawab pertanyaan penelitian.
- Menunda abstrak dan pendahuluan sampai malam terakhir, padahal keduanya yang pertama dibaca penguji.

Jika Anda butuh bantuan untuk satu bab atau seluruh karya, penulis kami bergelar S2 dan S3 di bidang Anda. Lihat cara kerja [layanan penulisan disertasi](/services/dissertation) kami.
`,
  },
  {
    id: "literature-review",
    slug: "cara-menulis-tinjauan-pustaka",
    title: "Cara menulis tinjauan pustaka dalam 6 langkah",
    description:
      "Panduan langkah demi langkah menulis tinjauan pustaka: mencari sumber, mengelompokkan per tema, menulis secara kritis, dan menunjukkan celah penelitian.",
    body: `
Tinjauan pustaka adalah ringkasan kritis atas penelitian yang sudah ada tentang topik Anda. Bisa berupa tugas tersendiri atau satu bab dalam skripsi, tesis, atau disertasi. Tugasnya bukan mendaftar semua yang Anda baca, melainkan menunjukkan apa yang sudah diketahui, apa yang diperdebatkan, dan apa yang masih kurang, sehingga penelitian Anda punya tempat yang jelas.

## Ciri tinjauan pustaka yang baik

Tinjauan pustaka yang kuat:

- memetakan teori, temuan, dan perdebatan utama tentang topik
- membandingkan dan menilai studi, bukan meringkasnya satu per satu
- mengidentifikasi celah, kontradiksi, atau kelemahan dalam penelitian
- menjelaskan bagaimana penelitian Anda akan mengisi celah tersebut

## Langkah 1: Tentukan cakupan

Mulailah dari pertanyaan penelitian dan putuskan apa yang harus dicakup. Tetapkan batas yang jelas: tahun berapa, negara atau kelompok mana, jenis studi apa. Cakupan yang sempit dan jelas menghasilkan tinjauan yang lebih tajam daripada mencoba mencakup semuanya.

## Langkah 2: Cari sumber secara sistematis

Gunakan basis data akademik, bukan mesin pencari umum. Titik awal yang baik antara lain Google Scholar, katalog perpustakaan kampus, dan basis data bidang seperti PubMed (kesehatan), PsycINFO (psikologi), ERIC (pendidikan), Scopus, atau Web of Science; untuk sumber Indonesia, Garuda dan SINTA. Catat kata kunci pencarian dan gabungkan dengan AND, OR, dan NOT. Periksa daftar pustaka artikel yang paling relevan untuk menemukan sumber lain.

> **Tips:** buat tabel sederhana berisi penulis, tahun, tujuan, metode, temuan utama, dan keterbatasan untuk setiap sumber. Ini akan menghemat banyak waktu saat mulai menulis.

## Langkah 3: Nilai sumber yang ditemukan

Tidak semua sumber sama bobotnya. Utamakan artikel jurnal bereputasi yang melalui peer-review dan buku akademik, periksa seberapa baru setiap studi, dan perhatikan ukuran sampel serta metodenya. Catat keterbatasannya: di sanalah celah penelitian sering muncul.

## Langkah 4: Identifikasi tema, perdebatan, dan celah

Baca catatan Anda dan kelompokkan studinya. Cari:

- **tema** yang muncul di banyak studi
- **perdebatan** ketika para peneliti tidak sepakat
- **tren** dalam cara topik diteliti dari waktu ke waktu
- **celah**: kelompok, konteks, atau pertanyaan yang belum cukup diteliti

## Langkah 5: Pilih struktur

Ada tiga cara umum menyusun tinjauan pustaka:

- **Tematik:** satu bagian per tema atau perdebatan. Paling umum dan biasanya pilihan terbaik.
- **Kronologis:** bagaimana penelitian tentang topik berkembang dari waktu ke waktu.
- **Metodologis:** mengelompokkan studi berdasarkan metode yang digunakan.

Apa pun pilihannya, sertakan pengantar singkat yang menyebutkan cakupan dan penutup yang merangkum celahnya.

## Langkah 6: Menulis secara kritis, bukan deskriptif

Perbedaan antara nilai pas-pasan dan nilai tinggi adalah tulisan yang kritis. Bandingkan kalimat deskriptif ini:

*Smith (2019) menemukan bahwa kerja jarak jauh meningkatkan produktivitas.*

dengan kalimat kritis:

*Meskipun Smith (2019) melaporkan produktivitas yang lebih tinggi pada pekerja jarak jauh, studi itu bergantung pada data laporan diri dari satu perusahaan, dan penelitian selanjutnya yang memakai ukuran objektif menemukan hasil yang beragam (Lee dan Park, 2022).*

Kalimat kedua menilai bukti, menghubungkan dua studi, dan mengarah ke sebuah celah. Usahakan sebagian besar paragraf Anda bekerja seperti ini.

## Tinjauan sistematis atau naratif?

**Tinjauan naratif** memberi gambaran tematik yang luas tentang penelitian dan merupakan pilihan biasa untuk esai dan bab skripsi. **Tinjauan sistematis** mengikuti strategi pencarian dan kriteria inklusi yang ditetapkan sebelumnya, sering dilaporkan dengan diagram alir PRISMA, dan umum di ilmu kesehatan. Periksa mana yang diminta tugas Anda. Selengkapnya ada di panduan [tinjauan pustaka vs tinjauan sistematis](/blog/@systematic-review).

## Seberapa panjang tinjauan pustaka?

Dalam skripsi atau tesis, tinjauan pustaka biasanya 20 hingga 30% dari total kata: sekitar 2.000 hingga 3.000 kata untuk tesis S2 berbahasa Inggris sepanjang 10.000 kata. Panjang tinjauan mandiri sangat bervariasi, jadi ikuti instruksi tugas.

## Daftar periksa sebelum mengumpulkan

- Apakah setiap bagian terhubung dengan pertanyaan penelitian?
- Apakah Anda membandingkan dan menilai studi, bukan sekadar meringkas?
- Apakah celah penelitian dinyatakan dengan jelas di akhir?
- Apakah semua sumber dikutip dengan benar sesuai gaya yang diminta?

Jika ingin pakar menulis atau memperbaiki tinjauan Anda, [layanan penulisan tinjauan pustaka](/services/literature-review) kami dikerjakan oleh penulis bergelar S2 dan S3. Untuk melihat posisi tinjauan dalam gambaran besar, baca [struktur skripsi dan tesis](/blog/@dissertation-structure).
`,
  },
  {
    id: "citation-styles",
    slug: "gaya-sitasi-apa-harvard-mla-chicago",
    title: "APA, Harvard, MLA, atau Chicago? Penjelasan gaya sitasi",
    description:
      "Perbandingan gaya sitasi utama, dengan contoh sitasi dalam teks dan daftar pustaka untuk APA 7, Harvard, MLA 9, dan Chicago, serta bidang yang memakainya.",
    body: `
Gaya sitasi adalah seperangkat aturan untuk menunjukkan asal informasi Anda: cara mengutip sumber dalam teks dan cara mencantumkannya di daftar pustaka. Menggunakan gaya yang tepat secara konsisten adalah cara mudah mendapat nilai, dan salah menggunakannya adalah cara mudah kehilangan nilai. Jurusan atau jurnal yang menentukan gaya, jadi selalu periksa instruksi tugas Anda terlebih dahulu.

## Sekilas gaya sitasi utama

- **APA (edisi ke-7):** psikologi, pendidikan, keperawatan, bisnis, dan ilmu sosial. Juga sangat umum di kampus-kampus Indonesia.
- **Harvard:** banyak dipakai di Inggris dan Australia di berbagai bidang. Tidak ada satu versi resmi, jadi ikuti panduan kampus Anda.
- **MLA (edisi ke-9):** sastra, bahasa, dan humaniora.
- **Chicago:** sejarah dan sebagian humaniora (catatan kaki dan bibliografi), atau sains dan ilmu sosial (penulis-tahun).
- **Vancouver:** kedokteran dan ilmu kesehatan, dengan referensi bernomor.
- **IEEE:** teknik dan ilmu komputer, juga bernomor.
- **OSCOLA:** hukum di Inggris, dengan catatan kaki.

## APA edisi ke-7

APA menggunakan nama belakang penulis dan tahun di dalam teks.

- Dalam teks: (Smith, 2020) atau Smith (2020) berpendapat bahwa...
- Kutipan langsung: (Smith, 2020, hlm. 45)
- Buku: Smith, J. (2020). *Title of the book*. Publisher.
- Artikel jurnal: Smith, J., & Lee, K. (2021). Title of the article. *Journal Name, 12*(3), 45–60. https://doi.org/...

## Harvard

Harvard juga gaya penulis-tahun, tetapi tanda bacanya berbeda antarkampus.

- Dalam teks: (Smith 2020) atau (Smith 2020, p. 45)
- Buku: Smith, J. (2020) *Title of the book*. London: Publisher.
- Artikel jurnal: Smith, J. and Lee, K. (2021) 'Title of the article', *Journal Name*, 12(3), pp. 45–60.

## MLA edisi ke-9

MLA menggunakan nama belakang penulis dan nomor halaman, tanpa tahun.

- Dalam teks: (Smith 45)
- Buku: Smith, John. *Title of the Book*. Publisher, 2020.
- Artikel jurnal: Smith, John, and Kim Lee. "Title of the Article." *Journal Name*, vol. 12, no. 3, 2021, pp. 45–60.

Daftar sumbernya disebut "Works Cited".

## Chicago

Chicago punya dua sistem. Dalam sistem **catatan kaki dan bibliografi**, sumber dikutip dalam catatan kaki bernomor:

- Catatan kaki: 1. John Smith, *Title of the Book* (London: Publisher, 2020), 45.
- Bibliografi: Smith, John. *Title of the Book*. London: Publisher, 2020.

Dalam sistem **penulis-tahun**, sitasi dalam teks berbentuk (Smith 2020, 45), mirip Harvard.

## Gaya bernomor: Vancouver dan IEEE

Pada gaya bernomor, setiap sumber mendapat nomor sesuai urutan pertama kali dikutip, misalnya [1] atau (1), dan daftar pustaka diurutkan berdasarkan nomor, bukan abjad. Gaya ini ringkas, karena itu kedokteran dan teknik menyukainya.

## Cara memilih gaya yang tepat

1. Ikuti instruksi tugas atau pedoman mata kuliah.
2. Jika tidak ditentukan, tanyakan dosen, atau gunakan gaya yang paling umum di bidang Anda.
3. Gunakan satu gaya secara konsisten di seluruh tulisan.

## Tips daftar pustaka yang sempurna

- Catat detail lengkap (penulis, tahun, judul, jurnal, volume, halaman, DOI) begitu Anda menemukan sumber.
- Gunakan aplikasi pengelola referensi seperti Zotero, Mendeley, atau EndNote, tetapi periksa hasilnya: format otomatis sering sedikit keliru.
- Setiap sitasi dalam teks harus ada di daftar pustaka, dan setiap entri daftar pustaka harus dikutip dalam teks.
- Perhatikan detail kecil: huruf miring, huruf kapital, dan urutan unsur semuanya memengaruhi penilaian.

Setiap tulisan yang dikirim penulis kami menggunakan gaya sitasi pilihan Anda, dari APA dan Harvard hingga OSCOLA dan IEEE. Lihat [layanan penulisan makalah penelitian](/services/research) kami, atau baca panduan [cara menulis tinjauan pustaka](/blog/@literature-review).
`,
  },
  {
    id: "research-proposal",
    slug: "cara-menulis-proposal-penelitian",
    title: "Cara menulis proposal penelitian: struktur dan contoh",
    description:
      "Apa saja isi proposal penelitian untuk S2, S3, atau pengajuan hibah, bagian demi bagian, beserta tips agar meyakinkan.",
    body: `
Proposal penelitian menjelaskan apa yang ingin Anda teliti, mengapa penting, dan bagaimana Anda akan melakukannya. Anda mungkin membutuhkannya untuk mendaftar S3, mengajukan judul skripsi atau tesis, atau mengajukan dana penelitian. Proposal yang baik meyakinkan pembaca bahwa pertanyaan Anda layak dijawab dan rencana Anda realistis.

## Apa yang harus ditunjukkan proposal

Berapa pun panjangnya, proposal harus meyakinkan pembaca tentang tiga hal:

- **Relevansi:** pertanyaannya penting dan belum terjawab sepenuhnya.
- **Konteks:** Anda memahami penelitian yang sudah ada tentang topik itu.
- **Kelayakan:** metode dan jadwal Anda realistis untuk menjawab pertanyaan.

## Struktur proposal penelitian

Sebagian besar proposal mengikuti struktur ini, meskipun kampus dan lembaga pendana sering menyediakan templat sendiri.

## 1. Judul

Judul kerja yang jelas dan spesifik yang menyebutkan topik dan fokusnya. Contoh: "Pengaruh kerja jarak jauh terhadap kesejahteraan karyawan di perusahaan teknologi kecil".

## 2. Pendahuluan dan latar belakang

Perkenalkan topik dan konteksnya, jelaskan masalahnya, dan tunjukkan mengapa penting saat ini. Akhiri bagian ini dengan rumusan masalah singkat: satu atau dua kalimat yang menyatakan apa persisnya yang belum diketahui.

## 3. Tujuan, sasaran, dan pertanyaan penelitian

Nyatakan tujuan umum penelitian, lalu uraikan menjadi sasaran atau pertanyaan penelitian yang spesifik. Pertanyaan yang baik itu fokus, dapat diteliti, dan bisa dijawab dalam waktu dan sumber daya Anda. Pada penelitian kuantitatif, Anda dapat menuliskan hipotesis sebagai gantinya.

## 4. Tinjauan pustaka

Ringkas studi dan teori terpenting, tunjukkan di mana mereka sepakat dan berbeda, dan identifikasi celah yang akan diisi penelitian Anda. Dalam proposal, bagian ini lebih pendek daripada dalam skripsi: fokus pada karya yang paling terkait dengan pertanyaan Anda. Panduan kami [cara menulis tinjauan pustaka](/blog/@literature-review) menjelaskan cara membuatnya kritis, bukan deskriptif.

## 5. Metodologi

Jelaskan bagaimana Anda akan menjawab pertanyaan penelitian:

- desain penelitian (kualitatif, kuantitatif, atau campuran) dan mengapa cocok
- partisipan, data, atau sumber, dan cara memilihnya
- metode pengumpulan data (survei, wawancara, eksperimen, dokumen)
- metode analisis data (misalnya uji statistik atau analisis tematik)
- keterbatasan praktis dan cara mengatasinya

## 6. Pertimbangan etika

Jika penelitian melibatkan manusia, jelaskan cara Anda memperoleh persetujuan setelah penjelasan (informed consent), menjaga anonimitas, dan menyimpan data dengan aman. Sebutkan apakah Anda memerlukan persetujuan komite etik.

## 7. Jadwal

Jadwal yang realistis menunjukkan bahwa Anda bisa selesai tepat waktu. Tabel atau daftar tahapan sederhana sudah cukup, misalnya: tinjauan pustaka (bulan 1–3), pengumpulan data (bulan 4–6), analisis (bulan 7–8), penulisan (bulan 9–12).

## 8. Signifikansi dan hasil yang diharapkan

Jelaskan apa kontribusi penelitian Anda: pengetahuan baru, pemahaman yang lebih baik tentang suatu masalah, atau rekomendasi praktis. Percaya diri, tetapi realistis.

## 9. Daftar pustaka

Cantumkan semua sumber yang dikutip dengan gaya sitasi yang diminta. Jika ragu, lihat panduan kami tentang [gaya sitasi](/blog/@citation-styles).

## Seberapa panjang proposal penelitian?

Tergantung tujuannya. Proposal skripsi atau tesis sering 1.000 hingga 2.000 kata, proposal pendaftaran S2 atau S3 1.500 hingga 3.000 kata, dan proposal hibah bisa lebih panjang. Patuhi batas kata dengan tepat: melampauinya jarang membantu.

## Tips proposal yang meyakinkan

- Persempit pertanyaannya. Pertanyaan yang fokus lebih mudah dijawab dengan baik.
- Hubungkan setiap metode dengan pertanyaan penelitian.
- Tunjukkan celahnya dengan jelas. Penilai ingin tahu apa yang baru.
- Tulis dengan jelas dan hindari jargon. Pembaca mungkin bukan pakar di topik spesifik Anda.
- Minta dosen pembimbing atau teman membacanya sebelum diajukan.

Butuh bantuan mengubah ide menjadi proposal yang kuat? [Layanan penulisan proposal penelitian](/services/research-proposal) kami dikerjakan oleh penulis bergelar S3 di bidang Anda. Setelah disetujui, panduan [struktur skripsi dan tesis](/blog/@dissertation-structure) akan membantu Anda merencanakan langkah berikutnya.
`,
  },
  {
    id: "essay-introduction",
    slug: "cara-menulis-pendahuluan-esai",
    title: "Cara menulis pendahuluan esai (dengan contoh)",
    description:
      "Cara menulis pendahuluan esai yang kuat dalam tiga bagian: kalimat pembuka yang menarik, konteks, dan pernyataan tesis yang jelas, dengan contoh dan kesalahan umum.",
    body: `
Pendahuluan adalah bagian pertama yang dibaca penilai, dan membentuk cara ia membaca sisa esai Anda. Pendahuluan yang kuat memberi tahu dengan tepat apa yang akan diargumentasikan esai Anda dan bagaimana caranya. Kabar baiknya, sebagian besar pendahuluan yang baik mengikuti pola sederhana yang sama.

## Tiga bagian pendahuluan esai

Pendahuluan yang jelas bergerak dari umum ke khusus dalam tiga langkah:

1. **Kalimat pembuka (hook):** kalimat pertama yang menarik pembaca ke dalam topik.
2. **Konteks:** latar belakang yang dibutuhkan pembaca, termasuk istilah kunci.
3. **Pernyataan tesis:** argumen utama Anda, diikuti garis besar singkat esai.

## Langkah 1: Mulai dengan pembuka yang relevan

Kalimat pembuka harus relevan dengan pertanyaan Anda, bukan dramatis demi efek. Pembuka akademik yang efektif antara lain fakta atau statistik yang mencolok, pernyataan singkat tentang sebuah perdebatan, atau klaim jelas tentang mengapa topik itu penting.

*Lemah:* "Sejak zaman dahulu, manusia telah bekerja."

*Lebih baik:* "Sejak 2020, proporsi karyawan yang bekerja jarak jauh setidaknya satu hari seminggu meningkat tajam di banyak negara, mengubah cara organisasi mengelola stafnya."

> **Tips:** jika memakai statistik, cantumkan sumbernya, sama seperti di bagian lain esai.

## Langkah 2: Berikan konteks

Selanjutnya, berikan latar belakang yang dibutuhkan pembaca untuk mengikuti argumen Anda. Jelaskan topik secara singkat, definisikan istilah kunci, dan tunjukkan perdebatan atau masalah yang dibahas esai. Jaga tetap ringkas: satu sampai tiga kalimat biasanya cukup. Pembahasan rinci ada di bagian isi.

## Langkah 3: Tulis pernyataan tesis yang jelas

Pernyataan tesis adalah kalimat terpenting dalam pendahuluan. Kalimat ini menyatakan posisi Anda terhadap pertanyaan dan memberi tahu pembaca apa yang akan Anda argumentasikan. Tesis yang baik itu spesifik, dapat diperdebatkan, dan menjawab pertanyaan secara langsung. Contoh lain ada di panduan [cara menulis pernyataan tesis](/blog/@thesis-statement).

*Lemah:* "Esai ini akan membahas kerja jarak jauh."

*Lebih baik:* "Esai ini berargumen bahwa kerja jarak jauh meningkatkan produktivitas untuk tugas individu tetapi melemahkan kolaborasi dan pelatihan karyawan baru, sehingga model hibrida adalah pilihan paling efektif bagi sebagian besar organisasi."

## Langkah 4: Uraikan strukturnya

Akhiri pendahuluan dengan satu atau dua kalimat yang memberi tahu pembaca bagaimana esai disusun: "Pertama, esai ini membahas... Kemudian, esai ini menelaah... Terakhir, esai ini berargumen..." Peta jalan ini sangat berguna dalam esai yang panjang dan diharapkan dalam banyak tugas kuliah.

## Contoh lengkap

*Sejak 2020, proporsi karyawan yang bekerja jarak jauh setidaknya satu hari seminggu meningkat tajam di banyak negara, mengubah cara organisasi mengelola stafnya. Pendukungnya berpendapat bahwa kerja jarak jauh meningkatkan produktivitas dan kesejahteraan, sementara para pengkritik memperingatkan bahwa hal itu melemahkan kerja tim dan budaya perusahaan. Esai ini berargumen bahwa kerja jarak jauh meningkatkan produktivitas untuk tugas individu tetapi melemahkan kolaborasi dan pelatihan karyawan baru, sehingga model hibrida adalah pilihan paling efektif bagi sebagian besar organisasi. Pertama, esai ini membahas bukti tentang produktivitas; kemudian menelaah dampaknya terhadap kolaborasi; terakhir, menilai kerja hibrida sebagai jalan tengah.*

## Seberapa panjang pendahuluan?

Sebagai patokan, pendahuluan sekitar 10% dari esai: sekitar 100 kata untuk esai 1.000 kata, atau 200 hingga 250 kata untuk esai 2.500 kata.

## Kesalahan umum yang perlu dihindari

- Membuka dengan definisi kamus atau pernyataan yang terlalu umum.
- Mengulang pertanyaan esai tanpa menjawabnya.
- Tesis yang hanya mengumumkan topik alih-alih mengajukan argumen.
- Memasukkan bukti rinci yang seharusnya ada di paragraf isi.
- Menjanjikan poin yang tidak pernah dibahas dalam esai.

> **Tips:** banyak mahasiswa menulis pendahuluan paling akhir. Setelah tahu persis apa yang diargumentasikan esai, tesis dan garis besarnya jauh lebih mudah ditulis.

## Daftar periksa singkat

- Apakah kalimat pertama berhubungan langsung dengan pertanyaan?
- Apakah Anda sudah menjelaskan konteks dan mendefinisikan istilah kunci?
- Apakah tesis Anda menjawab pertanyaan dan mengambil posisi yang jelas?
- Apakah garis besarnya sesuai dengan urutan paragraf isi?

Jika ingin pakar menulis atau memperbaiki esai Anda, [layanan penulisan esai](/services/essay) kami mencocokkan Anda dengan penulis di bidang Anda. Untuk proyek yang lebih panjang, baca panduan [struktur skripsi dan tesis](/blog/@dissertation-structure).
`,
  },
  {
    id: "dissertation-length",
    slug: "berapa-halaman-skripsi-tesis",
    title: "Berapa panjang skripsi dan tesis? Jumlah kata dan halaman",
    description:
      "Panjang umum skripsi, tesis, dan disertasi menurut jenjang, berapa kata dalam satu halaman, dan cara membagi jumlah kata per bab.",
    body: `
Tidak ada jawaban tunggal, karena setiap kampus menetapkan batasnya sendiri. Namun panjang karya tulis akhir berada dalam rentang yang cukup bisa ditebak menurut jenjang dan negara, dan begitu tahu jumlah kata Anda, setiap bab bisa direncanakan. Keputusan akhir selalu ada di pedoman jurusan: jika ada batasnya, ikuti, termasuk aturan apakah daftar pustaka dan lampiran ikut dihitung.

## Panjang umum menurut jenjang

Rentang yang umum di Inggris dan sebagian besar Eropa (untuk karya berbahasa Inggris):

- **Skripsi S1:** 8.000 hingga 12.000 kata, sekitar 30 hingga 45 halaman spasi ganda
- **Tesis S2:** 12.000 hingga 20.000 kata, sekitar 45 hingga 75 halaman
- **Disertasi S3:** 70.000 hingga 100.000 kata, sekitar 250 hingga 350 halaman

Di Amerika Serikat, tesis magister sering 40 hingga 80 halaman dan disertasi doktoral 150 hingga 300 halaman, dengan perbedaan besar antarbidang. Karya di bidang sains dan teknik cenderung lebih sedikit katanya tetapi kaya tabel dan gambar; karya humaniora biasanya paling panjang. Di Indonesia, skripsi umumnya 50 hingga 100 halaman dan tesis 80 hingga 150 halaman, tergantung kampus.

## Berapa kata dalam satu halaman?

Satu halaman akademik standar dengan Times New Roman 12 pt dan margin 2,5 cm memuat kira-kira:

- **275 kata bahasa Inggris** dengan spasi ganda (2.0)
- **sekitar 410 kata** dengan spasi 1,5
- **sekitar 550 kata** dengan spasi tunggal (1.0)

Judul, tabel, gambar, dan kutipan blok mengurangi jumlah kata per halaman, sehingga karya 10.000 kata dengan beberapa gambar bisa dengan mudah mencapai 40 halaman atau lebih.

> **Tips:** rencanakan dalam kata, bukan halaman. Jumlah kata tidak berubah saat Anda mengganti huruf atau spasi, dan sebagian besar kampus menetapkan batas dalam kata.

## Cara membagi jumlah kata per bab

Untuk karya empiris, pembagian yang umum adalah:

1. Pendahuluan: sekitar 10%
2. Tinjauan pustaka: 20 hingga 30%
3. Metodologi: 10 hingga 15%
4. Hasil: 15 hingga 20%
5. Pembahasan: 15 hingga 20%
6. Kesimpulan: 5 hingga 10%

Untuk tesis S2 sepanjang 12.000 kata, itu kira-kira 1.200 kata pendahuluan, 3.000 tinjauan pustaka, 1.500 metodologi, 2.200 hasil, 2.500 pembahasan, dan 900 kesimpulan. Panduan kami [struktur skripsi dan tesis](/blog/@dissertation-structure) menjelaskan isi setiap bab tersebut.

## Apa yang dihitung dalam batas kata?

Sebagian besar kampus menghitung semuanya dari kata pertama pendahuluan hingga kata terakhir kesimpulan, termasuk sitasi dalam teks dan catatan kaki yang berisi pembahasan. Biasanya tidak dihitung:

- halaman judul, abstrak, dan kata pengantar
- daftar isi dan daftar gambar
- daftar pustaka
- lampiran

Tabel dan keterangan gambar berbeda-beda: sebagian jurusan menghitungnya, sebagian tidak. Jika pedoman tidak menyebutkan, tanyakan dosen pembimbing daripada menebak.

## Bolehkah melebihi atau kurang dari batas?

Banyak kampus memberi kelonggaran 10% ke atas maupun ke bawah. Melebihi lebih jauh bisa mengurangi nilai atau membuat penguji berhenti membaca di batas; kekurangan yang jauh biasanya berarti analisisnya terlalu tipis. Jika jauh melebihi, pangkas pengulangan di tinjauan pustaka dan pindahkan data mentah ke lampiran. Jika kurang, perdalam pembahasan: bandingkan temuan Anda dengan lebih banyak studi dan jelaskan implikasinya.

## Merencanakan waktu

Patokan yang berguna: menulis memakan waktu lebih sedikit daripada membaca dan menganalisis. Untuk tesis S2, alokasikan kira-kira sepertiga waktu untuk membaca dan merencanakan, sepertiga untuk mengumpulkan dan menganalisis data, dan sepertiga untuk menulis dan menyunting. Sisakan setidaknya satu minggu di akhir untuk proofreading dan [penulisan referensi](/blog/@citation-styles).

Jika Anda butuh bantuan untuk seluruh karya atau satu bab, [layanan penulisan disertasi](/services/dissertation) kami dihargai per halaman, dan Anda bisa langsung melihat biaya untuk panjang karya Anda di [halaman harga](/pricing).
`,
  },
  {
    id: "thesis-statement",
    slug: "cara-menulis-pernyataan-tesis",
    title: "Cara menulis pernyataan tesis (dengan contoh)",
    description:
      "Apa itu pernyataan tesis, cara menulisnya dalam tiga langkah, serta contoh yang lemah dan kuat untuk esai argumentatif, analitis, dan ekspositori.",
    body: `
Pernyataan tesis adalah satu atau dua kalimat dalam pendahuluan yang memberi tahu pembaca dengan tepat apa yang diargumentasikan esai Anda. Setiap paragraf berikutnya harus mendukungnya. Tesis yang jelas membedakan esai yang berputar-putar dari esai yang meyakinkan, dan biasanya inilah yang pertama dicari penilai.

## Ciri pernyataan tesis yang baik

Pernyataan tesis yang kuat itu:

- **Dapat diperdebatkan:** orang yang berpikir wajar bisa saja tidak setuju. "Media sosial populer di kalangan remaja" adalah fakta, bukan tesis.
- **Spesifik:** menyebut topik, posisi Anda, dan idealnya alasan utamanya.
- **Fokus:** dapat dipertahankan sepenuhnya dalam batas kata Anda.
- **Jelas letaknya:** biasanya kalimat terakhir pendahuluan.

## Menulis pernyataan tesis dalam tiga langkah

### 1. Ubah soal esai menjadi pertanyaan yang bisa Anda jawab

Jika soalnya "Bahas dampak kerja jarak jauh terhadap produktivitas", tanyakan pada diri sendiri: *apakah kerja jarak jauh membuat karyawan lebih atau kurang produktif, dan mengapa?*

### 2. Tulis jawaban Anda dalam satu kalimat

Ambil posisi berdasarkan bukti yang sudah Anda baca: "Kerja jarak jauh telah meningkatkan produktivitas sebagian besar pekerja pengetahuan."

### 3. Tambahkan alasan dan batasannya

Pertegas klaim dengan menambahkan mengapa benar dan di mana tidak lagi benar: "Kerja jarak jauh telah meningkatkan produktivitas sebagian besar pekerja pengetahuan karena menghilangkan waktu perjalanan dan mengurangi gangguan, meskipun manfaat ini bergantung pada komunikasi yang jelas dan sasaran yang terdefinisi dengan baik."

Versi ini memberi tahu pembaca posisi Anda, dua alasan utama, dan catatan yang akan dibahas esai, sehingga Anda punya kerangka yang siap pakai.

## Contoh: pernyataan tesis lemah dan kuat

**Esai argumentatif**

- Lemah: "Ada banyak argumen yang mendukung dan menentang pajak gula."
- Kuat: "Pajak gula adalah kebijakan kesehatan masyarakat yang efektif karena menurunkan konsumsi minuman manis dan membiayai program pencegahan, meskipun dampaknya terhadap angka obesitas baru terlihat setelah bertahun-tahun."

**Esai analitis**

- Lemah: "*Macbeth* bercerita tentang ambisi."
- Kuat: "Dalam *Macbeth*, Shakespeare menggambarkan ambisi sebagai kekuatan yang merusak diri sendiri: setiap langkah Macbeth menuju kekuasaan memperdalam keterasingan dan rasa bersalahnya."

**Esai ekspositori**

- Lemah: "Perubahan iklim memengaruhi pertanian."
- Kuat: "Perubahan iklim mengancam produksi pangan melalui tiga cara utama: kenaikan suhu, perubahan pola curah hujan, dan penyebaran hama tanaman."

## Kesalahan umum yang perlu dihindari

- **Mengumumkan, bukan berargumen:** "Esai ini akan membahas..." menyebut topik, bukan posisi Anda.
- **Terlalu luas:** "Teknologi telah mengubah masyarakat" tidak bisa dibuktikan dalam 2.000 kata.
- **Terlalu banyak alasan:** dua atau tiga poin utama sudah cukup untuk sebagian besar esai.
- **Berubah pikiran di tengah jalan:** jika argumen berkembang saat menulis, kembali dan revisi tesisnya agar pendahuluan selaras dengan kesimpulan.

> **Tips:** tulis tesis sementara sebelum mulai, lalu tulis ulang setelah esai selesai. Tesis akhir Anda harus menggambarkan esai yang benar-benar Anda tulis.

## Posisi tesis dalam pendahuluan

Pendahuluan biasanya bergerak dari umum ke khusus: kalimat pembuka, sedikit konteks, lalu tesis. Panduan kami [cara menulis pendahuluan esai](/blog/@essay-introduction) menunjukkan struktur ini dengan contoh lengkap. Dalam karya yang lebih panjang, seperti skripsi, peran yang sama dimainkan oleh tujuan dan pertanyaan penelitian.

Jika ingin pakar membantu membentuk argumen Anda, [layanan penulisan esai](/services/essay) kami mempertemukan Anda dengan penulis yang mempelajari bidang Anda.
`,
  },
  {
    id: "methodology-chapter",
    slug: "cara-menulis-bab-metodologi",
    title: "Cara menulis bab metodologi skripsi atau tesis",
    description:
      "Isi bab metodologi bagian demi bagian: desain penelitian, pengumpulan data, sampel, analisis, etika, dan keterbatasan.",
    body: `
Bab metodologi menjelaskan bagaimana Anda menjawab pertanyaan penelitian dan mengapa pendekatan itu yang tepat. Penguji membacanya untuk memutuskan apakah hasil Anda dapat dipercaya, jadi bab ini harus tepat, beralasan, dan jujur tentang keterbatasan. Biasanya bab ini 10 hingga 15% dari skripsi atau tesis.

## Apa yang harus dilakukan bab metodologi

Bab metodologi yang baik memungkinkan pembaca:

- memahami dengan tepat apa yang Anda lakukan, cukup rinci untuk diulang
- melihat mengapa setiap pilihan cocok dengan pertanyaan penelitian
- menilai seberapa andal dan valid temuan Anda

Menjelaskan metode saja tidak cukup. Nilai datang dari **justifikasinya**, biasanya dengan merujuk literatur metodologi.

## Struktur bab metodologi

### Pendekatan dan desain penelitian

Mulailah dari gambaran besar. Apakah penelitian Anda kualitatif, kuantitatif, atau campuran? Apakah berupa eksperimen, survei, studi kasus, etnografi, atau analisis data sekunder? Jelaskan mengapa desain ini cocok dengan pertanyaan penelitian: pertanyaan "bagaimana" atau "mengapa" tentang pengalaman biasanya memerlukan metode kualitatif, sedangkan pertanyaan "berapa banyak" atau "seberapa sering" memerlukan metode kuantitatif.

### Partisipan, sampel, atau sumber

Sebutkan siapa atau apa yang Anda teliti dan bagaimana memilihnya:

- populasi dan ukuran sampel
- teknik sampling (acak, bertingkat, purposive, snowball)
- kriteria inklusi dan eksklusi
- untuk penelitian dokumen atau arsip, sumber mana dan mengapa

### Pengumpulan data

Jelaskan instrumen dan prosedur Anda: kuesioner dan asal pertanyaannya, pedoman wawancara, rancangan eksperimen, atau basis data yang Anda telusuri. Sebutkan kapan dan bagaimana data dikumpulkan. Letakkan kuesioner dan pedoman wawancara lengkap di lampiran dan rujuk di teks.

### Analisis data

Jelaskan bagaimana data mentah diubah menjadi temuan. Untuk penelitian kuantitatif, sebutkan uji statistik dan perangkat lunaknya, misalnya analisis regresi di SPSS atau R. Untuk penelitian kualitatif, sebutkan pendekatannya, seperti analisis tematik atau grounded theory, dan perangkat lunaknya jika digunakan, seperti NVivo. Panduan kami [cara memilih metode analisis data](/blog/@data-analysis-method) membandingkan pilihan utamanya.

### Pertimbangan etika

Bahas informed consent, anonimitas dan kerahasiaan, penyimpanan data, serta persetujuan etik yang Anda peroleh. Jika penelitian melibatkan manusia, penguji mengharapkan bagian ini.

### Keterbatasan

Setiap metode punya kelemahan: sampel kecil, data laporan diri, satu lokasi. Sebutkan dan jelaskan cara Anda mengurangi dampaknya. Mengakui keterbatasan menunjukkan kedewasaan; menyembunyikannya mengurangi nilai.

## Tips bab metodologi yang lebih kuat

- **Gunakan bentuk lampau** untuk apa yang sudah dilakukan: "Wawancara dilakukan dengan dua belas partisipan."
- **Hubungkan setiap pilihan dengan pertanyaan penelitian.** Jika tidak bisa menjelaskan alasan memilih sesuatu, pertimbangkan ulang.
- **Kutip sumber metodologi.** Buku metode penelitian memperkuat pilihan Anda.
- **Konsisten dengan proposal,** atau jelaskan apa yang berubah dan mengapa.
- **Jangan masukkan hasil.** Metodologi menyatakan apa yang Anda lakukan; bab hasil menyatakan apa yang Anda temukan.

> **Tips:** buat draf metodologi lebih awal, idealnya sebelum mengumpulkan data. Ini memaksa Anda membuat keputusan yang jika ditunda akan memperlambat Anda nanti.

## Hubungan metodologi dengan bagian lain

[Tinjauan pustaka](/blog/@literature-review) Anda sering menjadi dasar metode: jika studi sebelumnya bergantung pada survei, wawancara bisa mengungkap hal baru. Proposal penelitian biasanya berisi versi awal bab ini, jadi panduan kami [cara menulis proposal penelitian](/blog/@research-proposal) adalah titik awal yang baik.

Jika Anda butuh bantuan merancang atau menulis metodologi, [layanan penulisan skripsi dan tesis](/services/thesis) kami bekerja bab demi bab dengan penulis dari bidang Anda.
`,
  },
  {
    id: "data-analysis-method",
    slug: "spss-nvivo-atau-r-memilih-metode-analisis-data",
    title: "SPSS, NVivo, atau R? Cara memilih metode analisis data",
    description:
      "Cara memilih antara analisis kuantitatif dan kualitatif, uji mana yang cocok dengan pertanyaan penelitian, dan kapan memakai SPSS, R, Stata, NVivo, atau Excel.",
    body: `
Memilih cara menganalisis data adalah salah satu keputusan terpenting dalam skripsi, tesis, atau makalah penelitian. Metode yang tepat bergantung pada tiga hal: pertanyaan penelitian, jenis data yang Anda miliki, dan kebiasaan di bidang Anda. Perangkat lunak dipilih paling akhir; ia hanya alat untuk metode yang Anda pilih.

## Langkah 1: Mulai dari pertanyaan penelitian

- Pertanyaan tentang **berapa banyak, seberapa sering, atau apakah satu hal memengaruhi hal lain** memerlukan analisis kuantitatif. Contoh: "Apakah bimbingan belajar online meningkatkan nilai ujian?"
- Pertanyaan tentang **pengalaman, makna, dan proses** memerlukan analisis kualitatif. Contoh: "Bagaimana mahasiswa tahun pertama mengalami bimbingan belajar online?"
- Jika butuh keduanya, desain **metode campuran** menggabungkannya, misalnya survei lalu wawancara.

## Langkah 2: Sesuaikan metode dengan data

### Data kuantitatif (angka)

Teknik yang umum:

- **Statistik deskriptif:** rata-rata, median, frekuensi, dan persentase untuk meringkas sampel. Diperlukan di setiap penelitian kuantitatif.
- **Membandingkan kelompok:** uji t untuk dua kelompok, ANOVA untuk tiga kelompok atau lebih, atau alternatif nonparametrik seperti Mann-Whitney jika data tidak berdistribusi normal.
- **Hubungan antarvariabel:** korelasi (Pearson atau Spearman) dan uji chi-square untuk data kategorikal.
- **Memprediksi hasil:** regresi linear untuk hasil kontinu, regresi logistik untuk hasil ya/tidak.
- **Mengukur konstruk:** uji reliabilitas (Cronbach's alpha) dan analisis faktor untuk skala kuesioner.

### Data kualitatif (kata, gambar, pengamatan)

Pendekatan yang umum:

- **Analisis tematik:** mengidentifikasi pola makna di seluruh wawancara atau jawaban terbuka. Fleksibel dan diterima luas.
- **Analisis isi:** menghitung dan mengategorikan isi secara sistematis, misalnya teks media.
- **Grounded theory:** membangun teori baru dari data dengan perbandingan terus-menerus.
- **Analisis wacana atau naratif:** menelaah bahasa dan cerita secara rinci.
- **Interpretative phenomenological analysis (IPA):** menggali pengalaman hidup pada sampel kecil, umum di psikologi.

## Langkah 3: Pilih perangkat lunak

- **SPSS:** statistik tunjuk-dan-klik, standar di psikologi, pendidikan, keperawatan, dan ilmu sosial. Mudah dipelajari dan banyak diajarkan.
- **R:** gratis dan sangat andal, dengan grafik yang bagus. Ideal untuk model lanjutan dan analisis yang dapat direproduksi, tetapi memerlukan coding.
- **Stata:** populer di ekonomi, kesehatan masyarakat, dan epidemiologi, kuat untuk data panel dan regresi.
- **Python:** fleksibel untuk data besar, text mining, dan machine learning.
- **Excel:** cukup untuk statistik deskriptif dan grafik di proyek kecil, tetapi terbatas untuk uji inferensial.
- **NVivo** (atau ATLAS.ti, MAXQDA): perangkat lunak untuk mengode data kualitatif, berguna jika wawancara atau dokumen Anda banyak.

> **Tips:** gunakan perangkat lunak yang dipakai jurusan atau dosen pembimbing Anda. Mereka dapat membantu, dan penguji sudah terbiasa dengan output-nya.

## Kesalahan umum

- **Memilih uji sebelum memeriksa asumsi:** banyak uji mengasumsikan data berdistribusi normal atau varians yang sama. Periksa dulu.
- **Menjalankan terlalu banyak uji:** analisis yang menjawab pertanyaan penelitian, bukan semua yang dimungkinkan perangkat lunak.
- **Melaporkan output tanpa penafsiran:** nilai p atau daftar kode bukanlah temuan. Jelaskan artinya bagi pertanyaan Anda.
- **Sampel terlalu kecil:** untuk uji statistik, perkirakan ukuran sampel yang dibutuhkan sebelum mengumpulkan data.

## Melaporkan analisis

Uraikan metodenya di [bab metodologi](/blog/@methodology-chapter), sajikan hasil dengan tabel dan gambar yang jelas, lalu tafsirkan di pembahasan. Ikuti gaya pelaporan di bidang Anda, misalnya gaya APA untuk statistik di psikologi.

Jika data sudah terkumpul dan Anda butuh pakar untuk menjalankan dan menuliskan analisisnya, [layanan analisis data](/services/data-analysis) kami mencakup SPSS, R, Stata, Python, NVivo, dan Excel dengan harga tetap.
`,
  },
  {
    id: "reviewer-response",
    slug: "cara-menanggapi-komentar-reviewer-jurnal",
    title: "Cara menanggapi komentar reviewer jurnal (dengan templat)",
    description:
      "Cara menulis tanggapan kepada reviewer setelah peer review: struktur, nada, cara menangani perbedaan pendapat, dan templat poin demi poin yang bisa dipakai ulang.",
    body: `
Menerima keputusan "revisi mayor" atau "revisi minor" adalah kabar baik: jurnal ingin menerbitkan makalah Anda jika Anda menjawab kekhawatiran reviewer. Cara Anda menanggapi hampir sama pentingnya dengan perubahan itu sendiri. Tanggapan yang jelas, sopan, dan poin demi poin memudahkan editor menerima naskah revisi Anda.

## Sebelum mulai

- **Baca komentarnya, lalu tunggu sehari.** Reaksi pertama terhadap kritik jarang menjadi dasar terbaik untuk menjawab.
- **Pilah komentar** menjadi perbaikan mudah, perubahan besar (analisis baru, literatur tambahan), dan poin yang tidak Anda setujui.
- **Periksa tenggatnya** dan minta perpanjangan kepada editor sejak awal jika perlu waktu untuk eksperimen atau data baru.
- **Baca instruksi jurnal** untuk pengiriman ulang: banyak jurnal meminta naskah dengan tanda perubahan, versi bersih, dan surat tanggapan terpisah.

## Struktur surat tanggapan

1. **Catatan singkat untuk editor.** Ucapkan terima kasih kepada editor dan reviewer, lalu ringkas perubahan utama dalam dua atau tiga kalimat.
2. **Tanggapan poin demi poin.** Salin setiap komentar secara utuh, lalu tulis tanggapan tepat di bawahnya.
3. **Untuk setiap perubahan, sebutkan letaknya.** Cantumkan nomor halaman dan baris di naskah revisi, dan kutip teks barunya jika pendek.

## Templat poin demi poin

> **Reviewer 1, komentar 3:** "Ukuran sampel tampaknya kecil untuk analisis regresi."
>
> **Tanggapan:** Terima kasih atas masukan ini. Kami menambahkan analisis power (Metode, halaman 8, baris 112–118) yang menunjukkan bahwa sampel 184 partisipan memberikan power 80% untuk mendeteksi efek sedang. Kami juga menambahkan keterbatasan ini ke Pembahasan (halaman 15, baris 301–305).

Pertahankan pola ini untuk setiap komentar: berterima kasih, bertindak, tunjukkan letaknya.

## Cara menangani komentar yang tidak Anda setujui

Anda tidak wajib menerima setiap saran, tetapi wajib menanggapi semuanya.

- **Bantah dengan bukti, bukan emosi.** Jelaskan alasan Anda dan rujuk literatur atau data.
- **Cari solusi sebagian.** Meski mempertahankan pendekatan Anda, sering kali Anda bisa menambahkan kalimat yang menjelaskannya atau mengakui alternatifnya.
- **Tetap santun.** Reviewer bekerja sukarela, dan editor membaca nada Anda. "Dengan hormat kami berbeda pendapat, karena..." jauh lebih efektif daripada "Reviewer salah paham."
- **Jika dua reviewer bertentangan,** jelaskan saran mana yang Anda ikuti dan mengapa, agar editor melihat Anda mempertimbangkan keduanya.

## Kesalahan umum

- Menjawab komentar secara samar ("Kami sudah menanganinya") tanpa menyebut bagaimana atau di mana.
- Membuat perubahan di naskah yang tidak disebutkan di surat tanggapan.
- Mengabaikan komentar kecil, seperti salah ketik atau format referensi.
- Menambahkan klaim baru yang tidak diminta dan bisa memicu putaran review berikutnya.

> **Tips:** minta rekan penulis atau kolega membaca surat tanggapan Anda seolah-olah ia reviewer. Jika ada jawaban yang tidak akan memuaskannya, perbaiki sebelum dikirim.

## Setelah pengiriman ulang

Makalah biasanya kembali ke reviewer yang sama. Jika Anda teliti, banyak makalah diterima setelah satu putaran revisi. Jika keputusannya ditolak, komentar reviewer tetap berharga: gunakan untuk memperkuat makalah sebelum mengirim ke jurnal lain, dan periksa [gaya sitasi](/blog/@citation-styles) serta pedoman penulis jurnal itu sebelum mengirim.

[Layanan makalah penelitian untuk publikasi](/services/research-publication) kami membantu peneliti menyiapkan naskah dan menulis tanggapan kepada reviewer, bersama penulis bergelar S3 di bidang Anda.
`,
  },
  {
    id: "research-problem",
    slug: "cara-menemukan-masalah-penelitian",
    title: "Cara menemukan masalah penelitian untuk skripsi dan tesis",
    description:
      "Cara menemukan dan merumuskan masalah penelitian serta pertanyaan penelitian untuk skripsi, tesis, atau disertasi, langkah demi langkah, dengan contoh dan daftar periksa.",
    body: `
Setiap skripsi atau tesis berawal dari sebuah masalah: celah, kontradiksi, atau pertanyaan yang belum terjawab yang akan ditangani penelitian Anda. Memilih topik itu mudah; mengubahnya menjadi masalah penelitian lebih sulit, dan langkah inilah yang membentuk segalanya, dari tinjauan pustaka hingga metodologi. Begini caranya.

## Topik, masalah penelitian, dan pertanyaan penelitian

Ketiganya sering tertukar:

- **Topik:** bidang umum, misalnya *kerja jarak jauh*.
- **Masalah penelitian:** apa yang belum diketahui, belum jelas, atau bertentangan di dalamnya, misalnya *studi-studi tidak sepakat apakah kerja jarak jauh membantu atau merugikan karier karyawan muda*.
- **Pertanyaan penelitian:** pertanyaan tepat yang dijawab karya Anda, misalnya *bagaimana kerja jarak jauh memengaruhi peluang promosi karyawan dalam tiga tahun pertama di sebuah perusahaan?*

Karya yang baik bergerak dari yang pertama ke yang ketiga.

## Langkah 1: Mulai dari topik yang sanggup Anda tekuni

Pilih bidang yang menarik minat Anda, sesuai program studi, dan memiliki literatur serta data yang cukup. Anda akan berbulan-bulan berkutat di sana, jadi rasa ingin tahu itu penting.

## Langkah 2: Membaca untuk menemukan celah

Baca artikel review terbaru dan bagian "saran penelitian selanjutnya" dalam studi di bidang Anda. Cari:

- **temuan yang bertentangan** antarstudi
- **kelompok, negara, atau sektor** yang belum diteliti
- **perkembangan baru** (undang-undang, teknologi, atau krisis) yang belum dicakup penelitian lama
- **metode** yang belum pernah diterapkan pada pertanyaan itu

Catat setiap celah saat membaca. Panduan kami [cara menulis tinjauan pustaka](/blog/@literature-review) menjelaskan cara mengatur bacaan per tema.

## Langkah 3: Tuliskan masalahnya dalam satu paragraf singkat

Rumusan masalah yang jelas biasanya menjawab tiga pertanyaan:

1. Seperti apa kondisi idealnya, atau apa yang sudah kita ketahui?
2. Apa celah, ketegangan, atau kesulitannya?
3. Mengapa itu penting, dan bagi siapa?

**Contoh:** "Kerja jarak jauh telah menjadi hal umum di sektor jasa profesional sejak 2020. Studi menunjukkan bahwa kerja jarak jauh meningkatkan produktivitas, tetapi bukti tentang dampaknya pada karyawan di awal karier masih beragam dan sebagian besar berasal dari survei terhadap manajer. Tanpa sudut pandang karyawan muda itu sendiri, perusahaan berisiko merancang kebijakan yang memperlambat karier mereka."

## Langkah 4: Ubah masalah menjadi pertanyaan penelitian

Pertanyaan penelitian yang baik itu:

- **jelas dan fokus:** satu pertanyaan utama, dengan dua atau tiga subpertanyaan bila perlu
- **dapat diteliti:** Anda bisa mengumpulkan data untuk menjawabnya dalam waktu dan batas kata Anda
- **terbuka:** tidak bisa dijawab dengan sekadar ya atau tidak
- **cukup orisinal:** menambahkan sesuatu, sekecil apa pun, pada penelitian yang ada

Pertanyaan yang dimulai dengan *bagaimana*, *mengapa*, dan *sejauh mana* biasanya paling berhasil.

> **Tips:** uji pertanyaan Anda dengan menulis judul calon karya dan kalimat pertama kesimpulannya. Jika tidak bisa membayangkan bentuk jawabannya, pertanyaannya mungkin terlalu kabur.

## Daftar periksa sebelum bertemu dosen pembimbing

- Bisakah saya menjelaskan masalahnya dalam dua kalimat?
- Sudahkah saya menemukan setidaknya lima sumber terbaru yang menunjukkan celah itu?
- Apakah pertanyaannya cukup sempit untuk batas kata saya? Lihat [berapa panjang skripsi dan tesis](/blog/@dissertation-length).
- Apakah saya tahu data apa yang dibutuhkan dan cara mendapatkannya?
- Apakah pertanyaannya cocok dengan metode yang bisa saya gunakan?

Setelah masalah dan pertanyaannya jelas, Anda bisa menulis [proposal penelitian](/blog/@research-proposal) dan merencanakan [struktur skripsi atau tesis](/blog/@dissertation-structure).

Jika Anda butuh bantuan merumuskan masalah penelitian atau menulis karya akhir, [layanan penulisan skripsi dan tesis](/services/thesis) kami mempertemukan Anda dengan penulis dari bidang Anda.
`,
  },
  {
    id: "systematic-review",
    slug: "tinjauan-pustaka-vs-tinjauan-sistematis",
    title: "Tinjauan pustaka vs tinjauan sistematis: apa bedanya?",
    description:
      "Perbedaan tinjauan pustaka naratif dan tinjauan sistematis, kapan menggunakan masing-masing, serta langkah tinjauan sistematis dengan PRISMA.",
    body: `
Tinjauan pustaka dan tinjauan sistematis sama-sama merangkum penelitian yang ada, tetapi menjawab kebutuhan berbeda dan memakai metode yang sangat berbeda. Mengetahui mana yang dibutuhkan tugas atau karya akhir Anda bisa menghemat waktu berminggu-minggu.

## Jawaban singkat

- **Tinjauan pustaka** (atau tinjauan naratif) memberi gambaran umum tentang apa yang diketahui mengenai suatu topik, disusun per tema dan perdebatan, untuk mempersiapkan penelitian Anda.
- **Tinjauan sistematis** menjawab satu pertanyaan yang tepat dengan menemukan dan menilai **semua** studi yang relevan, memakai metode yang ditetapkan sebelumnya dan dapat diulang.

## Perbedaan utama

- **Pertanyaan:** tinjauan pustaka mencakup topik yang luas; tinjauan sistematis menjawab pertanyaan yang sempit dan fokus, sering dirumuskan dengan PICO (populasi, intervensi, pembanding, luaran).
- **Pencarian:** tinjauan pustaka mencari secara selektif; tinjauan sistematis mencari di beberapa basis data dengan strategi pencarian yang terdokumentasi.
- **Seleksi:** tinjauan pustaka memilih studi yang paling relevan; tinjauan sistematis menerapkan kriteria inklusi dan eksklusi yang eksplisit, sering dengan dua penilai independen.
- **Penilaian kualitas:** opsional dalam tinjauan pustaka; wajib dalam tinjauan sistematis, dengan alat seperti daftar periksa CASP atau penilaian risiko bias.
- **Sintesis:** tinjauan pustaka menyintesis per tema; tinjauan sistematis memakai sintesis naratif terstruktur atau meta-analisis yang menggabungkan hasil secara statistik.
- **Keterulangan:** tinjauan pustaka biasanya tidak bisa diulang persis; tinjauan sistematis seharusnya memberi hasil yang sama jika orang lain mengikuti protokolnya.
- **Waktu:** tinjauan pustaka memakan waktu berminggu-minggu; tinjauan sistematis sering berbulan-bulan.

## Kapan memakai masing-masing

Gunakan **tinjauan pustaka** jika:

- ini adalah bab skripsi atau tesis yang mengantarkan penelitian Anda
- topik Anda luas atau baru, dengan jenis bukti yang beragam
- Anda perlu menunjukkan landasan teori dan celah yang diisi penelitian Anda

Gunakan **tinjauan sistematis** jika:

- tugas atau karya akhir Anda sendiri berupa tinjauan, hal yang umum di keperawatan, kedokteran, kesehatan masyarakat, dan psikologi
- Anda perlu tahu apa kata bukti tentang satu pertanyaan spesifik, misalnya efektivitas suatu intervensi
- dosen pembimbing atau program studi meminta PRISMA atau protokol

Ada juga pilihan di antaranya: **scoping review** memetakan bukti pada topik luas secara sistematis tanpa menilai kualitas, dan **rapid review** menyederhanakan beberapa langkah untuk menghemat waktu.

## Langkah-langkah tinjauan sistematis

1. Rumuskan pertanyaan yang fokus, misalnya dengan PICO.
2. Tulis protokol dan, untuk tinjauan besar, daftarkan (misalnya di PROSPERO).
3. Susun strategi pencarian dengan kata kunci dan sinonimnya, lalu jalankan di beberapa basis data seperti PubMed, CINAHL, PsycINFO, atau Scopus.
4. Saring judul dan abstrak, lalu teks lengkap, berdasarkan kriteria Anda.
5. Nilai kualitas setiap studi yang disertakan.
6. Ekstrak data ke dalam tabel.
7. Sintesis temuan secara naratif atau dengan meta-analisis.
8. Laporkan prosesnya dengan diagram alir PRISMA yang menunjukkan berapa studi ditemukan, dikeluarkan, dan disertakan.

> **Tips:** catat setiap pencarian: basis data, tanggal, kata kunci persis, dan jumlah hasil. Catatan ini diperlukan untuk bagian metode dan diagram PRISMA.

## Menulis keduanya dengan baik

Apa pun yang Anda tulis, hindari meringkas studi satu per satu. Bandingkan studi-studinya, tunjukkan di mana mereka sepakat dan berbeda, dan jelaskan arti bukti itu bagi pertanyaan Anda. Panduan [cara menulis tinjauan pustaka](/blog/@literature-review) membahasnya dalam enam langkah, dan panduan [gaya sitasi](/blog/@citation-styles) membantu Anda menyusun daftar pustaka.

[Layanan tinjauan pustaka](/services/literature-review) kami mencakup tinjauan naratif, scoping, dan sistematis, ditulis oleh spesialis yang memahami basis data di bidang Anda.
`,
  },
];

export default posts;
