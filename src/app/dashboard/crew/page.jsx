"use client";

import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
// import DashboardCrew from "@/components/dashboard/DashboardCrew"; // Impor komponen layout
import DashboardCrew from "@/components/crew/dashboard/dashboardCrew";

export default function CrewDashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setUser(decodedToken);
      } catch (error) {
        console.error("Gagal mendekode token:", error);
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  // Kirim data 'user' sebagai prop ke komponen layout
  return <DashboardCrew user={user} />;
}
