import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import contactImg from "../assets/contactImg.png";

function Contact() {
  const MIN_CHARS = 10;
  const MAX_CHARS = 300;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    type: "Say Hi"
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTypeChange = (type) => {
    setFormData({ ...formData, type });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (
      formData.message.length < MIN_CHARS ||
      formData.message.length > MAX_CHARS
    ) {
      setError(
        `Message must be between ${MIN_CHARS} and ${MAX_CHARS} characters`
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/contact`,
        formData
      );
      setSuccess(true);
      setFormData({ name: "", email: "", message: "", type: "Say Hi" });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section className="px-6 md:px-12 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-green-50 rounded-3xl p-10 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-3xl font-bold mb-4 text-green-800">
              Message Sent Successfully!
            </h2>
            <p className="text-green-600 mb-6">
              Thank you for contacting us. We'll get back to you soon!
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 md:px-12 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center">
          <div className="inline-block bg-lime-400 px-4 py-2 rounded-md">
            <span className="font-bold text-2xl">Contact Us</span>
          </div>
          <p className="text-gray-600 max-w-xl">
            Connect with us: Let's discuss your digital marketing needs.
          </p>
        </div>

        {/* Card */}
        <div className="bg-gray-100 rounded-[40px] p-8 md:p-14">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Toggle */}
              <div className="flex items-center gap-6 mb-6">
                {["Say Hi", "Get a Quote"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <span
                      className={`w-4 h-4 rounded-full border border-black flex items-center justify-center ${
                        formData.type === item
                          ? "bg-lime-400"
                          : "bg-white"
                      }`}
                      onClick={() => handleTypeChange(item)}
                    >
                      {formData.type === item && (
                        <span className="w-2 h-2 bg-black rounded-full"></span>
                      )}
                    </span>
                    <span className="text-sm">{item}</span>
                  </label>
                ))}
              </div>

              {/* Name */}
              <div>
                <label className="text-sm block mb-2">Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  required
                  className="w-full border border-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-400 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm block mb-2">Email*</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  className="w-full border border-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-lime-400 transition"
                />
              </div>

              {/* Message */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm block">Message*</label>
                  <span className="text-xs text-gray-500">
                    Min {MIN_CHARS} · Max {MAX_CHARS}
                  </span>
                </div>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  minLength={MIN_CHARS}
                  maxLength={MAX_CHARS}
                  placeholder="Message"
                  required
                  className="w-full border border-gray-400 rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-lime-400 transition"
                />

                <p className="text-xs text-gray-500 mt-1 text-right">
                  {formData.message.length} / {MAX_CHARS}
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#12131a] text-white py-4 rounded-xl hover:bg-gray-900 transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>

            {/* Image */}
            <div className="relative w-full h-[420px] hidden md:block">
              <img
                src={contactImg}
                alt="Contact"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
