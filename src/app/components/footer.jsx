import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10 px-6 md:px-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo dan Hak Cipta */}
        <div>
          <Image
            src="/img/logo.png" // ganti dengan logo kamu
            alt="HPZ Logo"
            width={120}
            height={50}
            className="mb-4"
          />
          <p className="text-sm leading-relaxed">
            PT. Terra International © 2025 <br />
            High Performance Zone. <br />
            All rights reserved.
          </p>
        </div>

        {/* Kontak Kami */}
        <div>
          <h3 className="font-semibold flex items-center gap-2 border-b border-gray-600 pb-2 mb-3">
            Kontak Kami <FaWhatsapp className="text-green-500" />
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Jakarta</li>
            <li>Surabaya</li>
            <li>Bali</li>
            <li>Lombok</li>
            <li>Yogyakarta</li>
          </ul>
        </div>

        {/* Ikuti Kami */}
        <div>
          <h3 className="font-semibold border-b border-gray-600 pb-2 mb-3">
            Ikuti Kami
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Instagram</li>
            <li>TikTok</li>
            <li>Facebook</li>
            <li>Youtube</li>
          </ul>
        </div>

        {/* TDR-HPZ.com */}
        <div>
          <h3 className="font-semibold border-b border-gray-600 pb-2 mb-3">
            TDR-HPZ.com
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Cookies</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
