# Prompt Perbaikan Sistem Posyandu

1. Pelajari deskripsi sistem dan hak akses di atas.
2. Cocokkan setiap hak akses dengan struktur folder dan file HTML berikut.
3. Identifikasi halaman yang belum ada atau belum sesuai dengan kebutuhan role.
4. Lengkapi halaman untuk setiap role agar semua fitur sesuai dengan hak akses yang sudah didefinisikan.
5. Pastikan struktur halaman konsisten, profesional, dan user-friendly.
6. Perbaiki seluruh tampilan komponen di semua halaman, termasuk navbar, sidebar, content, dan footer agar lebih konsisten, profesional, serta user-friendly.

## Deskripsi Hak Akses

**Admin**

- Mengelola semua user
- Mengelola jadwal dan pengumuman
- Melihat semua data dan laporan
- Melakukan backup data

**Kader Posyandu**

- Input data peserta
- Input hasil penimbangan dan imunisasi
- Input catatan pemeriksaan
- Mengirim reminder ke peserta
- Melihat data peserta yang ditangani

**Ketua Posyandu / Pendamping Puskesmas**

- Melihat semua data posyandu
- Melihat laporan lengkap
- Membuat pengumuman
- Mengekspor laporan

**Staff Kelurahan**

- Melihat laporan dan statistik
- Mengekspor data untuk keperluan administratif kelurahan

---

## Instruksi

Lengkapi halaman yang masih kurang sesuai dengan struktur project berikut:
├── admin/
│ ├── dashboard.html
│ ├── manage-users.html
│ ├── manage-announcement.html
│ ├── manage-schedule.html
│ └── profile.html
│
├── kader/
│ ├── dashboard.html
│ ├── data-peserta.html
│ ├── input-kegiatan.html
│ ├── send-reminder.html
│ └── profile.html
│
├── ketua/
│ ├── dashboard.html
│ ├── laporan-lengkap.html
│ ├── manage-announcement.html
│ ├── data-overview.html
│ └── profile.html
│
├── staf/
│ ├── dashboard.html
│ ├── laporan-kelurahan.html
│ ├── statistik-wilayah.html
│ └── profile.html
