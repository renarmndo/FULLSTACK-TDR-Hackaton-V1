import { FiMoreHorizontal } from "react-icons/fi";

// Data dummy untuk riwayat
const historyData = [
  {
    title: "#HPZstyle September",
    date: "1 - 7 September 2025",
    description:
      "Buat konten modifikasi motor paling kreatif. Konten terbaik akan tampil di Weekly Best Content dan dapat hadiah eksklusif HPZ.",
    status: "followed",
    score: 89,
  },
  {
    title: "#HPZstyle Agustus",
    date: "1 - 7 Agustus 2025",
    description:
      "Buat konten modifikasi motor paling kreatif. Konten terbaik akan tampil di Weekly Best Content dan dapat hadiah eksklusif HPZ.",
    status: "not_followed",
    score: null,
  },
];

export default function HistoryCard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-xl font-bold text-gray-800">Riwayat Acara</h2>
      </div>
      <div className="space-y-4">
        {historyData.map((item, index) => (
          <div key={index} className="border border-gray-200 p-4 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.date}</p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <FiMoreHorizontal />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">{item.description}</p>
            <div className="flex justify-between items-center">
              {item.status === "followed" ? (
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Diikuti
                </span>
              ) : (
                <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Tidak Diikuti
                </span>
              )}
              {item.score && (
                <p className="text-sm font-medium text-gray-800">
                  Nilai Kamu: <span className="font-bold">{item.score}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
