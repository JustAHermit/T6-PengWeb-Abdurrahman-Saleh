const BADGE_STATUS = {
  Hadir: 'bg-success-subtle text-success border border-success-subtle',
  Izin: 'bg-info-subtle text-info-emphasis border border-info-subtle',
  Sakit: 'bg-warning-subtle text-warning-emphasis border border-warning-subtle',
  Alpha: 'bg-danger-subtle text-danger border border-danger-subtle',
};

const OPSI_STATUS = ['Hadir', 'Izin', 'Sakit', 'Alpha'];

function ambilInisial(nama) {
  return nama
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((kata) => kata[0].toUpperCase())
    .join('');
}

/**
 * Komponen KartuMahasiswa menampilkan detail satu mahasiswa beserta
 * kontrol cepat untuk mengubah status kehadiran atau menghapus data.
 */
function KartuMahasiswa({ mahasiswa, onUbahStatus, onHapus }) {
  const { id, nim, nama, kelas, status, keterangan, waktuCatat } = mahasiswa;
  const kelasBadge = BADGE_STATUS[status] || 'bg-secondary-subtle text-secondary';

  return (
    <article className="student-card p-3">
      <div className="d-flex flex-column flex-sm-row justify-content-between gap-3">
        <div className="d-flex align-items-start gap-3">
          <div className="avatar-initials" aria-hidden="true">
            {ambilInisial(nama)}
          </div>

          <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
              <h3 className="h6 fw-bold mb-0">{nama}</h3>
              <span className={`badge rounded-pill ${kelasBadge}`}>{status}</span>
            </div>

            <div className="text-muted small mb-1">
              <span className="fw-medium text-dark">NIM:</span> {nim}
              <span className="mx-2">&bull;</span>
              <span className="fw-medium text-dark">Kelas:</span> {kelas}
              <span className="mx-2">&bull;</span>
              <span>Dicatat {waktuCatat}</span>
            </div>

            {keterangan && keterangan !== '-' && (
              <div className="small text-secondary">
                Catatan: {keterangan}
              </div>
            )}
          </div>
        </div>

        <div className="d-flex align-items-center gap-2 align-self-sm-center">
          <select
            aria-label={`Ubah status kehadiran ${nama}`}
            className="form-select form-select-sm"
            style={{ width: 'auto' }}
            value={status}
            onChange={(e) => onUbahStatus(id, e.target.value)}
          >
            {OPSI_STATUS.map((opsi) => (
              <option key={opsi} value={opsi}>
                {opsi}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => onHapus(id)}
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}

export default KartuMahasiswa;
