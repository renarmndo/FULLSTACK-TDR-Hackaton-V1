"use client";

import { useState } from "react";
import { FiMoreHorizontal } from "react-icons/fi";

export default function EventCard() {
  const [link, setLink] = useState("");

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">
          Acara yang sedang Berlangsung
        </h2>
        <button className="text-gray-400 hover:text-gray-600">
          <FiMoreHorizontal size={20} />
        </button>
      </div>
      <div className="relative p-4 border border-gray-200 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900">
          Motor Pride of the Week
        </h3>
        <p className="text-xs text-gray-500 mb-3">3 - 10 Oktober 2025</p>
        <p className="text-sm text-gray-600 mb-4">
          Buat konten modifikasi motor paling kreatif. Konten terbaik akan
          tampil di Weekly Best Content dan dapat hadiah eksklusif HPZ.
        </p>
        <div className="flex items-center">
          <span className="text-sm font-medium mr-2">Status:</span>
          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
            Sedang berjalan
          </span>
        </div>
      </div>
      <div className="mt-6">
        <label
          htmlFor="video-link"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Ikuti Challenge dan Kumpulkan Poin!
        </label>
        <div className="flex items-center gap-2">
          <input
            id="video-link"
            type="text"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Masukkan link video kamu *"
            className="flex-grow w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
          />
          <button className="bg-red-600 text-white font-semibold py-2 px-5 rounded-md hover:bg-red-700 transition-colors duration-300 transform hover:scale-105">
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
}
