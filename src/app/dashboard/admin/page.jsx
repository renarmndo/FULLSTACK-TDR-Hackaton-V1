"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { FiSearch, FiFilter, FiCheck, FiX } from "react-icons/fi";

// Ganti dengan struktur data dari API Anda jika berbeda

export default function AdminUserRequestPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);

        // 1. Ambil token dari localStorage
        const token = localStorage.getItem("token");

        // Handle jika token tidak ditemukan
        if (!token) {
          setError(
            "Autentikasi gagal: Token tidak ditemukan. Silakan login kembali."
          );
          setLoading(false);
          return; // Hentikan eksekusi jika tidak ada token
        }

        // 2. Lakukan panggilan API dengan menyertakan token di header
        const response = await axios.get(
          "http://localhost:5000/api/v1/admin/users",
          {
            headers: {
              // Standar untuk mengirim JWT
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("ini data dari user", response.data);

        // 3. Perbaiki cara mengakses data sesuai struktur JSON dari backend
        setUsers(response.data.data.getPendingUser);
      } catch (err) {
        console.error("Gagal mengambil data:", err);
        // Cek jika error karena tidak diizinkan (401/403)
        if (
          err.response &&
          (err.response.status === 401 || err.response.status === 403)
        ) {
          setError("Anda tidak memiliki izin untuk mengakses data ini.");
        } else {
          setError("Gagal memuat data dari server. Menampilkan data dummy.");
        }
        setUsers(dummyUsers); // Fallback ke data dummy jika API error
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Array dependensi kosong agar hanya berjalan sekali

  const handleAccept = async (userId) => {
    console.log(`Menyetujui pengguna dengan ID: ${userId}`);
    // Tambahkan logika API untuk menyetujui (misal: axios.patch)
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Autentikasi gagal", "Silakan login kembali");
      return;
    }

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/v1/admin/users/${userId}/activate`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response.data.msg);
      alert("user berhaisl diaktivasi");

      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== userId)
      );
    } catch (error) {
      console.error("Gagal mengaktivasi user:", err);
      alert("Terjadi kesalahan saat mengaktivasi user.");
    }
  };

  const handleReject = (userId) => {
    console.log(`Menolak pengguna dengan ID: ${userId}`);
    // Tambahkan logika API untuk menolak (misal: axios.delete)
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pengguna</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage user's join request
          </p>
        </div>
        <div className="relative mt-4 sm:mt-0 w-full sm:w-auto">
          <input
            type="search"
            placeholder="Search everything"
            className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </header>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Permintaan Bergabung
          </h2>
          <button className="flex items-center gap-2 text-sm font-medium text-gray-600 border px-3 py-1.5 rounded-md hover:bg-gray-100">
            Filter <FiFilter size={16} />
          </button>
        </div>

        {loading && <p>Loading data...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-semibold text-gray-600">
                    Nama Lengkap
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-600">
                    Email
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-600">
                    No. Telp
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-600">
                    Sosial Media
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-600">
                    Status
                  </th>
                  <th className="px-4 py-3 font-semibold text-gray-600">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {user.name}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{user.email}</td>
                    <td className="px-4 py-3 text-gray-700">
                      {user.noTelepon}
                    </td>
                    <td className="px-4 py-3 text-gray-700">
                      {user.sosialMedia}
                    </td>
                    <td className="px-4 py-3 text-gray-700 max-w-xs truncate">
                      {user.status}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAccept(user.id)}
                          className="bg-blue-100 text-blue-600 p-1.5 rounded-full hover:bg-blue-200"
                        >
                          <FiCheck size={16} />
                        </button>
                        <button
                          onClick={() => handleReject(user.id)}
                          className="bg-red-100 text-red-600 p-1.5 rounded-full hover:bg-red-200"
                        >
                          <FiX size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
