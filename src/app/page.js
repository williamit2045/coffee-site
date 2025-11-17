"use client";

export default function Home() {
  return (
    <div className="py-20 text-center space-y-10 text-white">
      {/* Hero */}
      <h1 className="text-4xl font-semibold mb-2">
        Cà phê đặc sản từ Đà Nẵng
      </h1>
      <p className="text-md text-neutral-300 italic">
        Specialty Coffee from Da Nang
      </p>

      <p className="text-neutral-400">
        Đậm hương – rang mới mỗi ngày.
      </p>
      <p className="text-sm text-neutral-500 italic">
        Rich aroma — roasted fresh daily.
      </p>

      {/* CTA */}
      <div className="flex justify-center space-x-6 pt-8">
        <a
          href="/menu"
          className="px-6 py-3 bg-white text-black rounded font-medium"
        >
          Xem Thực Đơn
        </a>

        <a
          href="/contact"
          className="px-6 py-3 border border-white rounded font-medium"
        >
          Liên Hệ
        </a>
      </div>
    </div>
  );
}
