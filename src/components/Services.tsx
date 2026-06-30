import { Scissors, Sparkles, Smile, Droplets, Heart } from 'lucide-react';

const serviceCategories = [
  {
    title: 'Hair Services',
    icon: <Scissors className="w-6 h-6" />,
    items: ['Haircut', 'Hair Styling', 'Hair Spa', 'Hair Smoothening', 'Hair Straightening', 'Keratin Treatment', 'Hair Coloring', 'Hair Highlights', 'Beard Styling', 'Hair Wash'],
  },
  {
    title: 'Beauty Services',
    icon: <Sparkles className="w-6 h-6" />,
    items: ['Facial', 'Cleanup', 'Bleach', 'Threading', 'Waxing', 'Body Polishing', 'Detan Treatment'],
  },
  {
    title: 'Makeup & Styling',
    icon: <Smile className="w-6 h-6" />,
    items: ['Bridal Makeup', 'HD Makeup', 'Airbrush Makeup', 'Party Makeup', 'Engagement Makeup', 'Saree Draping', 'Hair Styling'],
  },
  {
    title: 'Nail Studio',
    icon: <Droplets className="w-6 h-6" />,
    items: ['Manicure', 'Pedicure', 'Gel Polish', 'Nail Extensions', 'Nail Art'],
  },
  {
    title: 'Spa & Wellness',
    icon: <Heart className="w-6 h-6" />,
    items: ['Head Massage', 'Aroma Therapy', 'Full Body Massage', 'Foot Spa', 'Relaxation Therapy'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-stone-900">
            A Complete Range of <span className="italic font-light">Luxury Services</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((category, index) => (
            <div 
              key={index} 
              className="bg-stone-50 rounded-2xl p-8 border border-stone-100 hover:shadow-xl hover:border-stone-200 transition-all group"
            >
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-amber-700 mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h4 className="text-xl font-serif font-bold text-stone-900 mb-4">{category.title}</h4>
              <ul className="space-y-2">
                {category.items.map((item, i) => (
                  <li key={i} className="text-stone-600 flex items-start gap-2">
                    <span className="text-amber-500 mt-1.5 text-[10px]">●</span>
                    <span className="font-light">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
