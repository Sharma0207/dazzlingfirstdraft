import { useState } from "react";
import { ChevronDown } from "lucide-react";
import BookCallButton from "../Ui/BookCallButton";

const faqItems = [
  {
    id: "faq-1",
    question: "How fast is same-day delivery?",
    answer:
      "Our same-day delivery service is designed to be swift and efficient. We process orders quickly to ensure your course materials arrive the same day.",
  },
  {
    id: "faq-2",
    question: "Is it expensive to offer same-day delivery?",
    answer:
      "Same-day delivery pricing is competitive and designed to be affordable. We offer various delivery options to suit your budget and timeline.",
  },
  {
    id: "faq-3",
    question: "Where are these fulfilment centers located?",
    answer:
      "Our fulfillment centers are strategically located across major cities to ensure fast and reliable delivery to our students across the region.",
  },
  {
    id: "faq-4",
    question: "How will customers be able to choose this delivery option?",
    answer:
      "During checkout, customers can select their preferred delivery option from the available choices based on their location and timing needs.",
  },
  {
    id: "faq-5",
    question: "How can I get Localli?",
    answer:
      "You can access Localli by signing up on our platform and selecting the Localli option during your course enrollment process.",
  },
];

export default function FAQ() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="bg-white py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <p className="font-libre-franklin text-accent font-medium text-sm uppercase tracking-widest mb-4">
            Register for study
          </p>
          <h2 className="font-playfair-display text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
            Uncover your potential with <span className="text-accent">our</span>{" "}
            assistance.
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12">
          {/* Left Column - Image with Overlay Card */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden h-96 sm:h-[500px] lg:h-full min-h-96 lg:min-h-[500px] bg-gray-200">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/430e272a3288f39222bb38a03dc4d3463ca19fa6?width=1428"
                alt="Nail technology classroom"
                className="w-full h-full object-cover"
              />

              {/* Overlay Card */}
              <div className="absolute inset-0 flex items-end p-6 md:p-8">
                <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg max-w-sm w-full">
                  <h3 className="font-playfair-display text-2xl md:text-3xl font-semibold text-black mb-3">
                    Still Have Questions?
                  </h3>
                  <p className="font-libre-franklin text-sm md:text-base text-gray-700 mb-6 leading-relaxed">
                    We're here to help—reach out to us for more information!
                  </p>
                  <BookCallButton text="Enquire Now" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - FAQ Accordion */}
          <div className="flex flex-col justify-start">
            <div className="space-y-0">
              {faqItems.map((item, index) => (
                <div
                  key={item.id}
                  className={`border-b border-gray-300 ${
                    index === 0 ? "border-t" : ""
                  }`}
                >
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="w-full flex items-center justify-between py-5 md:py-6 px-0 hover:text-accent transition-colors text-left group"
                  >
                    <h3 className="font-roboto text-base md:text-xl font-normal text-gray-800 group-hover:text-accent transition-colors">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`w-6 h-6 md:w-7 md:h-7 text-gray-800 group-hover:text-accent transition-all flex-shrink-0 ${
                        expandedId === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedId === item.id && (
                    <div className="pb-5 md:pb-6 px-0 animate-in fade-in duration-300">
                      <p className="font-roboto text-base text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
