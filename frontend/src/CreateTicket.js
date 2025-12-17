import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Login olurken kaydettiğimiz user_id'yi alıyoruz
    const userId = localStorage.getItem("user_id");

    try {
      // Backend'e veriyi gönderiyoruz
      // Not: Backend kodumuz user_id'yi query parametresi olarak bekliyor
      await axios.post(`http://127.0.0.1:8000/tickets?user_id=${userId}`, {
        title: title,
        description: description,
        priority: priority
      });

      // Başarılı olursa listeye geri dön
      navigate("/tickets");
    } catch (error) {
      alert("Talep oluşturulurken hata oluştu!");
      console.error(error);
    }
  };

  return (
    <div style={{ padding: "50px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Yeni Destek Talebi Oluştur</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Konu Başlığı:</label><br />
          <input 
            type="text" 
            required
            style={{ width: "100%", padding: "8px" }}
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Açıklama:</label><br />
          <textarea 
            required
            rows="4"
            style={{ width: "100%", padding: "8px" }}
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Öncelik:</label><br />
          <select 
            value={priority} 
            onChange={(e) => setPriority(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="Low">Düşük (Low)</option>
            <option value="Medium">Orta (Medium)</option>
            <option value="High">Yüksek (High)</option>
          </select>
        </div>

        <button 
            type="submit" 
            style={{ padding: "10px 20px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}
        >
            Talebi Gönder
        </button>
      </form>
    </div>
  );
}

export default CreateTicket;