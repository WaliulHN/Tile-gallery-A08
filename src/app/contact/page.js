"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send an email or save to a database
    toast.success("Message sent successfully! We will get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-base-200 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Get in Touch</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         
          <div className="card bg-base-100 shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <div className="space-y-4 text-base-content/80">
              <p>Have questions about our tiles? We'd love to hear from you.</p>
              <div className="flex items-center gap-2">
                <span>📧</span> support@tilegallery.com
              </div>
              <div className="flex items-center gap-2">
                <span></span> +1 234 567 890
              </div>
              <div className="flex items-center gap-2">
                <span>📍</span> 123 Tile Street, Design City
              </div>
            </div>
          </div>

         
          <form onSubmit={handleSubmit} className="card bg-base-100 shadow-xl p-6 space-y-4">
            <h2 className="text-2xl font-bold mb-2">Send us a message</h2>
            
            <div className="form-control">
              <input 
                type="text" 
                placeholder="Your Name" 
                className="input input-bordered"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            
            <div className="form-control">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="input input-bordered"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            
            <div className="form-control">
              <textarea 
                placeholder="Your Message" 
                className="textarea textarea-bordered h-24"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}