import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="relative">
      {/* Orange side bar */}
      <div className="absolute -left-6 top-10 h-[85%] w-20 bg-orange-500 rounded-xl hidden md:block" />

      {/* Card */}
      <div className="relative z-30 bg-[#FFF7F2] rounded-2xl shadow-xl p-30 w-full max-w-full">
        <h2 className="text-2xl font-semibold mb-8">
          Contact Us
          <span className="block w-12 h-1 bg-orange-500 mt-2 rounded"></span>
        </h2>

        <form className="space-y-6">
          {/* Name */}
          <div>
            <label className="text-sm text-gray-500">Enter Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-orange-300 focus:border-orange-500 outline-none py-2"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-500">Enter your e-mail</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-orange-300 focus:border-orange-500 outline-none py-2"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-500">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-orange-300 focus:border-orange-500 outline-none py-2"
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-sm text-gray-500">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              className="w-full bg-transparent border border-gray-300 rounded-md p-3 mt-2 focus:border-orange-500 outline-none resize-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-orange-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-orange-600 transition"
          >
            Send →
          </button>
        </form>
      </div>
    </div>
  );
}
