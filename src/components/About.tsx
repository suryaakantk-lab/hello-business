import { motion } from 'motion/react';
import { Plus, Award, Users, Clock } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '10', icon: Clock },
    { label: 'Happy Clients', value: '500', icon: Users },
    { label: 'Cases Solved', value: '1k', icon: Award },
  ];

  return (
    <section id="about" className="py-24 bg-[#F9F9F9] overflow-hidden border-y border-[#E8E4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden relative border border-[#E8E4D8]">
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2940&auto=format&fit=crop" 
                alt="Accounting Professional" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#A5A58D]/10 mix-blend-multiply"></div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-8 -right-8 bg-[#4B5E4A] text-white p-8 rounded-[32px] hidden md:block shadow-sm">
              <span className="text-5xl font-serif flex items-center">10 <Plus className="w-8 h-8 ml-1 text-[#E8E4D8]" /></span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold block mt-4 text-[#E8E4D8]">Years of Trusted<br/>Experience</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 lg:pl-6"
          >
            <h2 className="text-[#A5A58D] font-bold tracking-[0.2em] uppercase text-[11px] mb-4">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-[#1B261B] mb-8 leading-[1.1]">Navigating your financial journey with clarity.</h3>
            
            <div className="p-7 bg-[#EDEDE9] rounded-[32px] border border-[#D6D3D1] mb-8">
              <p className="text-[16px] italic text-[#4B5E4A] leading-relaxed">"Our mission is to demystify complex tax laws and empower our clients to make informed, highly profitable decisions."</p>
            </div>
            
            <p className="text-[17px] text-[#6B705C] mb-12 leading-relaxed">
              At Suryaakant Karande Taxation & Accounting Services, we believe that sound financial management is the bedrock of any successful enterprise or individual wealth strategy. With deep expertise in GST, Income Tax, and corporate compliance, we provide rigorous, ethical, and personalized financial stewardship.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i}>
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="w-5 h-5 text-[#A5A58D]" />
                      <span className="font-serif text-[32px] text-[#1B261B] leading-none">{stat.value}<span className="text-[#4B5E4A]">+</span></span>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#A5A58D]">{stat.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
