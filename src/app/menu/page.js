"use client";

export default function MenuPage() {
  return (
    <div className="space-y-12 text-white">
      <h1 className="text-3xl font-semibold">
        Thực Đơn
      </h1>
      <p className="text-neutral-300 italic">
        Our Menu
      </p>

      {/* Coffee Section */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Cà Phê
        </h2>
        <p className="text-neutral-400 italic mb-2">
          Coffee Selection
        </p>

        <ul className="space-y-1 text-neutral-300">
          <li>Espresso — 35k</li>
          <li>Americano — 40k</li>
          <li>Cappuccino — 45k</li>
          <li>Latte — 45k</li>
          <li>Cold Brew — 50k</li>
        </ul>
      </section>

      {/* Signature Drinks */}
      <section>
        <h2 className="text-xl font-medium mb-3">
          Đồ Uống Đặc Biệt
        </h2>
        <p className="text-neutral-400 italic mb-2">
          Signature Drinks
        </p>

        <ul className="space-y-1 text-neutral-300">
          <li>Cà phê muối — 55k</li>
          <li>Cà phê cốt dừa — 55k</li>
          <li>Cà phê trứng — 50k</li>
        </ul>
      </section>
    </div>
  );
}
