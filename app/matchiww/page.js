import Link from "next/link";

export default function landing() {
  return (
    <div>
      <section className="pt-32 relative overflow-hidden min-h-screen flex flex-col items-center text-center px-4">
        <img src="/foto/blink.png" alt="blink" className="absolute right-20 top-30 w-32 rotate-30 opacity-500" />
        <img src="/foto/karjab.png" alt="jilbab" className="absolute bottom-10 left-5 w-24 opacity-70" />
        <h1 className="text-5xl md:text-6xl font-playfair text-[#854d4d] mb-6 mt-16">matchiww</h1>
        <p className="font-alex text-3xl md:text-2xl italic text-[#6b3030] max-w-2xl mt-20">
          "Berhijab bukan sekedar kewajiban, tapi juga cermin kecantikan hati."
        </p>

        <div className="mt-16 bg-[#fff7f2] text-[#6b3030] px-6 py-4 rounded-xl shadow-md border border-[#e3c2b1] mb-8 w-full max-w-md">
          <h2 className="text-xl font-semibold mb-1">✨ PROMO BULAN INI ✨</h2>
          <p className="text-sm md:text-base">Diskon 15% untuk pembelian 2 produk atau lebih!</p>
          <p className="text-xs mt-1 italic">*Hanya berlaku hingga 30 Juni 2025</p>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Best Seller</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4">
              <img src="/foto/segiempatBS.png" alt="Paris Premium Segiempat" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww - Paris Premium Segiempat</h3>
              <p className="text-lg font-bold">RP. 38.000</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/pashminaBS.png" alt="Pashmina Gradasi" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww - Pashmina Gradasi</h3>
              <p className="text-lg font-bold">RP. 59.000</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/BergoBS.png" alt="Bergo Pet Tebal" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww - Bergo Pet Tebal (M)</h3>
              <p className="text-lg font-bold">RP. 33.800</p>
            </div>
          </div>
          <button className="mt-6 bg-[#e3c2b1] text-white p-3 rounded">Lihat Lainnya</button>
        </div>
      </section>

      <section className="relative bg-[#fdf5f3] min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute top-[10%] left-[5%] rotate-[-5deg] z-10">
          <img src="/foto/pashkir.png" alt="Model Kiri" className="w-40 md:w-56 rounded-md shadow-md" />
        </div>
        <div className="absolute top-[65%] right-[5%] rotate-[5deg] z-10">
          <img src="/foto/pashkan.png" alt="Model Kanan" className="w-40 md:w-56 rounded-md shadow-md" />
        </div>
        <div className="z-20 text-center max-w-2xl px-4">
          <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-[#961a1a]">
            Bersama Matchiww, setiap lilitan pashmina
          </h2>
          <p className="mb-8 font-light text-[#961a1a] text-lg">
            bukan hanya tentang penampilan, tapi tentang merayakan keindahan hati.
          </p>
        </div>
      </section>

      <section id="pashmina series" className="py-12 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border rounded-lg p-4">
              <img src="/foto/pashminaBS.png" alt="Pashmina Gradasi" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- pashmina gradasi (choco mauve)</h3>
              <p className="text-lg font-bold">RP. 59.000</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/pashblue.png" alt="Pashmina Gradasi" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww - Pashmina Gradasi (blue arabian)</h3>
              <p className="text-lg font-bold">RP. 59.000</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/pashbur.png" alt="pashmina Gradasi" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- pashmina gradasi (burgundy)</h3>
              <p className="text-lg font-bold">RP. 55.900</p>
            </div>
          </div>
          <button className="mt-6 bg-[#e3c2b1] text-white px-6 py-3 rounded">Lihat Lainnya</button>
        </div>
      </section>

      <section className="pt-32 relative overflow-hidden min-h-screen flex flex-col items-center text-center px-4">
        <img src="/foto/pensil.png" alt="pensil" className="absolute top-0 left-5 w-40 opacity-20" />
        <img src="/foto/penggaris.png" alt="penggaris" className="absolute top-5 right-0 w-40 rotate-[30deg] opacity-50" />
        <img src="/foto/tas.png" alt="tas" className="absolute bottom-10 left-5 w-24 opacity-70" />
        <div className="text-center text-[#961a1a] font-bold">
          <h2 className="absolute top-1/2 left-[20%] -translate-y-1/2 text-4xl md:text-3xl text-[#961a1a] font-bold">
            semester baru lebih seru!!
          </h2>
        </div>
        <h3 className="absolute top-[60%] left-[40%] text-2xl md:text-3xl text-[#961a1a] font-bold">
          kalau kamu kembaran sama temanmu!!
        </h3>
      </section>

      <section id="segiempat series" className="bg-white py-12">
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">New Arrival</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4">
              <img src="/foto/segwhite.png" alt="Paris Premium Segiempat" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- paris premium segiempat (white)</h3>
              <p className="text-lg font-bold">RP. 38.000</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/segbrown.png" alt="Paris Premium Segiempat" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- paris premium segiempat (coklat pramuka)</h3>
              <p className="text-lg font-bold">RP. 38.000</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/seggrey.png" alt="Paris Premium Segiempat" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- paris premium segiempat (grey)</h3>
              <p className="text-lg font-bold">RP. 38.000</p>
            </div>
          </div>
          <button className="mt-6 bg-[#e3c2b1] text-white p-3 rounded">Lihat Lainnya</button>
        </div>
      </section>

      <section className="relative bg-[#fdf5f3] min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute top-[65%] right-[5%] rotate-[5deg] z-10">
          <img src="/foto/berkan.png" alt="Model Kanan" className="w-40 md:w-56 rounded-md shadow-md" />
        </div>
        <div className="text-center text-[#9c4040] font-semibold italic text-xl md:text-3xl leading-relaxed drop-shadow-md max-w-3xl px-4">
          <p>
            Bergo bukan tentang trend semata, tapi tentang pilihan untuk nyaman, tenang, dan tetap bersinar!!
          </p>
        </div>
      </section>

      <section id="bergo series" className="py-12 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border rounded-lg p-4">
              <img src="/foto/berbis.png" alt="Bergo Pet Tebal" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- bergo pet tebal (M) [biscuit]</h3>
              <p className="text-lg font-bold">RP. 33.800</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/BergoBS.png" alt="Bergo Pet Tebal" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- bergo pet tebal (M) [black]</h3>
              <p className="text-lg font-bold">RP. 33.800</p>
            </div>
            <div className="border rounded-lg p-4">
              <img src="/foto/bermauve.png" alt="Bergo Pet Tebal" className="max-w-[80%] h-auto mx-auto object-cover rounded-t-lg" />
              <h3 className="font-semibold mt-2">matchiww- bergo pet tebal (M) [mauve]</h3>
              <p className="text-lg font-bold">RP. 33.800</p>
            </div>
          </div>
          <button className="mt-6 bg-[#e3c2b1] text-white px-6 py-3 rounded">Lihat Lainnya</button>
        </div>
      </section>

      <section className="relative bg-[#fdf5f3] min-h-screen flex items-center justify-center overflow-hidden">
        <img src="/foto/bunga.png" alt="flower" className="absolute top-10 left-10 w-48 opacity-50" />
        <img src="/foto/blink.png" alt="blink" className="absolute right-20 top-30 w-32 rotate-30 opacity-500" />
        <img src="/foto/karjab.png" alt="jilbab" className="absolute bottom-10 left-5 w-24 opacity-70" />
        <div className="text-[#874141] italic font-medium text-xl md:text-3xl leading-relaxed drop-shadow-md max-w-3xl px-4">
          <p>
            “Hijab bukan penghalang gaya, justru mempercantik diri dengan cara yang elegan dan bermakna"
          </p>
        </div>
      </section>
    </div>
  );
}
