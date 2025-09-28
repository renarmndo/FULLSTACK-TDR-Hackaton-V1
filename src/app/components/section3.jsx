import Image from "next/image";

export default function SectionBenefit() {
  return (
    <section className="p-20 bg-gray-100 py-20">
      <div className="container flex flex-col">
        {/* heading */}
        <div className="mb-12">
          <h1 className="text-left text-2xl md:text-3xl font-bold mb-2">
            Benefit Eksklusif untuk Anggota
          </h1>
          <p className="text-gray-600 text-sm">
            Setiap anggota HPZ Crew berhak menikmati berbagai keuntungan yang
            tidak bisa kamu dapatkan dari tempat lain
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          <div
            className="bg-stone-200 flex items-center gap-2 p-6 rounded-md 
                  transition-transform duration-300 ease-in-out 
                  hover:scale-105 hover:bg-stone-300 hover:shadow-lg"
          >
            <Image
              src={"/img/benefit1.svg"}
              alt="Benefit 1"
              width={50}
              height={50}
              priority
            />
            <p className="text-md font-semibold">Diskon khusus produk TDR</p>
          </div>

          <div
            className="bg-stone-200 p-6 flex items-center gap-2 rounded-md 
                  transition-transform duration-300 ease-in-out 
                  hover:scale-105 hover:bg-stone-300 hover:shadow-lg"
          >
            <Image
              src={"/img/alasan1.svg"}
              alt="Benefit 2"
              width={50}
              height={50}
              priority
            />
            <p className="text-md font-semibold">Event & gathering komunitas</p>
          </div>

          <div
            className="bg-stone-200 p-6 rounded-md flex items-center gap-2 
                  transition-transform duration-300 ease-in-out 
                  hover:scale-105 hover:bg-stone-300 hover:shadow-lg"
          >
            <Image
              src={"/img/benefit3.svg"}
              alt="Benefit 3"
              width={50}
              height={50}
              priority
            />
            <p className="text-md font-semibold">Reward & Hadiah bulanan</p>
          </div>

          <div
            className="bg-stone-200 p-6 rounded-md flex items-center gap-2 
                  transition-transform duration-300 ease-in-out 
                  hover:scale-105 hover:bg-stone-300 hover:shadow-lg"
          >
            <Image
              src={"/img/benefit4.svg"}
              alt="Benefit 4"
              width={50}
              height={50}
              priority
            />
            <p className="text-md font-medium">Relasi Antar Anggota</p>
          </div>
        </div>
      </div>
    </section>
  );
}
