import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { useParams, useNavigate } from "react-router-dom";

export default function LayananForm() {
  // ================== STATE ==================
  const [loading, setLoading] = useState(false); // Loading indicator
  const [layanan, setLayanan] = useState([]); // Daftar semua layanan
  const [jenis_layanan, setJenis_layanan] = useState(""); // Input jenis layanan
  const [harga_per_kg, setHarga_per_kg] = useState(""); // Input harga per kg
  const { id } = useParams(); // Ambil id dari URL jika edit
  const navigate = useNavigate();

  // ================== EFFECT ==================
  // Fetch daftar layanan saat component mount
  // Jika id ada, fetch data layanan untuk edit
  useEffect(() => {
    fetchLayanan();
    if (id) {
      fetchLayananById();
    }
  }, [id]);

  // ================== FETCH LAYANAN BY ID ==================
  const fetchLayananById = async () => {
    try {
      const res = await axios.get(`http://localhost:3333/api/layanan/${id}`);
      const data = res.data;

      // Data yang dikirim controller sekarang adalah objek, bukan array
      setJenis_layanan(data.jenis_layanan);
      setHarga_per_kg(data.harga_per_kg);
    } catch (err) {
      console.error("Gagal fetch layanan by ID:", err);
    }
  };

  // ================== FETCH SEMUA LAYANAN ==================
  const fetchLayanan = async () => {
    try {
      setLoading(true); // Set loading sebelum request
      const res = await axios.get("http://localhost:3333/api/layanan");
      setLayanan(res.data); // Simpan data layanan ke state
      setLoading(false);
    } catch (err) {
      console.error("Gagal fetch layanan:", err);
      setLoading(false);
    }
  };

  // ================== HANDLE SUBMIT ==================
  // Bisa untuk tambah baru atau edit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Payload sesuai field database & controller
    const payload = {
      jenis_layanan,
      harga_per_kg,
    };

    try {
      if (id) {
        // Mode EDIT → PUT
        await axios.put(`http://localhost:3333/api/layanan/${id}`, payload);
        alert("✅ Data Layanan berhasil diubah");
      } else {
        // Mode TAMBAH → POST
        await axios.post("http://localhost:3333/api/layanan", payload);
        alert("✅ Data Layanan berhasil ditambah");
        // Reset form
        setJenis_layanan("");
        setHarga_per_kg("");
      }

      // Refresh daftar layanan & navigasi ke halaman DataLayanan
      fetchLayanan();
      navigate("/DataLayanan");
    } catch (err) {
      console.error("Gagal menyimpan data layanan:", err);
      alert("❌ Gagal menyimpan data");
    }
  };

  // ================== RENDER ==================
  return (
    <div className="container mt-1">
      <div className="card shadow mb-4">
        <div className="card-header bg-dark text-white">
          <h5 className="mb-0">{id ? "Edit Layanan" : "Tambah Layanan"}</h5>
        </div>
        <div className="card-body">
          {loading && <p>Loading Jenis Layanan...</p>}

          <form onSubmit={handleSubmit}>
            {/* Input Jenis Layanan */}
            <div className="mb-3">
              <input
                placeholder="Jenis Pelayanan"
                type="text"
                className="form-control"
                value={jenis_layanan}
                onChange={(e) => setJenis_layanan(e.target.value)}
                required
              />
            </div>

            {/* Input Harga per Kg */}
            <div className="mb-3">
              <input
                placeholder="Harga per Kg"
                type="number"
                className="form-control"
                value={harga_per_kg}
                onChange={(e) => setHarga_per_kg(e.target.value)}
                required
                min={1}
              />
            </div>

            

            {/* Tombol Submit */}
            <button type="submit" className="btn btn-success">
              {id ? "Update" : "Tambah"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
