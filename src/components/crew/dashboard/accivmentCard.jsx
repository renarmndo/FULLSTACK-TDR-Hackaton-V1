import Image from "next/image";
import { FiShare2, FiExternalLink } from "react-icons/fi";

export default function AchievementCard({ user }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Pencapaian</h2>
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
          Share <FiShare2 />
        </button>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Image
            src="/img/avatar.png" // Ganti dengan path avatar user jika ada
            alt="User Avatar"
            width={48}
            height={48}
            className="rounded-full bg-yellow-300"
          />
          <span className="font-bold text-gray-800">
            {user ? `@${user.name.replace(/\s+/g, "")}` : "@username"}
          </span>
        </div>
        <a href="#" className="text-gray-400 hover:text-gray-700">
          <FiExternalLink size={20} />
        </a>
      </div>

      <div className="flex justify-around text-center">
        <div>
          <p className="text-3xl font-bold text-gray-900">54</p>
          <p className="text-xs text-gray-500">Challenge diikuti</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-900">#11</p>
          <p className="text-xs text-gray-500">di Leaderboard</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-900">x3</p>
          <p className="text-xs text-gray-500">Menang Weekly Challenge</p>
        </div>
      </div>
    </div>
  );
}
