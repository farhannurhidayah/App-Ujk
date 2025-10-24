import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Pemesanan() {
  const [layanan, setLayanan] = useState([]);
  const [nama_pelanggan, setNamaPelanggan] = useState("");
  const [no_hp, setNoHp] = useState("");
  const [berat, setBerat] = useState("");
  const [layananId, setLayananId] = useState("");
  const [total_harga, setTotalHarga] = useState(0);
  const [loading, setLoading] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ ENDPOINT BENAR: /api/layanan
  const fetchLayanan = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3333/api/layanan");
      setLayanan(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Gagal fetch layanan:", err);
      setLoading(false);
    }
  };

  // ✅ ENDPOINT BENAR: /api/pemesanan/:id
  const fetchPemesananById = async () => {
    try {
      if (!id) return;
      const res = await axios.get(`http://localhost:3333/api/pemesanan/${id}`);
      const data = res.data;

      setNamaPelanggan(data.nama_pelanggan);
      setNoHp(data.no_hp);
      setBerat(data.berat);
      setLayananId(data.layanan_id);
      setTotalHarga(data.total_harga);
    } catch (err) {
      console.error("Gagal fetch pemesanan:", err);
    }
  };

  useEffect(() => {
    if (layananId && berat) {
      const layananObj = layanan.find((l) => l.id === parseInt(layananId));
      if (layananObj) {
        setTotalHarga(parseFloat(berat) * parseFloat(layananObj.harga_per_kg));
      }
    }
  }, [layananId, berat, layanan]);

  useEffect(() => {
    fetchLayanan();
    fetchPemesananById();
  }, [id]);

  // ✅ INI YANG UTAMA - PASTIKAN ENDPOINT BENAR
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      nama_pelanggan,
      no_hp,
      berat: parseFloat(berat),
      layanan_id: parseInt(layananId),
      total_harga: parseFloat(total_harga),
    };



    try {
      if (id) {
        // ✅ BENAR: /api/pemesanan/:id
        await axios.put(`http://localhost:3333/api/pemesanan/${id}`, payload);
        alert("✅ Pemesanan berhasil diupdate");
      } else {
        // ✅ BENAR: /api/pemesanan
        await axios.post("http://localhost:3333/api/pemesanan", payload);
        alert("✅ Pemesanan berhasil ditambah");
      }

      // Reset form
      setNamaPelanggan("");
      setNoHp("");
      setBerat("");
      setLayananId("");
      setTotalHarga(0);

      // Redirect
      navigate("/DataPemesanan");
    } catch (err) {
      console.error("❌ Error detail:", err);
      console.error("📄 Response error:", err.response?.data);
      alert(
        "❌ Gagal menyimpan data: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  return (
    <div className="container mt-3">
      <div className="card shadow">
        <div className="card-header bg-dark text-white">
          <h5>{id ? "Edit Pemesanan" : "Tambah Pemesanan"}</h5>
        </div>
        <div className="card-body">
          {loading && <p>Loading...</p>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Nama Pelanggan"
                value={nama_pelanggan}
                onChange={(e) => setNamaPelanggan(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="No Handphone"
                value={no_hp}
                onChange={(e) => setNoHp(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="number"
                className="form-control"
                placeholder="Berat Pakaian (kg)"
                value={berat}
                onChange={(e) => setBerat(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <select
                className="form-select"
                value={layananId}
                onChange={(e) => setLayananId(e.target.value)}
                required
              >
                <option value="">-- Pilih Layanan --</option>
                {layanan.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.jenis_layanan} ({l.harga_per_kg}/Kg)
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Total Harga"
                value={total_harga}
                readOnly
              />
            </div>

            <button type="submit" className="btn btn-success">
              {id ? "Update" : "Tambah"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Pemesanan;
