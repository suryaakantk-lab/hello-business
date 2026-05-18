export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#EDEDE9] border-t border-[#D6D3D1] text-[#6B705C] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 pr-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#4B5E4A] rounded-full flex items-center justify-center text-white font-bold text-xl">S</div>
              <div className="flex flex-col justify-center translate-y-0.5">
                <span className="font-serif text-2xl font-semibold tracking-tight text-[#1B261B] leading-none mb-[3px]">Suryaakant Karande</span>
                <span className="text-[9px] text-[#A5A58D] font-bold tracking-[0.2em] uppercase leading-none">Taxation & Accounting</span>
              </div>
            </div>
            <p className="text-[15px] max-w-md leading-relaxed mb-6">
              Expert financial solutions for individuals and businesses. Turning complex financial data into clear strategies for growth since 2008.
            </p>
          </div>
          
          <div>
            <h4 className="text-[#1B261B] text-[11px] font-bold tracking-[0.2em] uppercase mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">Home</a></li>
              <li><a href="#about" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">About Us</a></li>
              <li><a href="#services" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">Services</a></li>
              <li><a href="#booking" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">Book Consultation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#1B261B] text-[11px] font-bold tracking-[0.2em] uppercase mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#4B5E4A] text-[14px] transition-colors block font-medium">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-[#D6D3D1] text-[11px] font-bold uppercase tracking-[0.2em] flex flex-col md:flex-row justify-between items-center text-[#A5A58D]">
          <p>&copy; {currentYear} Suryaakant Karande Services.</p>
          <p className="mt-4 md:mt-0 flex items-center gap-1.5">
            Hosted on <span className="text-[#4B5E4A]">Hostinger</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
