"use client";

import Image from "next/image";
import { useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { MdClose } from "react-icons/md";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#212121] text-white font-sans fixed top-0 w-full z-50 shadow">
      {/* Baris pertama: logo + hamburger */}
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Image
            src="/img/logo.png"
            width={120}
            height={120}
            alt="Logo HPZ"
            priority
            className="w-[120px] h-auto"
          />
        </div>

        {/* Hamburger Button (mobile) */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <MdClose size={28} /> : <IoMdMenu size={28} />}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-10">
          <ul className="flex items-center space-x-8 font-semibold uppercase">
            <li className="hover:text-red-500 transition">
              <a href="#home">HOME</a>
            </li>
            <li className="hover:text-red-500 transition">
              <a href="#reasons">REASONS</a>
            </li>
            <li className="hover:text-red-500 transition">
              <a href="#benefit">BENEFIT</a>
            </li>
            <li className="hover:text-red-500 transition">
              <a href="#method">METHOD</a>
            </li>
            <li className="hover:text-red-500 transition">
              <a href="#best-content">BEST CONTENT</a>
            </li>
          </ul>
          <div className="flex items-center space-x-4">
            <Link href={"/login"}>
              <button className="border border-gray-400 text-sm font-semibold rounded-md py-2 px-6 hover:bg-white hover:text-black transition">
                LOGIN
              </button>
            </Link>

            <button className="bg-red-600 text-sm font-semibold rounded-md py-3 px-6 hover:bg-red-700 transition">
              GABUNG HPZ CREW
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Mobile */}
      {isOpen && (
        <div className="md:hidden bg-[#212121] border-t border-gray-700 w-full">
          <ul className="flex flex-col items-center space-y-4 py-6 font-semibold uppercase">
            <li className="hover:text-red-500 transition">HOME</li>
            <li className="hover:text-red-500 transition">REASONS</li>
            <li className="hover:text-red-500 transition">BENEFIT</li>
            <li className="hover:text-red-500 transition">METHOD</li>
            <li className="hover:text-red-500 transition">BEST CONTENT</li>
          </ul>
          <div className="flex flex-col items-center space-y-3 pb-6">
            <button className="border border-gray-400 w-40 text-sm font-semibold rounded-md py-2 hover:bg-white hover:text-black transition">
              LOGIN
            </button>
            <button className="bg-red-600 w-40 text-sm font-semibold rounded-md py-3 hover:bg-red-700 transition">
              GABUNG HPZ CREW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
