"use client";

import Image from "next/image";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { MdEmail } from "react-icons/md";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { useToast } from "@/components/ui/toaster";
import { jwtDecode } from "jwt-decode";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  // login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      const responseData = res.data; // Simpan ke variabel agar lebih mudah dibaca

      // Coba ambil token
      const token = responseData.data?.userLogin?.token;

      // PERBAIKAN UTAMA: Gunakan if/else berdasarkan keberadaan token
      if (token) {
        // --- JALUR SUKSES ---
        localStorage.setItem("token", token);

        const decodedToken = jwtDecode(token);
        const userRole = decodedToken.role;

        let dashboardPath = "/login"; // Fallback default
        switch (userRole) {
          case "ADMIN":
            dashboardPath = "/dashboard/admin";
            break;
          case "SUPERADMIN":
            dashboardPath = "/dashboard/superadmin";
            break;
          case "CREW":
            dashboardPath = "/dashboard/crew";
            break;
          default:
            dashboardPath = "/login";
            break;
        }

        // Pindahkan notifikasi sukses dan navigasi KE DALAM blok ini
        showToast(responseData.msg || "Login berhasil 🎉", "success");
        router.push(dashboardPath);
      } else {
        // --- JALUR GAGAL (tapi koneksi API berhasil) ---
        // Ini terjadi jika password salah dan backend tidak mengirim token
        showToast(responseData.msg || "Email atau password salah ❌", "error");
      }
    } catch (err) {
      // --- JALUR ERROR (koneksi gagal, server down, status 4xx/5xx) ---
      let errorMessage = "Terjadi kesalahan pada server.";
      if (err.response?.data?.msg) {
        errorMessage = err.response.data.msg;
      }
      showToast(errorMessage, "error");
    }
  };

  const handleLoginGoole = async (e) => {
    e.preventDefault();
    try {
      window.location.href = `http://localhost:5000/auth/google`;
    } catch (error) {
      console.info(error);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#f3f4f6] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={"/img/imagelogin.jpg"}
          alt="Background Login"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-black opacity-10"></div>
      </div>

      {/* form login */}
      <div className="relative z-10 flex flex-col items-center w-full px-4">
        {/* 1. Teks Judul dan Subtitel (Sudah di-styling) */}
        <h1 className="text-2xl md:text-3xl font-bold text-black mb-2 text-center font-serif italic">
          Selamat datang kembali!
        </h1>
        <p className="text-gray-600 mb-8 text-center italic">
          Masukkan data kamu untuk Login
        </p>

        {/* 2. Kartu Form (Styling diperbaiki) */}
        <div className="w-full max-w-sm bg-[#6B7280] p-8 rounded-xl shadow-2xl">
          <form onSubmit={handleSubmit}>
            {/* Input Email */}
            <div className="mb-4">
              <label
                htmlFor="email" // htmlFor harus sesuai dengan id input
                className="block text-gray-200 text-sm font-medium mb-2"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ex: name@gmail.com"
                className="w-full px-4 py-2.5 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* 3. Input Password (Styling & Ikon ditambahkan) */}
            <div className="mb-6 relative">
              <label
                htmlFor="password"
                className="block text-gray-200 text-sm font-medium mb-2"
              >
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white text-gray-900 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              {/* Tombol Ikon Show/Hide Password */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 top-1/2 -translate-y-1/4"
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>

            {/* 4. Tombol Login Utama (Elemen baru) */}
            <button
              type="submit"
              className="w-full bg-red-600 text-white font-bold py-2.5 px-4 rounded-md hover:bg-red-700 transition-colors duration-300"
            >
              Login
            </button>
          </form>

          {/* 5. Pemisah "Atau" (Elemen baru) */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-500" />
            <span className="mx-4 text-gray-400 text-sm">Atau</span>
            <hr className="flex-grow border-gray-500" />
          </div>

          {/* 6. Tombol Login via Telepon (Elemen baru) */}
          <button
            onClick={handleLoginGoole}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-800 font-bold py-2.5 px-4 rounded-md hover:bg-gray-200 transition-colors duration-300"
          >
            <MdEmail />
            Login dengan Email
          </button>
        </div>
      </div>
    </div>
  );
}
