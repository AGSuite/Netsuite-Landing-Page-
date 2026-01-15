import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { Layers, BarChart4, DollarSign } from "lucide-react";

const netsuiteCards = [
  {
    id: "benefits",
    title: "NetSuite ERP Benefits",
    description: "Experience streamlined operations and complete business visibility.",
    points: [
      "Automate Financial Processes",
      "Gain Inventory Visibility",
      "Supply Chain Optimization",
      "Flawless Order Management",
      "Increase Warehouse Efficiency",
    ],
  },
  {
    id: "challenges",
    title: "Challenges NetSuite ERP Solves",
    description: "Eliminate bottlenecks and solve critical business challenges.",
    points: [
      "Manual Processes",
      "Data Accessibility",
      "Data Integrity",
      "Meeting Expectations",
      "Balancing Supply and Demand",
      "Inventory Insights",
    ],
  },
  {
    id: "roi",
    title: "ROI Experienced by Organizations Using NetSuite",
    description: "Achieve measurable results with NetSuite ERP.",
    points: [
      "Reduced IT costs by 50% or more",
      "Accelerated financial close by 20%-50%",
      "Cut order-to-cash cycle by more than 50%",
      "Reduced audit preparation time by 50%",
      "Reduced invoicing costs by 25%-75%",
      "Reduced days sales outstanding (DSO) by 10%-20%",
    ],
  },
];

const WhyLoveNetSuite = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="whyyoulllovenetsuite" className="py-16 px-4 sm:px-8 md:px-12 bg-white">
      <h4 className="text-3xl md:text-3xl font-bold text-center mb-12 text-gray-800">
        Why You’ll Love NetSuite
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {netsuiteCards.map((card) => {
          let CardIcon;
          if (card.id === "benefits") CardIcon = <Layers className="text-blue-500" size={48} />;
          else if (card.id === "challenges") CardIcon = <BarChart4 className="text-purple-500" size={48} />;
          else if (card.id === "roi") CardIcon = <DollarSign className="text-green-500" size={48} />;
          return (
            <motion.div
              key={card.id}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              initial={{ scale: 0.95 }}
              whileHover={{ scale: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="rounded-xl p-6 bg-gradient-to-r from-pink-50 via-orange-50  to-red-50 shadow-md cursor-pointer relative overflow-hidden "
            >
              <div className="flex justify-center mb-4">
                {CardIcon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">{card.title}</h3>
              <p className="text-gray-600 mb-4 text-center">{card.description}</p>

              <AnimatePresence>
                {hoveredCard === card.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-4 border-t border-gray-200 pt-3"
                  >
                    <ul className="space-y-2 text-sm text-gray-600">
                      {card.points.map((point, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="flex items-center gap-2"
                        >
                          <FaCheckCircle className="text-green-500 ml-5" size={20} />
                          <span className="text-red-800">{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyLoveNetSuite;