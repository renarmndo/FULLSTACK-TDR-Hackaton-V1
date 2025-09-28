import Image from "next/image";
// import { FaGoogle, FaCar } from "react-icons";
import Navbar from "./components/navbar";
import { FaAngleRight } from "react-icons/fa";
import SectionReason from "./components/section2";
import SectionBenefit from "./components/section3";
import SectionMethod from "./components/section4";
import BestPage from "./components/section5";
import FormPage from "./components/section6";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="bg-white text-black font-sans">
      <main className="">
        {/* navbar */}
        <Navbar />

        {/* INI CONTEN LANDING PAGE */}

        {/* section home */}
        <section
          id="home"
          className="flex flex-col md:flex-row min-h-[calc(100vh-64px)] scroll-mt-16 pt-16"
        >
          <div className="w-full md:w-5/12 bg-gray-100 text-gray-800 flex flex-col justify-center p-12 md:p-16">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Ride With Pride - Join HPZ Crew Bersama TDR
            </h1>
            <p className="mt-6 text-base text-gray-600 leading-relaxed">
              Jadilah bagian dari komunitas resmi TDR High Performance
              Technology melalui HPZV Crew, yang tidak hanya menjadi wadah untuk
              memperkuat, tetapi juga memberikan akses ekslusif ke produk
              terbaru, penawaran khusus, pengalaman premium di dunia otomotif,
              serta kesempatan mengikuti berbagai program dan kegiatan komunitas
            </p>
            <button className="mt-8 bg-red-600 text-white font-semibold rounded-md py-3 px-6 flex items-center justify-center gap-2 self-start hover:bg-red-700 transition-colors duration-300">
              Gabung HPZ Crew <FaAngleRight size={28} />
            </button>
          </div>
          <div className="w-full md:w-7/12">
            <Image
              src={"/img/herofull.png"}
              alt="BANNER"
              width={500}
              height={1}
              priority
              className="w-full h-full"
            />
          </div>
        </section>

        {/* section 2 */}
        <SectionReason />

        {/* section 3 */}
        <SectionBenefit />

        {/* SECTION 4 */}
        <SectionMethod />

        {/* section 5 */}
        <BestPage />

        {/* section 6 */}
        <FormPage />

        {/* footer */}
        <Footer />
      </main>
    </div>
  );
}
