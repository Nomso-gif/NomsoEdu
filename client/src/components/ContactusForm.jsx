import { useState } from "react";
import Button from "./Button";

const ContactusForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch("http://localhost:3000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (response.ok) {
        setStatusMessage("✅ Thank you for contacting us!");
        setFormData({
          fullName: "",
          email: "",
          phoneNumber: "",
          subject: "",
          message: "",
        });
      } else {
        setStatusMessage("❌ Error: " + data.message);
      }
    } catch (error) {
      setStatusMessage("⚠️ Something went wrong: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-black w-full px-4 py-8 rounded-xl shadow-md mx-auto"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Send Us a Message</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div className="text-left">
          <label htmlFor="fullName" className="block font-medium mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            required
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Email */}
        <div className="text-left">
          <label htmlFor="email" className="block font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            required
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Phone Number */}
        <div className="md:col-span-2 text-left">
          <label htmlFor="phoneNumber" className="block font-medium mb-1">
            Phone Number
          </label>
          <input
            type="number"
            name="phoneNumber"
            value={formData.phoneNumber}
            required
            onChange={handleChange}
            placeholder="+234 567 8768 6754"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Subject */}
        <div className="md:col-span-2 text-left">
          <label htmlFor="subject" className="block font-medium mb-1">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            required
            onChange={handleChange}
            placeholder="Enquiry about shipping services"
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Message */}
        <div className="md:col-span-2 text-left">
          <label htmlFor="message" className="block font-medium mb-1">
            Message
          </label>
          <textarea
            name="message"
            id="message"
            value={formData.message}
            required
            onChange={handleChange}
            placeholder="Type your message here..."
            rows={4}
            className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
          />
        </div>
      </div>

      {/* Status message */}
      {statusMessage && (
        <p className="mt-4 text-center text-sm font-medium">{statusMessage}</p>
      )}

      {/* Submit Button */}
      <div className="mt-6 text-center">
        <Button
          type="submit"
          text={loading ? "Sending..." : "Send Message"}
          disabled={loading}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl font-semibold w-full sm:w-auto disabled:opacity-50"
        />
      </div>
    </form>
  );
};

export default ContactusForm;
