import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-32 flex items-center min-h-[90vh] overflow-hidden bg-white">
      {/* Subtle organic background element instead of dark overlay */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#EDEDE9] rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-serif font-semibold text-[#1B261B] leading-[1.05] mb-8">
                Strategic Taxation & <br />
                <span className="italic text-[#4B5E4A]">Accounting Precision.</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-[#6B705C] mb-12 max-w-lg leading-relaxed">
                Providing comprehensive financial guidance for businesses and individuals since 2008. We simplify complexity so you can focus on growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#booking"
                  className="inline-flex items-center justify-center px-8 py-4.5 text-[12px] font-bold text-white uppercase tracking-[0.2em] bg-[#4B5E4A] rounded-[20px] hover:bg-[#3E4D3E] transition-colors duration-200"
                >
                  Book a Consultation
                </a>
                
                <a 
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4.5 text-[12px] font-bold text-[#6B705C] uppercase tracking-[0.2em] border border-[#E8E4D8] bg-white rounded-[20px] hover:bg-[#F9F9F7] hover:text-[#2D2D2D] transition-colors duration-200"
                >
                  Explore Services
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative mt-16 lg:mt-0 hidden lg:block">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-8 rounded-[40px] shadow-sm border border-[#E8E4D8] max-w-[340px] w-full z-10"
              >
                <div className="flex items-start gap-5 mb-8">
                  <div className="w-14 h-14 bg-[#F9F9F7] border border-[#E8E4D8] rounded-[20px] flex items-center justify-center shrink-0">
                    <Calculator className="w-6 h-6 text-[#4B5E4A]" />
                  </div>
                  <div className="pt-1">
                    <h3 className="text-[#1B261B] font-serif text-[22px] mb-2 leading-tight">Maximized Returns</h3>
                    <p className="text-[#6B705C] text-[15px] leading-relaxed">We ensure you keep more of what you earn with strategic planning.</p>
                  </div>
                </div>
                
                <div className="p-6 bg-[#EDEDE9] rounded-[24px] border border-[#D6D3D1]">
                  <p className="text-sm italic text-[#6B705C] leading-relaxed">"Integrity in accounting is the cornerstone of business trust. Our goal is your peace of mind."</p>
                </div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
