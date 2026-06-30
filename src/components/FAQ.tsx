import { Plus } from 'lucide-react';

const faqs = [
  {
    question: "Do I need an appointment?",
    answer: "Walk-ins are welcome, but appointments are recommended to ensure you receive prompt service without waiting."
  },
  {
    question: "Which products do you use?",
    answer: "We use premium professional salon brands suitable for different hair and skin types to ensure the best results and care."
  },
  {
    question: "Is parking available?",
    answer: "Yes, complimentary parking is available for all our customers right outside the salon premises."
  },
  {
    question: "Do you provide bridal packages?",
    answer: "Yes, customized bridal and pre-bridal packages are available. Please contact us for a personalized consultation."
  },
  {
    question: "Are services available for both men and women?",
    answer: "Yes, we are a unisex salon providing complete grooming and beauty services for all."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-stone-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-amber-700 uppercase mb-3">FAQ</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-stone-900">
            Frequently Asked <span className="italic font-light">Questions</span>
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
              <summary className="flex items-center justify-between cursor-pointer font-serif font-bold text-lg text-stone-900 marker:content-none">
                {faq.question}
                <Plus className="w-5 h-5 text-amber-700 group-open:rotate-45 transition-transform" />
              </summary>
              <p className="mt-4 text-stone-600 font-light leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
