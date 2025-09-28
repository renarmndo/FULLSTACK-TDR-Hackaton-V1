// Data bisa ditaruh di sini atau diterima via props
const leaderboardData = [
  { rank: 1, name: "Aditya Pramana", sosmed: "@adityaprama", points: "11.002" },
  { rank: 2, name: "Bima Kurniawan", sosmed: "@bimakrnwn", points: "10.231" },
  {
    rank: 3,
    name: "Chandra Saputra",
    sosmed: "@chandrasptr",
    points: "10.221",
  },
  // ... data lainnya
];

export default function Leaderboard() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-xl font-bold text-gray-800">Leaderboard</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-3 px-4 text-sm font-semibold text-gray-500">
                Rank
              </th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-500">
                Nama
              </th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-500">
                Sosmed
              </th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-500">
                Point
              </th>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((user) => (
              <tr
                key={user.rank}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="py-3 px-4 font-bold text-gray-700">
                  {user.rank}
                </td>
                <td className="py-3 px-4 font-medium text-gray-800">
                  {user.name}
                </td>
                <td className="py-3 px-4 text-pink-600 text-sm">
                  {user.sosmed}
                </td>
                <td className="py-3 px-4 font-semibold text-gray-800">
                  {user.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-center mt-6">
        <a
          href="#"
          className="text-sm font-semibold text-red-600 hover:text-red-800 transition-colors duration-300"
        >
          View more &gt;
        </a>
      </div>
    </div>
  );
}
