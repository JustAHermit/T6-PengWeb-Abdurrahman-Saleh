/**
 * Komponen RingkasanPresensi menampilkan statistik jumlah kehadiran mahasiswa
 * berdasarkan total mahasiswa dan masing-masing kategori status.
 */
function RingkasanPresensi({
  total,
  jumlahHadir,
  jumlahIzin,
  jumlahSakit,
  jumlahAlpha,
}) {
  const persentaseHadir = total > 0 ? Math.round((jumlahHadir / total) * 100) : 0;

  const daftarStatistik = [
    {
      label: 'Total Mahasiswa',
      nilai: total,
      aksen: 'text-primary',
      keterangan: `${persentaseHadir}% tingkat kehadiran`,
    },
    {
      label: 'Hadir',
      nilai: jumlahHadir,
      aksen: 'text-success',
      keterangan: 'Mengikuti kelas',
    },
    {
      label: 'Izin',
      nilai: jumlahIzin,
      aksen: 'text-info',
      keterangan: 'Dengan keterangan',
    },
    {
      label: 'Sakit',
      nilai: jumlahSakit,
      aksen: 'text-warning',
      keterangan: 'Berhalangan sakit',
    },
    {
      label: 'Alpha',
      nilai: jumlahAlpha,
      aksen: 'text-danger',
      keterangan: 'Tanpa keterangan',
    },
  ];

  return (
    <section aria-label="Ringkasan Presensi" className="mb-4">
      <div className="row g-3">
        {daftarStatistik.map((item) => (
          <div key={item.label} className="col-6 col-md">
            <div className="stat-card p-3 h-100">
              <div className="small text-secondary fw-medium">{item.label}</div>
              <div className={`fs-3 fw-bold my-1 ${item.aksen}`}>{item.nilai}</div>
              <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                {item.keterangan}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RingkasanPresensi;
