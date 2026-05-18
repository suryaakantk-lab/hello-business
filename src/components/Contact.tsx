import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-[#E8E4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#A5A58D] font-bold tracking-[0.2em] uppercase text-[11px] mb-4">Get in Touch</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-[#1B261B] mb-6">We're here to answer your questions</h3>
          <p className="text-[17px] text-[#6B705C]">
            Whether you need immediate tax assistance or long-term accounting support, our team is ready to help at a moment's notice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex px-8 py-8 bg-[#F9F9F7] rounded-[32px] border border-[#E8E4D8]">
              <div className="flex-shrink-0 mt-1">
                <div className="w-14 h-14 bg-white border border-[#E8E4D8] rounded-2xl flex items-center justify-center shadow-sm">
                  <MapPin className="h-6 w-6 text-[#4B5E4A]" />
                </div>
              </div>
              <div className="ml-6 flex flex-col justify-center">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] mb-1.5">Office Location</h4>
                <p className="text-[#1B261B] font-semibold text-[15px] leading-relaxed">f2, queens garden 24, Shivneri,<br />camp, pune-411001</p>
              </div>
            </div>

            <div className="flex px-8 py-8 bg-[#F9F9F7] rounded-[32px] border border-[#E8E4D8]">
              <div className="flex-shrink-0 mt-1">
                <div className="w-14 h-14 bg-white border border-[#E8E4D8] rounded-2xl flex items-center justify-center shadow-sm">
                  <Phone className="h-6 w-6 text-[#4B5E4A]" />
                </div>
              </div>
              <div className="ml-6 flex flex-col justify-center">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] mb-1.5">Phone Number</h4>
                <p className="text-[#1B261B] font-semibold text-[15px] leading-relaxed">8308668794</p>
              </div>
            </div>

            <div className="flex px-8 py-8 bg-[#F9F9F7] rounded-[32px] border border-[#E8E4D8]">
              <div className="flex-shrink-0 mt-1">
                <div className="w-14 h-14 bg-white border border-[#E8E4D8] rounded-2xl flex items-center justify-center shadow-sm">
                  <Mail className="h-6 w-6 text-[#4B5E4A]" />
                </div>
              </div>
              <div className="ml-6 flex flex-col justify-center">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] mb-1.5">Email Address</h4>
                <p className="text-[#1B261B] font-semibold text-[15px] leading-relaxed">taxation@suryaakantkarande.com</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 md:p-12 rounded-[40px] border border-[#E8E4D8] shadow-sm flex flex-col"
          >
            <h3 className="text-[26px] font-serif text-[#1B261B] mb-8 border-b border-[#F0F0E0] pb-5">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6 flex-grow flex flex-col">
              <label className="block space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Contact Name</span>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors" placeholder="John Doe" />
              </label>
              
              <label className="block space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Email Address</span>
                <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors" placeholder="you@company.com" />
              </label>
              
              <label className="block flex-grow flex flex-col space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Brief Message</span>
                <textarea rows={4} required value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full flex-grow bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors resize-none mb-4" placeholder="How can we help you?"></textarea>
              </label>
              
              <button type="submit" disabled={isSent} className="w-full mt-auto bg-[#4B5E4A] text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[12px] hover:bg-[#3E4D3E] transition-colors disabled:bg-[#A5A58D] disabled:opacity-80">
                {isSent ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
