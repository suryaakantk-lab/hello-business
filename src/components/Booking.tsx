import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Phone, Mail, CheckCircle2 } from 'lucide-react';

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", 
  "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
];

const services = [
  "General Consultation",
  "Tax Consultation (45 min)",
  "GST Filing Review (60 min)",
  "Audit Preparation (120 min)"
];

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: services[0],
    date: '',
    time: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking Details:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ ...formData, date: '', time: '' });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="booking" className="py-24 bg-[#F9F9F9] overflow-hidden relative border-y border-[#E8E4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-5/12 text-[#2D2D2D] lg:pt-10">
            <h2 className="text-[#A5A58D] font-bold tracking-[0.2em] uppercase text-[11px] mb-4">Schedule an Appointment</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#1B261B] mb-8 leading-[1.1]">Take the first step towards <br/><span className="italic text-[#4B5E4A]">financial clarity.</span></h3>
            <p className="text-[#6B705C] text-[17px] mb-12 leading-relaxed">
              Book a consultation with our experts to discuss your tax preparation, ongoing accounting needs, or growth strategy. We offer flexible scheduling to accommodate your busy lifestyle.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-[20px] bg-white border border-[#E8E4D8] flex items-center justify-center shrink-0 shadow-sm text-[#4B5E4A]">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] mb-1.5">Flexible</p>
                  <p className="text-[15px] font-semibold text-[#1B261B]">Pick a time that works for you.</p>
                </div>
              </div>
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-[20px] bg-white border border-[#E8E4D8] flex items-center justify-center shrink-0 shadow-sm text-[#4B5E4A]">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] mb-1.5">Expert Guidance</p>
                  <p className="text-[15px] font-semibold text-[#1B261B]">Meet directly with seasoned pros.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-7/12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[40px] border border-[#E8E4D8] shadow-sm p-8 md:p-10 relative overflow-hidden"
            >
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full min-h-[440px] text-center"
                >
                  <CheckCircle2 className="w-24 h-24 text-[#4B5E4A] mb-8" />
                  <h3 className="text-3xl font-serif text-[#1B261B] mb-4">Booking Confirmed!</h3>
                  <p className="text-[#6B705C] max-w-md text-[16px] leading-relaxed">
                    Thank you, <span className="font-semibold text-[#2D2D2D]">{formData.name}</span>. Your appointment for <span className="font-semibold text-[#2D2D2D]">{formData.date}</span> at <span className="font-semibold text-[#2D2D2D]">{formData.time}</span> has been confirmed.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex justify-between items-end border-b border-[#F0F0E0] pb-5">
                    <h2 className="text-[26px] font-serif text-[#1B261B]">Online Booking</h2>
                    <div className="hidden sm:flex gap-2">
                      <div className="px-4 py-1.5 rounded-full bg-[#F5F5F0] text-[#6B705C] text-[10px] font-bold uppercase tracking-widest">Details</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <label className="block md:col-span-2 space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Select Service</span>
                      <select name="service" value={formData.service} onChange={handleChange} className="w-full bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors appearance-none">
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Preferred Date</span>
                      <input type="date" name="date" required min={minDate} value={formData.date} onChange={handleChange} className="w-full bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors" />
                    </label>

                    <label className="block space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Time Slot</span>
                      <select name="time" required value={formData.time} onChange={handleChange} className="w-full bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors appearance-none">
                        <option value="" disabled>Select a time slot</option>
                        {timeSlots.map(time => <option key={time} value={time}>{time}</option>)}
                      </select>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Contact Name</span>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <User className="h-4 w-4 text-[#A5A58D]" />
                        </div>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full pl-11 bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors" placeholder="John Doe" />
                      </div>
                    </label>

                    <label className="block space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D] block">Phone / Mobile</span>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                          <Phone className="h-4 w-4 text-[#A5A58D]" />
                        </div>
                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full pl-11 bg-[#F9F9F7] border border-[#E8E4D8] rounded-2xl px-4 py-4 text-sm outline-none focus:border-[#4B5E4A] transition-colors" placeholder="+91 98765 43210" />
                      </div>
                    </label>
                  </div>

                  <button type="submit" className="w-full mt-4 bg-[#4B5E4A] text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-[12px] hover:bg-[#3E4D3E] transition-colors">
                    Confirm Appointment
                  </button>

                  <div className="flex justify-center items-center gap-4 text-[#A5A58D] text-[10px] uppercase tracking-widest mt-1">
                    <span>Secure HTTPS Portal</span>
                    <span className="w-1 h-1 bg-[#D6D3D1] rounded-full"></span>
                    <span>Verified Infrastructure</span>
                  </div>
                </form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
