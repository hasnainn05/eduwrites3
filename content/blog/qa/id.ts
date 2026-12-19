import type { PostId, PostQA } from "@/lib/blog/types";

const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Skripsi S1 berbahasa Inggris biasanya 8.000–12.000 kata, tesis S2 12.000–20.000 kata, dan disertasi S3 70.000–100.000 kata.",
      "Satu halaman spasi ganda memuat sekitar 275 kata bahasa Inggris, spasi 1,5 sekitar 410, dan spasi tunggal sekitar 550.",
      "Rencanakan per bab: sekitar 10% pendahuluan, 20–30% tinjauan pustaka, 10–15% metodologi, masing-masing 15–20% hasil dan pembahasan, 5–10% kesimpulan.",
      "Daftar pustaka, lampiran, abstrak, dan halaman judul biasanya tidak dihitung dalam batas kata; pedoman jurusan yang menentukan.",
    ],
    faqs: [
      { question: "Berapa halaman karya 10.000 kata?", answer: "Sekitar 36 halaman spasi ganda, 24 halaman spasi 1,5, atau 18 halaman spasi tunggal, ditambah halaman judul, daftar isi, daftar pustaka, dan lampiran." },
      { question: "Seberapa panjang tesis S2?", answer: "Sebagian besar tesis S2 berbahasa Inggris 12.000 hingga 20.000 kata, atau sekitar 45 hingga 75 halaman spasi ganda. Beberapa program menetapkan 10.000 atau hingga 25.000 kata, jadi periksa pedoman Anda." },
      { question: "Apakah daftar pustaka ikut dihitung?", answer: "Biasanya tidak. Sebagian besar kampus tidak menghitung daftar pustaka, lampiran, abstrak, dan daftar isi, tetapi menghitung sitasi dalam teks." },
      { question: "Bolehkah melebihi batas kata?", answer: "Banyak kampus mengizinkan selisih sekitar 10%. Lebih dari itu nilai bisa berkurang, jadi pangkas pengulangan atau pindahkan data mentah ke lampiran." },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "Pernyataan tesis adalah satu atau dua kalimat, biasanya di akhir pendahuluan, yang menyatakan argumen utama esai.",
      "Tesis yang baik dapat diperdebatkan, spesifik, dan cukup fokus untuk dipertahankan dalam batas kata Anda.",
      "Tulis dalam tiga langkah: ubah soal menjadi pertanyaan, jawab dalam satu kalimat, lalu tambahkan alasan utama dan batasannya.",
      "Revisi tesis setelah esai selesai agar sesuai dengan argumen yang benar-benar Anda buat.",
    ],
    faqs: [
      { question: "Seberapa panjang pernyataan tesis?", answer: "Satu atau dua kalimat. Esai yang lebih panjang boleh memakai tesis sedikit lebih panjang, tetapi tetap harus bisa dibaca sekali napas." },
      { question: "Di mana letak pernyataan tesis?", answer: "Biasanya di akhir pendahuluan, setelah kalimat pembuka dan konteks, sehingga pembaca tahu argumen Anda sebelum isi dimulai." },
      { question: "Bolehkah tesis berupa pertanyaan?", answer: "Tidak. Pertanyaan memberi tahu apa yang akan Anda telusuri, tetapi tesis harus memberikan jawaban Anda." },
      { question: "Apa beda pernyataan tesis dan kalimat utama paragraf?", answer: "Tesis menyatakan argumen seluruh esai; kalimat utama menyatakan gagasan satu paragraf yang mendukung tesis." },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "Bab metodologi menjelaskan apa yang Anda lakukan untuk menjawab pertanyaan penelitian dan mengapa pendekatan itu tepat.",
      "Bab ini mencakup desain penelitian, sampel, pengumpulan data, analisis data, etika, dan keterbatasan.",
      "Berikan alasan untuk setiap pilihan, idealnya dengan sumber metodologi; deskripsi saja tidak cukup.",
      "Biasanya 10–15% dari skripsi atau tesis dan ditulis dalam bentuk lampau.",
    ],
    faqs: [
      { question: "Seberapa panjang bab metodologi?", answer: "Biasanya 10 hingga 15% dari total kata: sekitar 1.000 hingga 1.800 kata pada tesis S2 sepanjang 12.000 kata." },
      { question: "Apa beda metode dan metodologi?", answer: "Metode adalah alat spesifik yang dipakai, seperti wawancara atau survei; metodologi adalah pendekatan keseluruhan dan alasan di balik pemilihan metode itu." },
      { question: "Metodologi ditulis dalam bentuk lampau atau akan datang?", answer: "Bentuk lampau dalam skripsi atau tesis, karena penelitian sudah dilakukan. Proposal penelitian menggambarkan metodologi yang direncanakan dalam bentuk akan datang." },
      { question: "Apakah keterbatasan perlu ditulis di metodologi?", answer: "Ya. Sebutkan keterbatasan utama desain Anda dan cara mengurangi dampaknya; pengaruhnya terhadap hasil dapat dibahas di bab pembahasan." },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Pilih metode analisis berdasarkan pertanyaan penelitian dulu, lalu jenis data, dan perangkat lunak paling akhir.",
      "Pertanyaan tentang jumlah atau pengaruh satu hal terhadap hal lain memerlukan analisis kuantitatif; pertanyaan tentang pengalaman dan makna memerlukan analisis kualitatif.",
      "SPSS cocok untuk pemula di ilmu sosial, R dan Python untuk analisis lanjutan atau besar, Stata umum di ekonomi dan kesehatan, dan NVivo dipakai untuk mengode data kualitatif.",
      "Selalu periksa asumsi uji statistik dan tafsirkan hasil sesuai pertanyaan penelitian Anda.",
    ],
    faqs: [
      { question: "Mana yang lebih baik untuk skripsi: SPSS atau R?", answer: "SPSS lebih mudah dipelajari dan standar di psikologi, pendidikan, dan keperawatan. R gratis dan lebih andal tetapi perlu coding. Gunakan yang didukung jurusan Anda." },
      { question: "Apa metode analisis kualitatif yang paling umum?", answer: "Analisis tematik, yang mengidentifikasi pola makna di seluruh wawancara atau jawaban terbuka. Metode ini fleksibel dan diterima di sebagian besar bidang." },
      { question: "Apakah analisis tematik harus memakai NVivo?", answer: "Tidak. NVivo membantu mengatur kode jika wawancara Anda banyak, tetapi penelitian kecil bisa dikode di Word atau Excel dengan sama cermatnya." },
      { question: "Uji statistik apa untuk membandingkan dua kelompok?", answer: "Uji t sampel independen jika data kira-kira berdistribusi normal, atau uji Mann-Whitney U jika tidak. Untuk tiga kelompok atau lebih, gunakan ANOVA atau Kruskal-Wallis." },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Tanggapi setiap komentar reviewer poin demi poin, dengan mengutip komentarnya sebelum jawaban Anda.",
      "Untuk setiap perubahan, sebutkan apa yang diubah dan di mana, dengan nomor halaman dan baris di naskah revisi.",
      "Anda boleh tidak setuju dengan reviewer, asalkan sopan dan berdasarkan bukti.",
      "Jaga nada tetap berterima kasih dan faktual: editor membaca surat tanggapan Anda sama seperti reviewer.",
    ],
    faqs: [
      { question: "Seberapa panjang tanggapan kepada reviewer?", answer: "Sepanjang yang diperlukan untuk menjawab setiap komentar dengan jelas. Jawaban singkat cukup untuk poin kecil; perubahan besar layak dijelaskan lengkap." },
      { question: "Bolehkah menolak saran reviewer?", answer: "Boleh, jika Anda menjelaskan alasannya dengan bukti atau literatur. Sebisa mungkin, tambahkan penjelasan di naskah agar kekhawatirannya tetap terjawab." },
      { question: "Berapa lama waktu untuk mengirim revisi?", answer: "Jurnal biasanya memberi 30 hingga 90 hari untuk revisi mayor dan lebih singkat untuk revisi minor. Jika butuh waktu lebih, minta kepada editor sebelum tenggat." },
      { question: "Apakah revisi mayor berarti makalah saya akan diterima?", answer: "Tidak otomatis, tetapi berarti jurnal tertarik. Revisi yang teliti dan terdokumentasi dengan baik sangat meningkatkan peluang diterima." },
    ],
  },
  "research-problem": {
    takeaways: [
      "Masalah penelitian adalah celah, kontradiksi, atau pertanyaan yang belum terjawab yang ditangani karya Anda; lebih spesifik daripada topik.",
      "Temukan dengan membaca review terbaru dan bagian saran penelitian selanjutnya dalam studi di bidang Anda.",
      "Tuliskan masalahnya dalam paragraf singkat: apa yang diketahui, apa yang kurang, dan mengapa penting.",
      "Ubah menjadi pertanyaan penelitian yang fokus dan dapat diteliti, biasanya diawali dengan bagaimana, mengapa, atau sejauh mana.",
    ],
    faqs: [
      { question: "Apa beda masalah penelitian dan pertanyaan penelitian?", answer: "Masalah penelitian menggambarkan apa yang belum diketahui atau belum jelas; pertanyaan penelitian adalah pertanyaan tepat yang dijawab studi Anda untuk mengatasi masalah itu." },
      { question: "Bagaimana tahu pertanyaan penelitian saya terlalu luas?", answer: "Jika tidak bisa dijawab penuh dalam batas kata dan waktu Anda, atau membutuhkan banyak metode berbeda, pertanyaannya terlalu luas. Persempit kelompok, tempat, atau periodenya." },
      { question: "Di mana letak masalah penelitian dalam skripsi?", answer: "Di pendahuluan, setelah latar belakang dan sebelum tujuan serta pertanyaan penelitian. Masalah ini juga diringkas dalam proposal dan abstrak." },
      { question: "Berapa banyak pertanyaan penelitian dalam satu karya?", answer: "Biasanya satu pertanyaan utama, kadang dengan dua sampai empat subpertanyaan yang memecahnya menjadi bagian-bagian." },
    ],
  },
  "systematic-review": {
    takeaways: [
      "Tinjauan pustaka memberi gambaran tematik suatu topik; tinjauan sistematis menjawab satu pertanyaan tepat dengan menemukan dan menilai semua studi yang relevan.",
      "Tinjauan sistematis memakai protokol, pencarian terdokumentasi di beberapa basis data, kriteria inklusi eksplisit, dan penilaian kualitas.",
      "Hasil tinjauan sistematis sering dilaporkan dengan diagram alir PRISMA, dan kadang digabungkan dalam meta-analisis.",
      "Gunakan tinjauan pustaka untuk bab skripsi; gunakan tinjauan sistematis jika tinjauan itu sendiri adalah penelitian Anda, hal yang umum di ilmu kesehatan.",
    ],
    faqs: [
      { question: "Apakah tinjauan sistematis termasuk jenis tinjauan pustaka?", answer: "Ya. Ini jenis tinjauan pustaka yang paling ketat, dengan metode yang ditetapkan sebelumnya dan dapat diulang." },
      { question: "Berapa lama tinjauan sistematis dikerjakan?", answer: "Sering beberapa bulan, karena tahap pencarian, penyaringan, dan penilaian. Tinjauan sistematis mahasiswa untuk skripsi atau tesis biasanya direncanakan 3 hingga 6 bulan." },
      { question: "Apa itu PRISMA?", answer: "Pedoman pelaporan untuk tinjauan sistematis. Diagram alirnya menunjukkan berapa studi ditemukan, disaring, dikeluarkan, dan disertakan." },
      { question: "Apa itu scoping review?", answer: "Tinjauan yang memetakan bukti pada topik luas secara sistematis, tanpa menilai kualitas setiap studi. Berguna jika bidangnya baru atau beragam." },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Karya akhir standar berisi abstrak, pendahuluan, tinjauan pustaka, metodologi, hasil, pembahasan, kesimpulan, daftar pustaka, dan lampiran.",
      "Proporsi umum: pendahuluan 10%, tinjauan pustaka 20–30%, metodologi 10–15%, hasil 15–20%, pembahasan 15–20%, kesimpulan 5–10%.",
      "Karya humaniora sering mengganti metodologi, hasil, dan pembahasan dengan bab tematik.",
      "Tulis abstrak paling akhir, dan selalu ikuti pedoman jurusan jika berbeda.",
    ],
    faqs: [
      { question: "Apa saja bab dalam skripsi atau tesis?", answer: "Biasanya pendahuluan, tinjauan pustaka, metodologi, hasil, pembahasan, dan kesimpulan, didahului abstrak dan diikuti daftar pustaka serta lampiran." },
      { question: "Apa beda hasil dan pembahasan?", answer: "Bab hasil menyajikan temuan tanpa penafsiran; pembahasan menjelaskan makna temuan dan membandingkannya dengan penelitian sebelumnya." },
      { question: "Bab mana yang ditulis lebih dulu?", answer: "Banyak mahasiswa memulai dengan tinjauan pustaka dan metodologi, menulis hasil dan pembahasan setelah analisis, dan menutup dengan pendahuluan, kesimpulan, dan abstrak." },
      { question: "Apakah struktur skripsi dan tesis sama?", answer: "Ya, di sebagian besar negara strukturnya sama; yang berbeda antarkampus hanya panjang dan sebutannya." },
    ],
  },
  "literature-review": {
    takeaways: [
      "Tinjauan pustaka menunjukkan apa yang diketahui tentang suatu topik, bagaimana studi saling terkait, dan di mana celah untuk penelitian Anda.",
      "Tulis dalam enam langkah: tentukan cakupan, cari secara sistematis, nilai sumber, temukan tema dan celah, pilih struktur, tulis secara kritis.",
      "Susun per tema atau perdebatan, bukan daftar ringkasan studi satu per satu.",
      "Dalam skripsi atau tesis biasanya 20–30% dari jumlah kata.",
    ],
    faqs: [
      { question: "Berapa banyak sumber dalam tinjauan pustaka?", answer: "Tergantung jenjang: sering 20 hingga 40 untuk skripsi S1, 40 hingga 80 untuk S2, dan lebih banyak untuk S3. Relevansi lebih penting daripada jumlah." },
      { question: "Bagaimana menyusun struktur tinjauan pustaka?", answer: "Sebagian besar tinjauan disusun per tema; ada juga yang kronologis atau metodologis. Setiap bagian membandingkan studi dan diakhiri dengan hal yang masih belum diketahui." },
      { question: "Bolehkah tinjauan pustaka berisi pendapat saya?", answer: "Tinjauan berisi penilaian kritis Anda berdasarkan bukti: studi mana yang lebih kuat, di mana perbedaannya, dan apa yang kurang, bukan pendapat pribadi." },
      { question: "Apa beda tinjauan pustaka dan bibliografi beranotasi?", answer: "Bibliografi beranotasi meringkas sumber satu per satu; tinjauan pustaka menyintesisnya menjadi argumen yang disusun per tema." },
    ],
  },
  "citation-styles": {
    takeaways: [
      "APA adalah standar di psikologi, pendidikan, keperawatan, dan ilmu sosial; Harvard umum di kampus Inggris; MLA di sastra dan bahasa; Chicago di sejarah.",
      "Vancouver (kedokteran) dan IEEE (teknik) memakai referensi bernomor.",
      "Ikuti gaya di instruksi tugas atau pedoman, dan gunakan satu gaya secara konsisten.",
      "Aplikasi pengelola referensi seperti Zotero, Mendeley, atau EndNote menghemat waktu dan mencegah kesalahan.",
    ],
    faqs: [
      { question: "Apa beda APA dan Harvard?", answer: "Keduanya gaya penulis-tahun. APA punya satu manual resmi (edisi ke-7) dengan aturan ketat; Harvard punya banyak versi kampus, jadi ikuti panduan institusi Anda." },
      { question: "Gaya sitasi apa yang dipakai jika tidak ditentukan?", answer: "Tanyakan dosen, atau gunakan gaya paling umum di bidang Anda: APA untuk ilmu sosial, MLA untuk humaniora, Vancouver untuk kedokteran, IEEE untuk teknik." },
      { question: "Apa beda daftar referensi dan bibliografi?", answer: "Daftar referensi hanya berisi sumber yang Anda kutip; bibliografi juga bisa berisi sumber yang dibaca tetapi tidak dikutip." },
      { question: "Apakah ide yang diparafrasekan perlu dikutip?", answer: "Ya. Setiap ide, fakta, atau temuan dari suatu sumber perlu disitasi, baik dikutip langsung maupun ditulis dengan kata-kata sendiri." },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Proposal penelitian menunjukkan bahwa proyek Anda relevan, orisinal, layak, dan terencana dengan baik.",
      "Biasanya berisi judul, latar belakang, tujuan dan pertanyaan penelitian, tinjauan pustaka, metodologi, etika, jadwal, dan daftar pustaka.",
      "Proposal skripsi atau tesis sering 1.000–2.000 kata; proposal pendaftaran S2 dan S3 1.500–3.000 kata.",
      "Spesifiklah soal metode dan waktu: rencana yang samar adalah alasan paling umum proposal ditolak.",
    ],
    faqs: [
      { question: "Seberapa panjang proposal penelitian?", answer: "Sering 1.000 hingga 2.000 kata untuk skripsi atau tesis dan 1.500 hingga 3.000 kata untuk pendaftaran S2 atau S3. Selalu patuhi batas yang ditentukan." },
      { question: "Bagian apa yang paling penting dalam proposal?", answer: "Pertanyaan penelitian dan metodologi: penilai ingin melihat pertanyaan yang jelas dan cara realistis untuk menjawabnya." },
      { question: "Bolehkah mengubah penelitian setelah proposal disetujui?", answer: "Biasanya boleh, dalam batas wajar. Perubahan kecil itu normal; diskusikan perubahan besar dengan pembimbing dan jelaskan di metodologi." },
      { question: "Apakah proposal penelitian perlu daftar pustaka?", answer: "Ya. Proposal harus mengutip studi kunci yang menunjukkan celah dan mendukung metode Anda, dengan gaya sitasi yang dipakai program studi Anda." },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "Pendahuluan esai punya tiga bagian: kalimat pembuka, konteks, dan pernyataan tesis.",
      "Biasanya sekitar 10% dari esai: sekitar 100 kata untuk 1.000 kata, 200–250 kata untuk 2.500 kata.",
      "Akhiri dengan tesis yang jelas dan, untuk esai panjang, garis besar singkat strukturnya.",
      "Banyak penulis menulis pendahuluan paling akhir, setelah tahu apa yang diargumentasikan esai.",
    ],
    faqs: [
      { question: "Seberapa panjang pendahuluan esai?", answer: "Sekitar 10% dari total kata, biasanya satu paragraf untuk esai di bawah 3.000 kata." },
      { question: "Apa kalimat pembuka yang baik untuk esai akademik?", answer: "Fakta, statistik, contoh singkat, atau masalah yang relevan dan langsung mengarah ke topik Anda. Hindari definisi kamus dan pernyataan umum tentang sejarah." },
      { question: "Pendahuluan ditulis pertama atau terakhir?", answer: "Buat versi singkat dulu sebagai panduan, lalu tulis ulang di akhir agar sesuai dengan argumen akhir esai." },
      { question: "Bolehkah memakai kata \"saya\" di pendahuluan esai?", answer: "Tergantung bidang dan dosen. Esai reflektif sering memakainya; sebagian besar esai argumentatif lebih menyukai gaya impersonal." },
    ],
  },
};

export default qa;
