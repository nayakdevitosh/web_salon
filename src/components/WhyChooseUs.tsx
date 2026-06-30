import { CheckCircle2 } from 'lucide-react';

const reasons = [
  "Certified Professionals",
  "Premium Products",
  "Hygienic Environment",
  "Personalized Consultation",
  "Affordable Luxury",
  "Latest Styling Techniques",
  "Relaxing Spa Experience",
  "Easy Online Booking",
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-8 leading-tight">
              The Perfect Blend of <span className="italic font-light text-amber-800">Skill & Comfort</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0" />
                  <span className="text-stone-700 font-medium">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=2574&auto=format&fit=crop" 
              alt="Salon products" 
              className="rounded-2xl w-full h-64 object-cover"
            />
            <img 
              src="https://images.unsplash.com/photo-1516975080661-468e1af494eb?q=80&w=2574&auto=format&fit=crop" 
              alt="Hair styling" 
              className="rounded-2xl w-full h-64 object-cover mt-8"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
