# Warta

Aplikasi pembaca artikel berbasis React Native dan Expo, dibuat untuk Tugas Praktikum Pemrograman Android (Kasus C: Warta).

## Fitur

- Daftar artikel dari DummyJSON (`/posts`) lengkap dengan avatar penulis, tag, jumlah suka, dilihat, dan lencana **Populer**
- Pencarian artikel berdasarkan judul atau tag serta pengurutan **Terpopuler** berdasarkan jumlah dilihat
- Menandai artikel yang disukai dengan penyimpanan lokal permanen menggunakan `AsyncStorage`
- Filter tampilan **Semua** dan **Disukai**
- Halaman detail artikel lengkap beserta daftar komentar (`/posts/{id}/comments`)

## Cara Menjalankan

1. Jalankan `npm install`
2. Jalankan `npx expo start`, lalu scan QR code dengan Expo Go

## Tampilan

![Beranda Warta](dokumentasi/tugas-4.png)
