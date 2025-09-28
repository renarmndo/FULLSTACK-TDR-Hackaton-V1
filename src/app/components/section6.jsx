"use client";

import React, { useState } from "react";
import Image from "next/image";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/toaster";

// Komponen utama Anda sekarang hanya berisi satu form
const FormPage = () => {
  const router = useRouter();
  // State untuk menampung semua data dari form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    alamat: "",
    noTelepon: "",
    sosialMedia: "",
  });
  const { showToast } = useToast(); // Menggunakan 'toast' dari shadcn/ui

  // Fungsi untuk menangani submit form
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", formData);

      // Cek jika request berhasil
      if (res.status === 201 || res.status === 200) {
        // PERBAIKAN 1: Panggil showToast dengan format (pesan, status)
        showToast(
          "Registrasi Berhasil! Selamat datang di HPZ Crew!",
          "success"
        );

        // Navigasikan ke halaman login setelah toast muncul
        setTimeout(() => {
          router.push("/login");
        }, 1000);
      } else {
        // PERBAIKAN 2: Gunakan showToast juga di blok else
        const errorMessage =
          res.data?.message || "Respon tidak sesuai, silakan coba lagi.";
        showToast(errorMessage, "error");
      }
    } catch (error) {
      console.error("API Error:", error);

      // Ambil pesan error spesifik dari backend jika ada
      let errorMessage = "Terjadi kesalahan. Silakan coba lagi.";
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      // PERBAIKAN 3: Gunakan showToast juga di blok catch
      showToast(errorMessage, "error");
    }
  };

  // Fungsi untuk menangani perubahan pada setiap input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="bg-gray-100 min-h-screen py-12 flex items-center">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Ayo Gabung HPZ Crew!
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Isi data berikut untuk menjadi bagian dari komunitas rider premium
            HPZ.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
          {/* Form Section */}
          <div className="lg:w-1/2">
            <div className="bg-gray-700 rounded-2xl p-8 shadow-2xl">
              <form onSubmit={handleRegister} className="space-y-4">
                {/* Semua input digabung di sini */}
                <div>
                  <label className="block text-white text-sm mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="name" // 'name' attribute penting untuk handleInputChange
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded bg-white border-0 text-gray-800"
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded bg-white border-0 text-gray-800"
                    placeholder="example@gmail.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded bg-white border-0 text-gray-800"
                    placeholder="Minimal 8 karakter"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    name="noTelepon"
                    value={formData.noTelepon}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded bg-white border-0 text-gray-800"
                    placeholder="08xxxxxxxxxx"
                    required
                  />
                </div>

                <div>
                  <label className="block text-white text-sm mb-2">
                    Alamat
                  </label>
                  <input
                    type="text"
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded bg-white border-0 text-gray-800"
                    placeholder="Alamat lengkap"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm mb-2">
                    Sosial Media
                  </label>
                  <input
                    type="text"
                    name="sosialMedia"
                    value={formData.sosialMedia}
                    onChange={handleInputChange}
                    className="w-full p-3 rounded bg-white border-0 text-gray-800"
                    placeholder="@username (opsional)"
                  />
                </div>

                {/* Tombol Submit */}
                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-300"
                  >
                    Kirim Pendaftaran
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Image Section */}
          <div className="hidden lg:block lg:w-1/2">
            <div className="relative h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={"/img/form.jpg"} // Ganti dengan path gambar yang benar
                alt="Community gathering"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormPage;
