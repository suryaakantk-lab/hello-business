import { motion } from 'motion/react';
import { FileText, TrendingUp, PieChart, Briefcase, Landmark, BookOpen } from 'lucide-react';

const services = [
  {
    icon: FileText,
    title: 'Income Tax Return',
    description: 'Accurate and timely filing of income tax returns for individuals, professionals, and businesses.',
  },
  {
    icon: Landmark,
    title: 'GST Services',
    description: 'Complete GST registration, monthly/quarterly return filings, and seamless compliance management.',
  },
  {
    icon: PieChart,
    title: 'Bookkeeping',
    description: 'Systematic recording of financial transactions to keep your business records clean and up-to-date.',
  },
  {
    icon: TrendingUp,
    title: 'Tax Planning',
    description: 'Strategic planning to minimize liabilities and maximize your savings legally within the framework.',
  },
  {
    icon: Briefcase,
    title: 'Business Registration',
    description: 'Assistance in setting up ventures, company incorporation, partnership firms, and MSME indexing.',
  },
  {
    icon: BookOpen,
    title: 'Financial Audits',
    description: 'Comprehensive auditing services to ensure financial transparency and statutory adherence.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white border-y border-[#E8E4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <h2 className="text-[#A5A58D] font-bold tracking-[0.2em] uppercase text-[11px] mb-4">Our Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-[#1B261B] mb-6">Comprehensive Financial Solutions</h3>
          <p className="text-lg text-[#6B705C]">
            We offer a wide range of robust taxation and accounting services designed to meet the unique needs of our clients with total compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#F9F9F7] p-8 rounded-[32px] border border-[#E8E4D8] hover:bg-white hover:border-[#D6D3D1] hover:shadow-sm transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-white border border-[#E8E4D8] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#4B5E4A] group-hover:border-[#4B5E4A] transition-all duration-300">
                  <Icon className="w-6 h-6 text-[#4B5E4A] group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-[22px] font-serif text-[#1B261B] mb-3">{service.title}</h4>
                <p className="text-[#6B705C] text-[15px] leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
