import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Backend'e istek at
      const response = await axios.post("http://127.0.0.1:8000/login", {
        username: username,
        password: password,
      });

      // Token'ı kaydet (İlerde işimize yarar)
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user_id", response.data.user_id);
      
      // Başarılıysa biletler sayfasına git
      navigate("/tickets");
    } catch (err) {
      setError("Giriş başarısız! Kullanıcı adı: ahmet, Şifre: 123 deneyin.");
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>Helpdesk Giriş</h2>
      <form onSubmit={handleLogin} style={{ display: "inline-block", textAlign: "left" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Kullanıcı Adı:</label><br />
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Şifre:</label><br />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit">Giriş Yap</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Login;