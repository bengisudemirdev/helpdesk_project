import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import TicketList from "./TicketList";
import CreateTicket from "./CreateTicket"; // <--- YENİ EKLENDİ

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/tickets" element={<TicketList />} />
        <Route path="/create-ticket" element={<CreateTicket />} /> {/* <--- YENİ EKLENDİ */}
        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;