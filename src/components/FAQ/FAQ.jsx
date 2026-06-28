import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import faqs from "../../data/faq";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-16 px-6 bg-gray-50">
      {/* <h2 className="text-3xl font-bold text-center mb-10 pt-32">
        FAQ
      </h2> */}
{/* Section Heading */}
<div className="text-center mb-20 pt-10">
  <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700 shadow-sm">
    ❓ Frequently Asked Questions
  </span>

  <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
    Have
    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
      {" "}Questions?
    </span>
    <br />
    We've Got
    <span className="text-blue-600"> Answers</span>
  </h2>

  <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
    Find answers to the most common questions about the course,
    enrollment process, live classes, certificates, payments,
    and career support.
  </p>
</div>
      <div className="max-w-4xl mx-auto px-6">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-xl shadow border">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5"
              >
                <span>{faq.question}</span>

                {activeIndex === index ? (
                  <ChevronUp />
                ) : (
                  <ChevronDown />
                )}
              </button>

              {activeIndex === index && (
                <div className="px-5 pb-5">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;