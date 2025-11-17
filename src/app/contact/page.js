"use client";

export default function ContactPage() {
  return (
    <div className="space-y-12 text-white">
      <h1 className="text-3xl font-semibold">
        Liên Hệ
      </h1>
      <p className="text-neutral-300 italic">
        Contact
      </p>

      <p className="text-neutral-400">
        Gửi tin nhắn cho quán.  
      </p>
      <p className="text-sm text-neutral-500 italic">
        Send us a message.
      </p>

      <form
        action="https://formspree.io/f/mwkagyzl"
        method="POST"
        className="space-y-4 max-w-md"
      >
        <input
          name="name"
          placeholder="Tên / Name"
          className="w-full border border-neutral-700 bg-black p-3 rounded text-neutral-200"
          required
        />
        <input
          name="email"
          placeholder="Email"
          className="w-full border border-neutral-700 bg-black p-3 rounded text-neutral-200"
          required
        />
        <textarea
          name="message"
          placeholder="Nội dung / Message"
          className="w-full border border-neutral-700 bg-black p-3 rounded text-neutral-200 h-32"
          required
        ></textarea>

        <button className="px-6 py-3 bg-white text-black rounded font-medium">
          Gửi / Send
        </button>
      </form>
    </div>
  );
}
