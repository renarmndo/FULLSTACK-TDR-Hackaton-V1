import Image from "next/image";
import { GrLinkNext } from "react-icons/gr";

export default function SectionMethod() {
  return (
    <section className="bg-gray-100 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        {/* heading */}
        <div className="mb-8 sm:mb-12 text-left max-w-4xl mx-auto px-4 sm:px-8 lg:px-20">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 transition-all duration-300">
            Cara Bergabung Sangat Mudah
          </h2>
          <p className="text-sm sm:text-md text-gray-600 transition-all duration-300">
            Ikuti langkah sederhana ini dan mulai perjalanan bersama HPZ Crew
          </p>
        </div>

        {/* Desktop & Tablet Layout */}
        <div className="hidden sm:block">
          {/* timeline */}
          <div className="relative w-full flex justify-center overflow-hidden">
            {/* garis merah */}
            <div className="absolute top-1/2 -translate-y-1/2 left-[10%] right-[10%] h-12 sm:h-14 lg:h-16 bg-red-600 transition-all duration-500 ease-in-out"></div>

            {/* step */}
            <div className="relative z-10 flex items-center justify-between w-full max-w-5xl px-4 sm:px-6">
              {/* step 1 */}
              <div className="flex flex-col items-center text-center w-1/4 transform hover:scale-105 transition-all duration-300 ease-in-out">
                {/* icon di atas garis */}
                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out mb-6 lg:mb-8">
                  <Image
                    src={"/img/step1.png"}
                    alt="Tahapan pertama"
                    width={50}
                    height={50}
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 transition-all duration-300"
                    priority
                  />
                </div>

                {/* teks di luar (bawah garis merah) */}
                <p className="mt-6 lg:mt-8 text-xs sm:text-sm lg:text-base text-gray-800 font-medium leading-tight hover:text-red-600 transition-colors duration-300">
                  Isi Formulir <br />
                  Pendaftaran
                </p>
              </div>

              {/* Arrow */}
              <span className="text-gray-700 hover:text-red-600 transition-all duration-300 transform hover:scale-110">
                <GrLinkNext size={16} className="sm:text-lg lg:text-xl" />
              </span>

              {/* step 2 */}
              <div className="flex flex-col items-center text-center w-1/4 transform hover:scale-105 transition-all duration-300 ease-in-out">
                {/* icon di atas garis */}
                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out mb-6 lg:mb-8">
                  <Image
                    src={"/img/step2.png"}
                    alt="Tahapan kedua"
                    width={50}
                    height={50}
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 transition-all duration-300"
                    priority
                  />
                </div>
                {/* teks di luar (bawah garis merah) */}
                <p className="mt-6 lg:mt-8 text-xs sm:text-sm lg:text-base text-gray-800 font-medium leading-tight hover:text-red-600 transition-colors duration-300">
                  Admin Akan Validasi <br />
                  Data Kamu
                </p>
              </div>

              <span className="text-gray-700 hover:text-red-600 transition-all duration-300 transform hover:scale-110">
                <GrLinkNext size={16} className="sm:text-lg lg:text-xl" />
              </span>

              {/* step 3 */}
              <div className="flex flex-col items-center text-center w-1/4 transform hover:scale-105 transition-all duration-300 ease-in-out">
                {/* icon di atas garis */}
                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out mb-6 lg:mb-8">
                  <Image
                    src={"/img/step3.png"}
                    alt="Tahapan ketiga"
                    width={50}
                    height={50}
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 transition-all duration-300"
                    priority
                  />
                </div>
                {/* teks di luar (bawah garis merah) */}
                <p className="mt-6 lg:mt-8 text-xs sm:text-sm lg:text-base text-gray-800 font-medium leading-tight hover:text-red-600 transition-colors duration-300">
                  Mulai Riding Dan <br /> Posting Konten
                </p>
              </div>

              <span className="text-gray-700 hover:text-red-600 transition-all duration-300 transform hover:scale-110">
                <GrLinkNext size={16} className="sm:text-lg lg:text-xl" />
              </span>

              {/* step 4 */}
              <div className="flex flex-col items-center text-center w-1/4 transform hover:scale-105 transition-all duration-300 ease-in-out">
                {/* icon di atas garis */}
                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out mb-6 lg:mb-8">
                  <Image
                    src={"/img/step4.png"}
                    alt="Tahapan keempat"
                    width={50}
                    height={50}
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 transition-all duration-300"
                    priority
                  />
                </div>
                {/* teks di luar (bawah garis merah) */}
                <p className="mt-6 lg:mt-8 text-xs sm:text-sm lg:text-base text-gray-800 font-medium leading-tight hover:text-red-600 transition-colors duration-300">
                  Dapatkan <br /> Reward
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Vertical Steps */}
        <div className="block sm:hidden">
          <div className="relative max-w-sm mx-auto">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-red-600"></div>

            {/* Steps */}
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex items-start space-x-4 transform hover:scale-105 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 relative z-10">
                  <Image
                    src={"/img/step1.png"}
                    alt="Tahapan pertama"
                    width={40}
                    height={40}
                    priority
                  />
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-sm font-medium text-gray-800 hover:text-red-600 transition-colors duration-300">
                    Isi Formulir Pendaftaran
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start space-x-4 transform hover:scale-105 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 relative z-10">
                  <Image
                    src={"/img/step2.png"}
                    alt="Tahapan kedua"
                    width={40}
                    height={40}
                    priority
                  />
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-sm font-medium text-gray-800 hover:text-red-600 transition-colors duration-300">
                    Admin Akan Validasi Data Kamu
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start space-x-4 transform hover:scale-105 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 relative z-10">
                  <Image
                    src={"/img/step3.png"}
                    alt="Tahapan ketiga"
                    width={40}
                    height={40}
                    priority
                  />
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-sm font-medium text-gray-800 hover:text-red-600 transition-colors duration-300">
                    Mulai Riding Dan Posting Konten
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-start space-x-4 transform hover:scale-105 transition-all duration-300">
                <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 relative z-10">
                  <Image
                    src={"/img/step4.png"}
                    alt="Tahapan keempat"
                    width={40}
                    height={40}
                    priority
                  />
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-sm font-medium text-gray-800 hover:text-red-600 transition-colors duration-300">
                    Dapatkan Reward
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
