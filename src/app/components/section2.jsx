import Image from "next/image";

export default function SectionReason() {
  return (
    <section id="reasons" className="bg-gray-100 py-20 flex items-center">
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-center gap-12 p-20">
        {/* Bagian Kiri */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-2xl lg:text-3xl text-shadow-gray-600 font-bold mb-4 leading-tight">
            Kenapa harus gabung HPZ Crew?
          </h1>
          <p className="text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
            HPZ Crew adalah komunitas resmi TDR untuk para rider yang ingin
            lebih dari sekedar berkendara. Bergabunglah untuk jadi bagian dari
            gerakan riding premium, penuh inspirasi, dan penuh solidaritas
          </p>
        </div>

        {/* Bagian Kanan */}
        <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-stone-200 p-4 flex items-start gap-4 rounded-xl shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 ease-in-out">
            <div>
              <Image
                src={"/img/alasan1.svg"}
                width={100}
                height={100}
                alt="Alasan 1"
                priority
                className="w-[60px] h-[60px] object-contain"
              />
            </div>
            <div>
              <h2 className="text-base font-semibold leading-tight text-gray-800">
                Komunitas Eksklusif
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Temui rider lain, bangun relasi baru.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-stone-200 p-4 flex items-start gap-4 rounded-xl shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 ease-in-out">
            <div>
              <Image
                src={"/img/alasan2.svg"}
                width={100}
                height={100}
                alt="Alasan 2"
                priority
                className="w-[60px] h-[60px] object-contain"
              />
            </div>
            <div>
              <h2 className="text-base font-semibold leading-tight text-gray-800">
                Konten Premium
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Akses tutorial, tips, dan review produk.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-stone-200 p-4 flex items-start gap-4 rounded-xl shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 ease-in-out">
            <div>
              <Image
                src={"/img/alasan3.svg"}
                width={100}
                height={100}
                alt="Alasan 3"
                priority
                className="w-[60px] h-[60px] object-contain"
              />
            </div>
            <div>
              <h2 className="text-base font-semibold leading-tight text-gray-800">
                100% Produk Asli
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Belanja aman, kualitas terjamin.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-stone-200 p-4 flex items-start gap-4 rounded-xl shadow-sm hover:shadow-lg hover:scale-105 transition duration-300 ease-in-out">
            <div>
              <Image
                src={"/img/alasan4.svg"}
                width={100}
                height={100}
                alt="Alasan 4"
                priority
                className="w-[60px] h-[60px] object-contain"
              />
            </div>
            <div>
              <h2 className="text-base font-semibold leading-tight text-gray-800">
                Kesempatan Kolaborasi
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Jadi bagian dari event & campaign resmi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
