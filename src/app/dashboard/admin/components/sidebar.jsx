"use client";

import Image from "next/image";
import Link from "next/link";
import { MdDashboard, MdEmojiEvents } from "react-icons/md";
import { SiSimpleanalytics } from "react-icons/si";
import { FiUsers } from "react-icons/fi";
import { usePathname } from "next/navigation";
import { CiLogout } from "react-icons/ci";
import { useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const navLink = [
    {
      name: "Dashboard",
      href: "/dashboard/admin",
      icon: MdDashboard,
    },
    {
      name: "Pengguna",
      href: "/dashboard/admin/pengguna",
      icon: FiUsers,
    },
    {
      name: "Events",
      href: "/dashboard/admin/events",
      icon: MdEmojiEvents,
    },
    {
      name: "Analisis",
      href: "/dashboard/admin/analisis",
      icon: SiSimpleanalytics,
    },
  ];

  const handleLogut = () => {
    localStorage.removeItem("token");

    router.push("/login");
  };
  return (
    <aside className="fixed left-0 w-64 h-screen bg-gray-900 flex flex-col">
      {/* logo */}
      <div className="flex items-center justify-center p-6 border-b border-gray-700">
        <Image
          src={"/img/logo.png"}
          alt="Logo HPZ"
          width={120}
          height={120}
          priority
        />
      </div>

      {/* navbar */}
      <div>
        <nav className="flex-grow p-4">
          <ul className="space-y-2">
            {navLink.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`flex items-center gap-4 p-3 rounded-md text-gray-300 transition-colors duration-200 relative ${
                      isActive
                        ? "bg-white text-gray-900 font-semibold"
                        : "hover:bg-gray-700"
                    }`}
                  >
                    <link.icon className="w-6 h-6" />
                    <span>{link.name}</span>
                    {/* Red Indicator for Active Link */}
                    {isActive && (
                      <div className="absolute right-0 w-1 h-full bg-red-600"></div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* logut */}
        <div className="p-4">
          <button
            onClick={handleLogut}
            className="flex items-center justify-center w-full gap-3 p-3 text-red-500 border border-red-500 rounded-md hover:bg-red-600 hover:text-white transition-colors duration-200"
          >
            <CiLogout />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
