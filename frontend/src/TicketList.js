import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; // <--- Link import edildi

function TicketList() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/tickets");
        setTickets(response.data);
      } catch (error) {
        console.error("Veri çekilemedi", error);
      }
    };

    fetchTickets();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>Destek Talepleri</h1>
        {/* --- YENİ BUTON BAŞLANGIÇ --- */}
        <Link to="/create-ticket">
            <button style={{ padding: "10px", backgroundColor: "green", color: "white", border: "none", cursor: "pointer" }}>
                + Yeni Talep Oluştur
            </button>
        </Link>
        {/* --- YENİ BUTON BİTİŞ --- */}
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>ID</th>
            <th>Başlık</th>
            <th>Açıklama</th>
            <th>Durum</th>
            <th>Öncelik</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>{ticket.title}</td>
              <td>{ticket.description}</td>
              <td>{ticket.status}</td>
              <td style={{ color: ticket.priority === "High" ? "red" : "black" }}>
                {ticket.priority}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TicketList;