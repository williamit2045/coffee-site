export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-3xl font-bold text-white">
        Cà phê đặc sản từ Đà Nẵng
      </h1>
      <p className="text-neutral-300 italic mt-2">
        Specialty coffee from Da Nang
      </p>

      <p className="text-neutral-400 mt-6">
        Đậm hương – rang mới mỗi ngày.
      </p>
      <p className="text-neutral-500 italic">
        Rich aroma — roasted fresh daily.
      </p>

      <div className="flex gap-4 mt-10">
        <a
          href="/menu"
          className="px-6 py-3 bg-white text-black font-medium rounded hover:bg-neutral-200"
        >
          Xem Thực Đơn / Menu
        </a>
        <a
          href="/contact"
          className="px-6 py-3 border border-white rounded font-medium hover:bg-white hover:text-black"
        >
          Liên Hệ / Contact
        </a>
      </div>
    </div>
  );
}
