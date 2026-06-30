import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Clock } from 'lucide-react';

export default function Footer() {
  const schedule = [
    { day: "Monday", time: "10:00 AM – 8:00 PM" },
    { day: "Tuesday", time: "10:00 AM – 8:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 8:00 PM" },
    { day: "Thursday", time: "10:00 AM – 8:00 PM" },
    { day: "Friday", time: "10:00 AM – 9:00 PM" },
    { day: "Saturday", time: "9:00 AM – 9:00 PM" },
    { day: "Sunday", time: "9:00 AM – 7:00 PM" },
  ];

  return (
    <footer id="contact" className="bg-stone-950 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="lg:col-span-1">
            <a href="#" className="font-serif text-3xl font-bold text-white mb-6 block">
              Aura <span className="text-amber-600">Unisex Salon</span>
            </a>
            <p className="text-stone-400 font-light mb-6">
              Style. Confidence. You. Premium hair, beauty, grooming, and wellness services.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold text-xl mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Phone className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <div>
                  <p>+91 98765 43210</p>
                  <p className="text-sm text-stone-500">Also on WhatsApp</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <p>hello@aurasalon.in</p>
              </li>
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <p>123 Park Avenue,<br />Saheed Nagar,<br />Bhubaneswar, Odisha 751007</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif font-bold text-xl mb-6">Working Hours</h4>
            <ul className="space-y-2">
              {schedule.map((item, index) => (
                <li key={index} className="flex justify-between text-sm">
                  <span className="text-stone-400">{item.day}</span>
                  <span className="text-stone-300">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
        
        <div className="mt-20 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p>© 2026 Aura Unisex Salon. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
