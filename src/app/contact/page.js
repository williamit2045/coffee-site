export default function ContactPage() {
  return (
    <main className="min-h-screen text-white px-6 py-16">
      <h1 className="text-3xl font-bold mb-4">Liên Hệ</h1>
      <p className="text-neutral-300 mb-6 italic">Contact</p>

      <p className="mb-6">
        Gửi tin nhắn cho chúng tôi và chúng tôi sẽ phản hồi sớm nhất.
        <br />
        <span className="text-neutral-400 italic">
          Send us a message and we will reply as soon as possible.
        </span>
      </p>

      <form className="flex flex-col gap-4 max-w-md">
        <input
          name="name"
          placeholder="Tên / Name"
          className="px-4 py-3 rounded bg-neutral-900 border border-neutral-700"
        />

        <textarea
          name="message"
          placeholder="Nội dung / Message"
          className="px-4 py-3 rounded bg-neutral-900 border border-neutral-700 h-32"
        />

        <button
          className="px-6 py-3 bg-white text-black rounded font-medium"
          type="submit"
        >
          Gửi <span className="text-neutral-600 text-sm">(Send)</span>
        </button>
      </form>
    </main>
  );
}
