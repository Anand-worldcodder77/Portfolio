import React, { useState } from 'react';
import axios from 'axios';
import { Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus("Message Sent Successfully! ✅");
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus("Failed to send message. ❌");
    }
  };

  return (
    <section className="py-20 bg-[#0f172a] text-white px-6">
      <div className="max-w-4xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-500">Get In Touch</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            placeholder="Your Name" 
            className="w-full p-4 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            value={formData.name} required 
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            className="w-full p-4 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            value={formData.email} required 
          />
          <textarea 
            placeholder="Your Message" 
            className="w-full p-4 bg-gray-900 border border-gray-700 rounded-lg h-32 focus:outline-none focus:border-blue-500"
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            value={formData.message} required 
          ></textarea>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 p-4 rounded-lg font-bold flex justify-center items-center gap-2 transition">
            Send Message <Send size={18} />
          </button>
          {status && <p className="text-center mt-4 text-blue-400 font-medium">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
