import KartuMahasiswa from './KartuMahasiswa';

/**
 * Komponen DaftarMahasiswa merender daftar KartuMahasiswa menggunakan .map()
 * dan menampilkan pesan conditional rendering saat daftar masih kosong.
 */
function DaftarMahasiswa({
  daftarMahasiswa,
  onUbahStatus,
  onHapusMahasiswa,
  onKosongkanDaftar,
}) {
  return (
    <section className="app-card p-4 h-100">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 className="h5 fw-bold mb-0">Daftar Kehadiran Mahasiswa</h2>
          <p className="text-muted small mb-0">
            Menampilkan {daftarMahasiswa.length} data mahasiswa tercatat
          </p>
        </div>

        {daftarMahasiswa.length > 0 && (
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={onKosongkanDaftar}
          >
            Kosongkan Daftar
          </button>
        )}
      </div>

      {daftarMahasiswa.length === 0 ? (
        <div className="empty-state-box text-center py-5 px-3">
          <p className="fw-semibold text-secondary mb-1">
            Belum ada data Mahasiswa
          </p>
          <p className="text-muted small mb-0">
            Tambahkan data kehadiran mahasiswa melalui formulir di samping.
          </p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {daftarMahasiswa.map((mahasiswa) => (
            <KartuMahasiswa
              key={mahasiswa.id}
              mahasiswa={mahasiswa}
              onUbahStatus={onUbahStatus}
              onHapus={onHapusMahasiswa}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default DaftarMahasiswa;
