
import { useState } from "react";

const FAQS = [
  {
    question: "What conditions does ketamine therapy treat?",
    answer:
      "Ketamine therapy is used to treat depression, anxiety, PTSD, and chronic pain.",
  },
  {
    question: "How does ketamine work?",
    answer:
      "Ketamine works by targeting NMDA receptors in the brain, creating new neural connections.",
  },
  {
    question: "Is ketamine therapy safe?",
    answer:
      "Yes, when administered in a controlled medical environment, it is considered safe.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "The number of sessions depends on individual conditions, usually 6-8 sessions.",
  },
  {
    question: "Will I be conscious during the infusion?",
    answer:
      "Yes, most patients remain conscious but feel deeply relaxed.",
  },
  {
    question: "Can I drive after treatment?",
    answer:
      "No, patients are advised not to drive until the effects wear off.",
  },
];

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section
      aria-label="Frequently asked questions"
      className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 lg:px-40 px-0 lg:mt-22 lg:pb-0 md:pb-22 pb-40"
    >
      <div className="h-full">
        <div className="lg:py-12 py-9 lg:px-1 px-4">
          <div className="lg:space-y-7 space-y-10">
            {FAQS.map((faq, index) => {
              const isOpen = activeIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={faq.question}
                  className="border-b border-gray-400 lg:pb-4"
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="w-full flex justify-between items-center text-left cursor-pointer"
                  >
                    <h3 className="lg:text-[1.6vw] text-[4.4vw] md:text-[2.1vw] text-[#222221FF]">
                      {faq.question}
                    </h3>

                    <span
                      aria-hidden="true"
                      className="text-xl ml-4 shrink-0"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    id={answerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-gray-600 pt-2 pb-3">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
