/**
 * Komponen HeaderPresensi menampilkan judul aplikasi serta informasi
 * mata kuliah, pertemuan, dan tanggal perkuliahan yang diterima via props.
 */
function HeaderPresensi({ judul, subjudul, mataKuliah, pertemuan, tanggal }) {
  return (
    <header className="header-banner p-4 mb-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <div>
          <span className="badge bg-light text-primary fw-semibold mb-2">
            {mataKuliah}
          </span>
          <h1 className="h3 fw-bold mb-1">{judul}</h1>
          <p className="mb-0 text-white-50">{subjudul}</p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <div className="bg-white bg-opacity-10 rounded-3 px-3 py-2 text-start">
            <div className="small text-white-50">Pertemuan</div>
            <div className="fw-semibold">{pertemuan}</div>
          </div>
          <div className="bg-white bg-opacity-10 rounded-3 px-3 py-2 text-start">
            <div className="small text-white-50">Tanggal</div>
            <div className="fw-semibold">{tanggal}</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default HeaderPresensi;
