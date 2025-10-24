import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function DataLayanan() {
  // ================== STATE ==================
  const [loading, setLoading] = useState(false); // indikator loading
  const [layanan, setLayanan] = useState([]); // daftar layanan
  const [searchQuery, setSearchQuery] = useState(""); // input search

  // ================== EFFECT ==================
  // fetch semua layanan saat component mount
  useEffect(() => {
    fetchLayanan();
  }, []);

  // ================== FORMAT RUPIAH ==================
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 2,
    }).format(number);
  };

  // ================== FETCH SEMUA LAYANAN ==================
  const fetchLayanan = async () => {
    try {
      setLoading(true); // set loading true sebelum request
      const res = await axios.get("http://localhost:3333/api/layanan");
      setLayanan(res.data); // simpan data layanan ke state
      setLoading(false);
    } catch (err) {
      console.error("Gagal fetch layanan:", err);
      setLoading(false);
    }
  };

  // ================== DELETE LAYANAN ==================
  const handleHapus = async (id) => {
    // konfirmasi sebelum hapus
    if (!window.confirm("Yakin ingin menghapus layanan ini?")) return;

    try {
      await axios.delete(`http://localhost:3333/api/layanan/${id}`);
      alert("Data layanan berhasil dihapus");
      fetchLayanan(); // refresh daftar layanan setelah hapus
    } catch (err) {
      alert("Gagal menghapus layanan");
      console.error(err);
    }
  };

  // ================== FILTER LAYANAN BERDASARKAN SEARCH ==================
  const filteredLayanan = layanan.filter((m) =>
    m.jenis_layanan.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ================== RENDER ==================
  return (
    <div className="card">
      {/* Header */}
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Data Layanan</h5>
      </div>

      {/* Kontrol Tambah & Search */}
      <div className="container text-center">
        <div className="row">
          <div className="col d-flex">
            {/* Tombol Tambah Layanan */}
            <button type="button" className="btn btn-primary mt-3">
              <Link className="nav-link text-white" to="/layanan">
                Tambah Data
              </Link>
            </button>
          </div>
          <div className="col">
            {/* Input Search */}
            <input
              className="form-control mt-3"
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table Data Layanan */}
      <div className="card-body">
        {loading && <p>Loading daftar layanan...</p>}

        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Jenis Layanan</th>
              <th>Harga /Kg</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredLayanan.length > 0 ? (
              filteredLayanan.map((m) => (
                <tr key={m.id}>
                  <td>{m.jenis_layanan}</td>
                  <td>{formatRupiah(m.harga_per_kg)}</td>
                  <td>
                    {/* Tombol Edit */}
                    <button className="btn btn-primary btn-sm me-2">
                      <Link className="nav-link text-white" to={`/layanan/${m.id}`}>
                        Edit
                      </Link>
                    </button>
                    {/* Tombol Hapus */}
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleHapus(m.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center">
                  Tidak ditemukan layanan yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataLayanan;
