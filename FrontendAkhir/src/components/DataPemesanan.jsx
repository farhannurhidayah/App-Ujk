import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function DataPemesanan() {
  // ================== STATE ==================
  const [loading, setLoading] = useState(false); // Loading indicator
  const [layanan, setLayanan] = useState([]); // Daftar layanan
  const [pemesanan, setPemesanan] = useState([]); // List pemesanan
  const [searchQuery, setSearchQuery] = useState(""); // Input search

  // ================== EFFECT ==================
  // Fetch data saat component mount
  useEffect(() => {
    fetchLayanan(); // Ambil daftar layanan
    fetchPemesanan(); // Ambil semua pemesanan
  }, []);

  // ================== FORMAT RUPIAH ==================
  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 2,
    }).format(number);

  // ================== FILTER PEMESANAN ==================
  // Filter pemesanan berdasarkan nama pelanggan
  const filteredPemesanan = pemesanan.filter((m) =>
    m.nama_pelanggan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ================== FETCH SEMUA LAYANAN ==================
  const fetchLayanan = async () => {
    try {
      setLoading(true); // set loading true saat fetch
      const res = await axios.get("http://localhost:3333/api/layanan"); // ambil layanan dari backend
      setLayanan(res.data); // simpan ke state
      setLoading(false); // selesai loading
    } catch (err) {
      console.error("Gagal fetch layanan:", err);
      setLoading(false); // matikan loading walaupun error
    }
  };

  // ================== FETCH SEMUA PEMESANAN ==================
  const fetchPemesanan = async () => {
    try {
      const res = await axios.get("http://localhost:3333/api/pemesanan"); // ambil semua pemesanan
      setPemesanan(res.data); // simpan data ke state
    } catch (err) {
      console.error("Gagal fetch pemesanan:", err);
    }
  };

  // ================== HAPUS PEMESANAN ==================
  const handleHapus = async (id) => {
    if (!window.confirm("Yakin ingin menghapus pemesanan ini?")) return; // konfirmasi user

    try {
      await axios.delete(`http://localhost:3333/api/pemesanan/${id}`); // hapus berdasarkan id
      alert("✅ Data berhasil dihapus");
      fetchPemesanan(); // refresh data setelah hapus
    } catch (err) {
      console.error("Gagal menghapus pemesanan:", err);
      alert("❌ Gagal menghapus data");
    }
  };

  // ================== RENDER ==================
  return (
    <div className="card">
      {/* Header Card */}
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Data Pemesanan</h5>
      </div>

      {/* Tombol Tambah & Search */}
      <div className="container text-center mt-3">
        <div className="row">
          {/* Tombol Tambah */}
          <div className="col d-flex">
            <Link className="btn btn-primary" to="/Pemesanan">
              Tambah Data
            </Link>
          </div>

          {/* Input Search */}
          <div className="col">
            <input
              className="form-control"
              type="search"
              placeholder="Cari Nama Pelanggan"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table Pemesanan */}
      <div className="card-body">
        <table className="table table-bordered table-striped mt-3">
          <thead>
            <tr>
              <th>Nama Pelanggan</th>
              <th>No Handphone</th>
              <th>Total Harga</th>
              <th>Berat</th>
              <th>Jenis Layanan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredPemesanan.length > 0 ? (
              filteredPemesanan.map((m) => {
                // Ambil nama layanan berdasarkan layanan_id
                const layananObj = layanan.find((l) => l.id === m.layanan_id);

                return (
                  <tr key={m.id}>
                    <td>{m.nama_pelanggan}</td>
                    <td>{m.no_hp}</td>
                    <td>{formatRupiah(m.total_harga)}</td>
                    <td>{`${m.berat} Kg`}</td>
                    <td>{layananObj ? layananObj.jenis_layanan : "-"}</td>
                    <td>
                      {/* Tombol Edit */}
                      <Link
                        className="btn btn-primary btn-sm me-2"
                        to={`/Pemesanan/${m.id}`}
                      >
                        Edit
                      </Link>

                      {/* Tombol Hapus */}
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleHapus(m.id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  Tidak ada data pemesanan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataPemesanan;
