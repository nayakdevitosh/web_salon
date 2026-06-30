import { Calendar, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop"
          alt="Salon background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-amber-400 font-medium tracking-widest uppercase text-sm mb-4 block">
          Style. Confidence. You.
        </span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
          Transform Your Style with <span className="italic font-light">Expert Care</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-stone-200 max-w-2xl mx-auto font-light leading-relaxed mb-10">
          Luxury salon services for men and women including haircuts, hair coloring, facials, makeup, spa therapies, nail care, and professional grooming.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-700 text-white rounded-full hover:bg-amber-600 transition-all font-medium text-lg"
          >
            <Calendar className="w-5 h-5" />
            Book Appointment
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-stone-900 rounded-full hover:bg-stone-100 transition-all font-medium text-lg"
          >
            View Services
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
