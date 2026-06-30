import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "Amazing experience! The staff was friendly, and my haircut turned out exactly how I wanted.",
    author: "Ananya S."
  },
  {
    text: "Professional service and a very clean salon. Highly recommended.",
    author: "Rahul M."
  },
  {
    text: "Loved the bridal makeup. It stayed flawless throughout the wedding.",
    author: "Sneha P."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-stone-900">
            What Our <span className="italic font-light">Clients Say</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <div className="flex gap-1 mb-6 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              <p className="text-stone-600 italic mb-6 text-lg leading-relaxed">
                "{testimonial.text}"
              </p>
              <p className="font-serif font-bold text-stone-900">— {testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
