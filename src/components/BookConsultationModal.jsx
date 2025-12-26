import { useState } from 'react';
import { X } from 'lucide-react';
import axios from 'axios';

function BookConsultationModal({ onClose, type }) {
  const MIN_CHARS = 10;
  const MAX_CHARS = 300;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    type: type
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.message.length < MIN_CHARS ||
      formData.message.length > MAX_CHARS
    ) {
      setError(`Message must be between ${MIN_CHARS} and ${MAX_CHARS} characters`);
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/enquiry`,
        formData
      );
      setSuccess(true);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit enquiry');
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold mb-4 text-green-800">Success!</h2>
          <p className="text-gray-600 mb-6">
            Your {type.toLowerCase()} request has been submitted successfully.
            We'll contact you within 24 hours!
          </p>
          <button
            onClick={onClose}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{type}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={24} />
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-lime-400 transition"
              placeholder="Your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-lime-400 transition"
              placeholder="Your email address"
            />
          </div>

          {/* Message */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Message *
              </label>
              <span className="text-xs text-gray-500">
                Min {MIN_CHARS} · Max {MAX_CHARS}
              </span>
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              minLength={MIN_CHARS}
              maxLength={MAX_CHARS}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-lime-400 transition resize-none"
              placeholder={`Tell us about your ${type.toLowerCase()} requirements...`}
            />

            <p className="text-xs text-gray-500 mt-1 text-right">
              {formData.message.length} / {MAX_CHARS}
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookConsultationModal;
