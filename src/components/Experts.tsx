const experts = [
  {
    name: "Aarav Sharma",
    role: "Senior Hair Stylist",
    experience: "8 Years Experience",
    skills: "Hair Cutting • Hair Color • Styling",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop"
  },
  {
    name: "Priya Kapoor",
    role: "Beauty Expert",
    experience: "7 Years Experience",
    skills: "Facials • Skincare • Waxing",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop"
  },
  {
    name: "Neha Singh",
    role: "Bridal Makeup Artist",
    experience: "10 Years Experience",
    skills: "HD Makeup • Airbrush Makeup",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1364&auto=format&fit=crop"
  },
  {
    name: "Rohan Das",
    role: "Men's Grooming Specialist",
    experience: "6 Years Experience",
    skills: "Hair Styling • Beard Design",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1287&auto=format&fit=crop"
  }
];

export default function Experts() {
  return (
    <section id="experts" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">Our Team</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-stone-900">
            Meet Our <span className="italic font-light">Experts</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {experts.map((expert, index) => (
            <div key={index} className="group text-center">
              <div className="relative overflow-hidden rounded-full w-48 h-48 mx-auto mb-6 border-4 border-stone-50 shadow-lg">
                <img 
                  src={expert.image} 
                  alt={expert.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h4 className="text-xl font-serif font-bold text-stone-900">{expert.name}</h4>
              <p className="text-amber-700 font-medium text-sm mt-1 mb-2">{expert.role}</p>
              <p className="text-stone-500 text-sm mb-1">{expert.experience}</p>
              <p className="text-stone-400 text-xs font-light">{expert.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
