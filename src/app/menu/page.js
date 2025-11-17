export default function MenuPage() {
  return (
    <main className="min-h-screen text-white px-6 py-16">
      <h1 className="text-3xl font-bold mb-4">Thực Đơn</h1>
      <p className="text-neutral-300 mb-6 italic">Menu</p>

      <ul className="space-y-4">
        <li>
          <p className="text-lg">Cà phê đen — 25.000đ</p>
          <p className="text-neutral-400 italic">Black Coffee</p>
        </li>

        <li>
          <p className="text-lg">Cà phê sữa — 30.000đ</p>
          <p className="text-neutral-400 italic">Milk Coffee</p>
        </li>

        <li>
          <p className="text-lg">Cà phê trứng — 45.000đ</p>
          <p className="text-neutral-400 italic">Egg Coffee</p>
        </li>

        <li>
          <p className="text-lg">Bạc xỉu — 35.000đ</p>
          <p className="text-neutral-400 italic">Vietnamese Sweet Milk Coffee</p>
        </li>
      </ul>
    </main>
  );
}
