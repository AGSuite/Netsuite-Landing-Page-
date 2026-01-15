import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Hammer,
  Plug,
  Settings,
  Headset,
  BookOpenCheck,
} from "lucide-react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// import PartnerAward from "../assets/netsuitelogo.webp"; // ✅ Ensure image exists
import patternBg from "../assets/pattern.png";

const reasons = [
  // {
  //   type: "image",
  //   image: PartnerAward,
  // },
  {
    title: "NetSuite ERP & CRM Implementation",
    description:
      "Comprehensive planning, execution, and ongoing support for seamless NetSuite ERP and CRM integration, including data migration, testing, training, and post-deployment assistance.",
    icon: Hammer,
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "SuiteCommerce Implementation",
    description:
      "B2B/B2C e-commerce sites integrated with POS, order management, and inventory, plus design, customization, integration, and SEO optimization.",
    icon: Plug,
    bgColor: "bg-green-100",
    iconColor: "text-green-600",
  },
  {
    title: "NetSuite Integration",
    description:
      "Seamless integration using SuiteCloud REST/SOAP web services for marketplaces, 3PL, shipping, EDI, HR, payroll, and more.",
    icon: Settings,
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    title: "NetSuite Optimisation",
    description:
      "Enhance efficiency and performance with custom dashboards, CRM optimization, and workflow streamlining to reduce costs and improve usability.",
    icon: Headset,
    bgColor: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    title: "NetSuite Customisation",
    description:
      "Tailor NetSuite with SuiteCloud, SuiteScript, SuiteTalk, and SuiteBuilder for custom fields, workflows, scripts, reports, and integrations.",
    icon: BookOpenCheck,
    bgColor: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
  {
    title: "NetSuite Consulting",
    description:
      "Implementation, assessment, and customization services to streamline operations and maximize NetSuite automation tools.",
    icon: Hammer,
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "NetSuite Administration",
    description:
      "Ongoing optimization and administration to improve efficiency, lower costs, and enhance usability for business growth.",
    icon: Settings,
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    title: "NetSuite OpenAir Management Support",
    description:
      "Expert support for NetSuite OpenAir PSA, including resource management, project tracking, billing, and tailored integration.",
    icon: Headset,
    bgColor: "bg-pink-100",
    iconColor: "text-pink-600",
  },
  {
    title: "NetSuite Training",
    description:
      "Training programs for end-users and administrators, from basic operations to advanced customization, to optimize NetSuite usage.",
    icon: BookOpenCheck,
    bgColor: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
];

const Services = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft,  } = scrollRef.current;
      const scrollAmount = 340; // slightly more than min-w-[320px] for overlap
      if (direction === "left") {
        scrollRef.current.scrollTo({ left: scrollLeft - scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollTo({ left: scrollLeft + scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="why-agsuite"
      className="w-full py-20 px-6 md:px-12 lg:px-20 bg-white text-center relative"
      style={{ backgroundImage: `url(${patternBg})`, backgroundRepeat: 'no-repeat', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
            <div className="absolute inset-0 bg-white/20"/>

      <h2 className="text-3xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-900 mb-12">
        Oracle Netsuite Services
      </h2>
      <div className="relative max-w-6xl mx-auto">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg rounded-full p-2 text-red-500 hover:bg-red-100 transition"
          aria-label="Scroll left"
        >
          <FaChevronLeft size={24} />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto overflow-y-hidden pb-4 scrollbar-hide scroll-smooth"
          style={{ scrollBehavior: 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.1 }}
              whileHover={{ scale: 1.1, y: 5 }}
              className="min-w-[320px] bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl shadow-gray-200 transition-all duration-300 flex flex-col items-center text-center"
            >
              {item.type === "image" ? (
                <img
                  src={item.image}
                  alt="Partner Award"
                  className="w-60 h-auto mt-15 "
                />
              ) : (
                <div
                  className={`flex items-center justify-center w-16 h-16 rounded-full ${item.bgColor} mb-4 shadow-inner`}
                >
                  {item.icon && (
                    <item.icon className={`w-7 h-7 ${item.iconColor}`} />
                  )}
                </div>
              )}
              <p className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </p>
              {item.description && (
                <p className="text-sm text-gray-600">{item.description}</p>
              )}
            </motion.div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg rounded-full p-2 text-red-500 hover:bg-red-100 transition"
          aria-label="Scroll right"
        >
          <FaChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default Services;
