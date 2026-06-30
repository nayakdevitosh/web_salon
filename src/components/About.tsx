export default function About() {
  return (
    <section id="about" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-w-4 aspect-h-5 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521590832167-7bfc1748b565?q=80&w=2340&auto=format&fit=crop"
                alt="Spa treatment"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-amber-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob"></div>
            <div className="absolute -top-8 -left-8 w-48 h-48 bg-stone-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>
          
          <div className="lg:pl-10">
            <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6 leading-tight">
              Where Beauty Begins with <span className="italic font-light text-amber-800">Confidence</span>
            </h3>
            <div className="space-y-6 text-stone-600 font-light leading-relaxed text-lg">
              <p>
                At Aura Unisex Salon, we believe beauty begins with confidence. Our certified stylists and beauty experts combine creativity with the latest trends to provide personalized services tailored to every client.
              </p>
              <p>
                Whether you're preparing for a special occasion or simply treating yourself, we ensure every visit is relaxing, refreshing, and memorable.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8 pt-8 border-t border-stone-200">
              <div>
                <p className="text-4xl font-serif font-bold text-stone-900">10+</p>
                <p className="text-stone-500 mt-1">Years of Excellence</p>
              </div>
              <div>
                <p className="text-4xl font-serif font-bold text-stone-900">5k+</p>
                <p className="text-stone-500 mt-1">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
