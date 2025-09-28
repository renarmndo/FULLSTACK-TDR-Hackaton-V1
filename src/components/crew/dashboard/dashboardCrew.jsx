import { FiSearch } from "react-icons/fi";
import EventCard from "./eventCard";
import HistoryCard from "./historyCard";
import AchievementCard from "./accivmentCard";
import Leaderboard from "./leaderboard";
import VerificationPending from "./verificationPending";

// Komponen ini menerima 'user' sebagai prop dari page.jsx
export default function DashboardCrew({ user }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Container utama dengan padding responsif */}
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">
              Selamat Datang
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Daftar Challenge, kumpulkan poin, dan menangkan Hadiahnya.
            </p>
          </div>
          <div className="relative mt-4 sm:mt-0 w-full sm:w-auto">
            <input
              type="search"
              placeholder="Search everything"
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
            />
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </header>

        {/* Konten Utama dengan jarak vertikal yang konsisten */}
        <main className="mt-8 space-y-8">
          {/* Baris Konten Atas */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              {user && user.status === "PENDING" ? (
                <VerificationPending />
              ) : (
                <EventCard />
              )}
            </div>
            <div className="lg:col-span-3">
              <Leaderboard />
            </div>
          </div>

          {/* Baris Konten Bawah */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <HistoryCard />
            </div>
            <div className="lg:col-span-2">
              <AchievementCard user={user} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
