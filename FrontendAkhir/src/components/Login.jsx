// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const extractName = (data) => {
    // beberapa kemungkinan struktur response
    return (
      data?.user?.name ||
      data?.name ||
      data?.data?.user?.name ||
      (Array.isArray(data?.user) && data.user[0]?.name) ||
      data?.username ||
      ""
    );
  };

  const handleSubmit = async (e) => {
     setLoading(true);
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://pblweb01b02.cloud:3000/api/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      // debug: cek struktur response di console
      // console.log("Login response:", res.data);

      // token (fallbacks kalau nama field berbeda)
      const token = res.data?.token || res.data?.accessToken || res.data?.data?.token;
      if (token) localStorage.setItem("token", token);

      // ambil name dengan fallback, SIMPAN hanya jika ada
      const name = extractName(res.data);
      if (name) {
        localStorage.setItem("name", name);
      } else {
        // fallback: simpan email sebagai display name jika tidak ada 'name'
        const emailFallback = res.data?.user?.email || res.data?.email || "";
        if (emailFallback) {
          localStorage.setItem("name", emailFallback);
          console.warn("Name tidak ada di response — menyimpan email sebagai fallback.");
        } else {
          console.warn("Name tidak ditemukan pada response; tidak menyimpan key 'name' di localStorage.");
        }
      }

      // trigger supaya Navbar yang listen ke event storage update langsung
      window.dispatchEvent(new Event("storage"));

      alert("Login berhasil!");
      navigate("/DataMovie");
       setLoading(false);
    } catch (err) {
      console.error("Login error:", err?.response || err);
      setError("Email atau password salah.");
      // reset form agar user bisa input ulang tanpa reload
      setFormData({ email: "", password: "" });
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px" }}>
        <h2 className="mb-4 text-center text-success">Login</h2>

        <form onSubmit={handleSubmit}>
          {error && <div className="alert alert-danger">{error}</div>}

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3 position-relative">
            <label className="form-label">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(prev => !prev)}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-success w-100" disabled={loading}>
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <p className="mt-3 text-center">
          Belum punya akun? <Link to="/register" className="text-success fw-bold">Daftar di sini</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
