import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react"; // Icons for expand/collapse
import patternBg from "../assets/pattern.png";

const faqData = [
  {
    question: "What is Oracle NetSuite used for?",
    answer:
      "Oracle NetSuite is a cloud-based ERP solution used for managing accounting, CRM, inventory, eCommerce, and more—all in a unified platform.",
  },
  {
    question: "What size of business is NetSuite suitable for ?",
    answer:
      "NetSuite is ideal for mid-sized to large businesses, as well as fast-growing startups looking for a scalable, all-in-one cloud ERP solution.",
  },
  {
    question: "How much does NetSuite ERP cost?",
    answer:
      "NetSuite pricing depends on the selected modules, number of users, and implementation complexity. It includes a core platform license and optional add-ons.",
  },
  {
    question: "Can NetSuite be customized for my industry?",
    answer:
      "Absolutely. NetSuite offers industry-specific solutions and modules tailored to manufacturing, retail, services, and more.",
  },
  {
    question: "Does NetSuite support multi-currency and global operations?",
    answer:
      "Yes. NetSuite supports 190+ currencies, 27+ languages, and is used in 200+ countries—making it perfect for global businesses.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" 
      className="relative py-16 px-4"
      style={{ backgroundImage: `url(${patternBg})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-white/30"/>
      <div className="relative max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-900 mb-10">
          Frequently Asked Oracle Netsuite Questions
        </h2>
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-300 bg-white/90 rounded-lg shadow-sm">
              <button
                className="w-full flex justify-between items-center py-4 px-6 text-lg font-semibold text-left"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.question}</span>
                {openIndex === index ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </button>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden text-gray-600"
              >
                <p className="py-2 px-6">{item.answer}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
