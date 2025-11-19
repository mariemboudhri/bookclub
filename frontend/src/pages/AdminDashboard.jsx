import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    // Protection : si ce n’est pas un admin → redirection
    if (role !== "admin") {
      navigate("/not-authorized");  
    }
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>🛡️ Tableau de bord Admin</h1>
      <p>Bienvenue, administrateur !</p>

      <ul>
        <li>Gérer les utilisateurs</li>
        <li>Gérer les livres</li>
        <li>Voir les statistiques</li>
      </ul>
    </div>
  );
}

export default AdminDashboard;
