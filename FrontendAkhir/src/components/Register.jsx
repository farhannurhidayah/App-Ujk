import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [name, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverMsg, setServerMsg] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Nama wajib diisi.";
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Email tidak valid.";
    if (password.length < 6) e.password = "Password minimal 6 karakter.";
    if (!agree) e.agree = "Harap setujui syarat & ketentuan.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async (ev) => {
    ev.preventDefault();
    setServerMsg(null);
    setSuccess(false);

    if (!validate()) return;

    try {
      const resp = await axios.post("http://pblweb01b02.cloud:3000/api/auth/register", {
        name,
        email,
        password,
      });

      setSuccess(true);
      setServerMsg("Register berhasil!");
      setErrors({});
      console.log(resp.data);
      navigate("/Login")
    } catch (err) {
      console.error(err);
      const serverError =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        (typeof err?.response?.data === "string"
          ? err.response.data
          : "Terjadi error pada server.");

      setServerMsg(serverError);

      if (err?.response?.data?.errors) {
        setErrors(err.response.data.errors);
      }
    }
  };

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="card shadow-lg p-4" style={{ maxWidth: "450px", width: "100%" }}>
        <h2 className="mb-4 text-center text-success">Register</h2>

        {serverMsg && (
          <div
            className={`alert ${success ? "alert-success" : "alert-danger"}`}
            role="alert"
          >
            {serverMsg}
          </div>
        )}

        <form onSubmit={handleRegister} noValidate>
          <div className="mb-3">
            <label className="form-label">Nama</label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={name}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan nama lengkap"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@contoh.com"
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              aria-describedby="passwordHelp"
            />
            {errors.password ? (
              <div className="invalid-feedback">{errors.password}</div>
            ) : (
              <div id="passwordHelp" className="form-text">
                Gunakan minimal 6 karakter.
              </div>
            )}
          </div>

          {/* Checkbox syarat & ketentuan */}
          <div className="form-check mb-3">
            <input
              className={`form-check-input ${errors.agree ? "is-invalid" : ""}`}
              type="checkbox"
              id="agreeCheck"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="agreeCheck">
              Saya setuju dengan <a href="#">syarat & ketentuan</a>
            </label>
            {errors.agree && <div className="invalid-feedback d-block">{errors.agree}</div>}
          </div>

          <button type="submit" className="btn btn-success w-100">
            Daftar
          </button>
        </form>

        {/* Link ke login */}
        <p className="mt-3 text-center">
          Sudah punya akun?{" "}
          <a href="/login" className="text-decoration-none">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;
