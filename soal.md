Berikut terjemahan lengkap ke dalam Bahasa Indonesia:

Tugas Take-Home: Aplikasi Todo dengan React
Ringkasan Proyek

Buat sebuah aplikasi Todo List menggunakan React yang menunjukkan pemahamanmu terhadap konsep dasar React yang dipelajari pada minggu pertama kursus React Programmer. Aplikasi harus fungsional, terstruktur dengan baik, dan diselesaikan dalam waktu 6 jam kerja.

Persyaratan Proyek
Fitur Inti (Wajib Diimplementasikan)

Menambahkan Todo Baru

Field input untuk memasukkan teks todo baru.

Tombol submit atau tekan tombol Enter untuk menambahkan todo.

Reset/bersihkan input setelah menambahkan.

Menampilkan Daftar Todo

Tampilkan semua todo dalam format daftar.

Setiap todo menampilkan teks dan status penyelesaiannya.

Gunakan perenderan list yang benar dengan key unik untuk tiap item.

Toggle Status Todo

Checkbox atau elemen yang bisa diklik untuk menandai todo sebagai selesai/belum selesai.

Indikasi visual untuk todo yang sudah selesai (mis. teks dicoret).

Hapus Todo

Tombol hapus pada setiap item todo.

Menghapus todo dari daftar saat tombol diklik.

Filter Todo

Tiga opsi filter: All (Semua), Active (Aktif), Completed (Selesai).

Tombol filter yang memperbarui daftar yang ditampilkan.

Tampilkan state filter yang sedang aktif.

Persyaratan Teknis

Gunakan komponen fungsional React.

Kelola state menggunakan hook useState.

Gunakan props untuk meneruskan data antar komponen.

Terapkan conditional rendering.

Gunakan JSX untuk semua elemen UI.

Terapkan styling menggunakan minimal dua metode berbeda (mis. inline styles, class CSS, atau CSS Modules).

Pastikan desain responsif untuk tampilan mobile dan desktop.

Struktur Proyek (contoh)
todo-app/
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx
│   │   ├── TodoList.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoFilter.jsx
│   ├── App.jsx
│   ├── index.jsx
│   └── App.css (atau CSS Modules)
├── package.json
└── README.md

Kriteria Penerimaan

Aplikasi berjalan tanpa error.

Semua fitur inti telah diimplementasikan dan berfungsi.

Kode terstruktur rapi dan mengikuti praktik terbaik React.

Komponen terpisah dengan benar dan dapat digunakan ulang.

State dikelola dengan benar menggunakan useState.

Props digunakan secara tepat untuk aliran data.

JSX digunakan dengan benar untuk render.

Styling diterapkan dan bersifat responsif.

Tidak ada error atau peringatan di console.

Sistem Penilaian

Fungsionalitas (40 poin)

Menambah Todo: 8 poin

Menampilkan Daftar Todo: 8 poin

Toggle Penyelesaian: 8 poin

Hapus Todo: 8 poin

Filter Todo: 8 poin

Kualitas Kode (30 poin)

Struktur Komponen: 10 poin

Manajemen State: 10 poin

Penggunaan Props: 10 poin

Implementasi Konsep React (20 poin)

Penggunaan JSX: 5 poin

Conditional Rendering: 5 poin

Perenderan List dengan Keys: 5 poin

Implementasi Hooks: 5 poin

Styling & UI (10 poin)

Desain Visual: 5 poin

Desain Responsif: 5 poin

Total: 100 poin

Skala Penilaian

90-100: Excellent — Semua persyaratan terpenuhi dengan kode berkualitas tinggi

80-89: Good — Sebagian besar persyaratan terpenuhi dengan kualitas kode yang baik

70-79: Satisfactory — Fungsionalitas inti bekerja tetapi perlu perbaikan

Di bawah 70: Perlu perbaikan signifikan

Instruksi Pengumpulan

Buat repositori GitHub baru untuk proyek ini.

Implementasikan aplikasi Todo mengikuti persyaratan.

Sertakan README.md yang berisi:

Deskripsi proyek

Cara menjalankan aplikasi

Fitur yang diimplementasikan

Catatan tambahan (jika ada)

Kirim link repositori GitHub.

Pastikan aplikasi dapat dijalankan dengan:

npm install
npm start

Batas Waktu

Selesaikan proyek ini dalam 6 jam waktu pengembangan aktif. Fokus terlebih dahulu pada fungsionalitas inti, baru tambahkan styling dan penyempurnaan setelahnya.

Catatan

Gunakan Create React App atau Vite untuk setup proyek.

Kamu boleh menggunakan library tambahan bila diperlukan, tetapi fungsionalitas inti harus dibangun dengan React murni (vanilla React).

Perhatikan praktik terbaik React dan aspek performa.

Uji aplikasi secara menyeluruh sebelum mengumpulkan.