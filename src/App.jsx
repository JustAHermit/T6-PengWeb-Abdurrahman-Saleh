import { useState } from 'react';
import DaftarMahasiswa from './components/DaftarMahasiswa';
import FormTambahMahasiswa from './components/FormTambahMahasiswa';
import HeaderPresensi from './components/HeaderPresensi';
import RingkasanPresensi from './components/RingkasanPresensi';

const DATA_AWAL_MAHASISWA = [
  {
    id: 'mhs-103022400011',
    nim: '103022400011',
    nama: 'Aulia Rahman Hakim',
    kelas: 'SE-47-01',
    status: 'Hadir',
    keterangan: 'Hadir tepat waktu di ruang A204',
    waktuCatat: '08:02',
  },
  {
    id: 'mhs-103022400023',
    nim: '103022400023',
    nama: 'Rizky Pratama Putra',
    kelas: 'SE-47-01',
    status: 'Hadir',
    keterangan: 'Mengikuti praktikum React',
    waktuCatat: '08:05',
  },
  {
    id: 'mhs-103022400037',
    nim: '103022400037',
    nama: 'Dina Larasati',
    kelas: 'SE-47-02',
    status: 'Izin',
    keterangan: 'Mengikuti lomba karya tulis ilmiah',
    waktuCatat: '07:50',
  },
  {
    id: 'mhs-103022400052',
    nim: '103022400052',
    nama: 'Fajar Nugroho',
    kelas: 'IF-47-01',
    status: 'Sakit',
    keterangan: 'Melampirkan surat keterangan dokter',
    waktuCatat: '07:45',
  },
];

function ambilWaktuSekarang() {
  return new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function App() {
  const [daftarMahasiswa, setDaftarMahasiswa] = useState(DATA_AWAL_MAHASISWA);

  const handleTambahMahasiswa = (dataBaru) => {
    const mahasiswaBaru = {
      id: `mhs-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...dataBaru,
      waktuCatat: ambilWaktuSekarang(),
    };

    setDaftarMahasiswa((prev) => [mahasiswaBaru, ...prev]);
  };

  const handleUbahStatus = (id, statusBaru) => {
    setDaftarMahasiswa((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: statusBaru } : item
      )
    );
  };

  const handleHapusMahasiswa = (id) => {
    setDaftarMahasiswa((prev) => prev.filter((item) => item.id !== id));
  };

  const handleKosongkanDaftar = () => {
    setDaftarMahasiswa([]);
  };

  const jumlahHadir = daftarMahasiswa.filter((m) => m.status === 'Hadir').length;
  const jumlahIzin = daftarMahasiswa.filter((m) => m.status === 'Izin').length;
  const jumlahSakit = daftarMahasiswa.filter((m) => m.status === 'Sakit').length;
  const jumlahAlpha = daftarMahasiswa.filter((m) => m.status === 'Alpha').length;

  return (
    <div className="container py-4 py-md-5" style={{ maxWidth: '1080px' }}>
      <HeaderPresensi
        judul="Presensi Kehadiran Mahasiswa"
        subjudul="Pantau dan catat status kehadiran mahasiswa secara langsung pada sesi perkuliahan."
        mataKuliah="Pemrograman Web Lanjut"
        pertemuan="Pertemuan 6"
        tanggal="2 Desember 2026"
      />

      <RingkasanPresensi
        total={daftarMahasiswa.length}
        jumlahHadir={jumlahHadir}
        jumlahIzin={jumlahIzin}
        jumlahSakit={jumlahSakit}
        jumlahAlpha={jumlahAlpha}
      />

      <div className="row g-4 align-items-stretch">
        <div className="col-lg-4">
          <FormTambahMahasiswa onTambahMahasiswa={handleTambahMahasiswa} />
        </div>

        <div className="col-lg-8">
          <DaftarMahasiswa
            daftarMahasiswa={daftarMahasiswa}
            onUbahStatus={handleUbahStatus}
            onHapusMahasiswa={handleHapusMahasiswa}
            onKosongkanDaftar={handleKosongkanDaftar}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
