import { useState } from 'react';

const DAFTAR_KELAS = ['SE-47-01', 'SE-47-02', 'IF-47-01', 'SI-47-01'];
const DAFTAR_STATUS = ['Hadir', 'Izin', 'Sakit', 'Alpha'];

/**
 * Komponen FormTambahMahasiswa menyediakan form controlled component
 * untuk mencatat kehadiran mahasiswa baru ke dalam daftar.
 */
function FormTambahMahasiswa({ onTambahMahasiswa }) {
  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('SE-47-01');
  const [status, setStatus] = useState('Hadir');
  const [keterangan, setKeterangan] = useState('');
  const [pesanError, setPesanError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const nimBersih = nim.trim();
    const namaBersih = nama.trim();

    if (!nimBersih || !namaBersih) {
      setPesanError('NIM dan Nama Mahasiswa wajib diisi.');
      return;
    }

    onTambahMahasiswa({
      nim: nimBersih,
      nama: namaBersih,
      kelas,
      status,
      keterangan: keterangan.trim() || '-',
    });

    setNim('');
    setNama('');
    setKelas('SE-47-01');
    setStatus('Hadir');
    setKeterangan('');
    setPesanError('');
  };

  return (
    <section className="app-card p-4 h-100">
      <h2 className="h5 fw-bold mb-1">Catat Kehadiran Mahasiswa</h2>
      <p className="text-muted small mb-3">
        Lengkapi data mahasiswa lalu tekan tombol Tambah.
      </p>

      {pesanError && (
        <div className="alert alert-danger py-2 small" role="alert">
          {pesanError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="input-nim" className="form-label small fw-semibold">
            NIM
          </label>
          <input
            id="input-nim"
            type="text"
            className="form-control"
            placeholder="Contoh: 103022400045"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="input-nama" className="form-label small fw-semibold">
            Nama Mahasiswa
          </label>
          <input
            id="input-nama"
            type="text"
            className="form-control"
            placeholder="Contoh: Nadia Kusuma Putri"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div className="row g-2 mb-3">
          <div className="col-sm-6">
            <label htmlFor="input-kelas" className="form-label small fw-semibold">
              Kelas
            </label>
            <select
              id="input-kelas"
              className="form-select"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
            >
              {DAFTAR_KELAS.map((itemKelas) => (
                <option key={itemKelas} value={itemKelas}>
                  {itemKelas}
                </option>
              ))}
            </select>
          </div>

          <div className="col-sm-6">
            <label htmlFor="input-status" className="form-label small fw-semibold">
              Status Kehadiran
            </label>
            <select
              id="input-status"
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {DAFTAR_STATUS.map((itemStatus) => (
                <option key={itemStatus} value={itemStatus}>
                  {itemStatus}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="input-keterangan" className="form-label small fw-semibold">
            Keterangan (Opsional)
          </label>
          <input
            id="input-keterangan"
            type="text"
            className="form-control"
            placeholder="Contoh: Hadir tepat waktu / Surat izin"
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 fw-semibold">
          Tambah
        </button>
      </form>
    </section>
  );
}

export default FormTambahMahasiswa;
