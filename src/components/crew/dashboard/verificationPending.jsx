import { FiClock } from "react-icons/fi";

export default function VerificationPending() {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-md border border-yellow-200 text-center">
      <div className="flex justify-center mb-4">
        <div className="bg-yellow-100 p-3 rounded-full">
          <FiClock className="w-8 h-8 text-yellow-600" />
        </div>
      </div>
      <h2 className="text-xl font-bold text-gray-800 mb-2">
        Akun Sedang Diverifikasi
      </h2>
      <p className="text-sm text-gray-600">
        Tim kami sedang meninjau akun Anda. Anda akan dapat mengikuti challenge
        setelah akun Anda disetujui.
      </p>
    </div>
  );
}
