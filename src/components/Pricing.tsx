const prices = [
  { service: "Men's Haircut", price: "₹299" },
  { service: "Women's Haircut", price: "₹599" },
  { service: "Beard Styling", price: "₹199" },
  { service: "Hair Spa", price: "₹999" },
  { service: "Hair Coloring", price: "₹1499" },
  { service: "Facial", price: "₹1299" },
  { service: "Cleanup", price: "₹799" },
  { service: "Waxing", price: "₹499 onwards" },
  { service: "Pedicure", price: "₹899" },
  { service: "Manicure", price: "₹799" },
  { service: "Bridal Makeup", price: "₹9999" },
  { service: "Party Makeup", price: "₹2999" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-stone-900 text-stone-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-500 uppercase mb-3">Pricing</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-white">
            Transparent & <span className="italic font-light">Affordable Luxury</span>
          </h3>
          <p className="mt-4 text-stone-400 font-light max-w-2xl mx-auto">
            Experience premium services without the premium price tag. Here is a quick look at some of our popular services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {prices.map((item, index) => (
            <div key={index} className="flex justify-between items-center py-4 border-b border-stone-800">
              <span className="text-lg font-light tracking-wide">{item.service}</span>
              <span className="font-serif font-bold text-amber-500 text-xl">{item.price}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-stone-400 text-sm italic">
            * Prices may vary based on hair length, product choice, and specific requirements. Contact us for detailed pricing.
          </p>
        </div>
      </div>
    </section>
  );
}
