export default function Gallery() {
  const categories = [
    "Haircuts",
    "Hair Color",
    "Bridal Makeup",
    "Nail Art",
    "Spa",
    "Salon Interior"
  ];

  const images = [
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2671&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2669&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2636&auto=format&fit=crop"
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Gallery</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 mb-8">
            Our <span className="italic font-light">Portfolio</span>
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, i) => (
              <span key={i} className="px-4 py-2 rounded-full border border-stone-200 text-stone-600 text-sm font-medium hover:bg-stone-50 cursor-pointer transition-colors">
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <div key={index} className="aspect-w-1 aspect-h-1 overflow-hidden rounded-xl group relative">
              <img 
                src={src} 
                alt="Gallery item" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
