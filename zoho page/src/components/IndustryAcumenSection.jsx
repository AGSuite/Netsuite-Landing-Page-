import { useState } from "react";
import {
  FaLaptopCode,
  FaUsers,
  FaTruck,
  FaBullhorn,
  FaNewspaper,
  FaStore,
  FaIndustry,
} from "react-icons/fa";

const industryAcumenData = [
  {
    name: "Software and Technology",
    icon: <FaLaptopCode />,
    summary: "Driving innovation and scalability through automation, analytics, and global reach.",
    insights: [
      "Automated reporting and analytics",
      "Global scalability and cloud adoption",
      "Enhanced data security and compliance",
      "Agile product development cycles",
      "Investor transparency and confidence"
    ],
  },
  {
    name: "IT and Professional Services",
    icon: <FaUsers />,
    summary: "Optimizing project delivery, resource management, and client satisfaction.",
    insights: [
      "Streamlined project tracking and billing",
      "Improved cash flow with automated invoicing",
      "Real-time resource allocation",
      "Global team collaboration",
      "Accurate time and expense management"
    ],
  },
  {
    name: "Wholesale Distribution",
    icon: <FaTruck />,
    summary: "Maximizing supply chain efficiency and inventory visibility for seamless distribution.",
    insights: [
      "Live inventory management",
      "Automated order processing",
      "Optimized procurement cycles",
      "Demand forecasting for seasonal peaks",
      "Reduced shrinkage and delivery times"
    ],
  },
  {
    name: "Advertising and Digital Marketing Agencies",
    icon: <FaBullhorn />,
    summary: "Aligning campaigns with KPIs and budgets for measurable marketing ROI.",
    insights: [
      "Integrated campaign and financial tracking",
      "Content scheduling and budget control",
      "Automated client billing",
      "Cross-team collaboration",
      "Transparent campaign performance"
    ],
  },
  {
    name: "Media and Publishing",
    icon: <FaNewspaper />,
    summary: "Enabling recurring revenue and content monetization through automation.",
    insights: [
      "Automated subscription billing",
      "Royalty payment accuracy",
      "Editorial calendar optimization",
      "Content archive monetization",
      "Consistent customer retention"
    ],
  },
  {
    name: "Retail & E-Commerce",
    icon: <FaStore />,
    summary: "Delivering omnichannel growth and customer loyalty with unified commerce.",
    insights: [
      "Unified order and inventory management",
      "Click-and-collect optimization",
      "Automated returns handling",
      "Real-time promotions and loyalty programs",
      "Faster fulfillment and delivery"
    ],
  },
  {
    name: "Transportation and Logistics",
    icon: <FaTruck />,
    summary: "Streamlining logistics with real-time tracking and predictive analytics.",
    insights: [
      "Integrated logistics tracking",
      "Predictive fleet maintenance",
      "Geo-optimized delivery mapping",
      "Live shipment tracking",
      "Reduced delivery errors"
    ],
  },
  {
    name: "Manufacturing",
    icon: <FaIndustry />,
    summary: "Enhancing production efficiency and quality control through automation.",
    insights: [
      "Real-time supply chain visibility",
      "Lean manufacturing improvements",
      "Automated quality checkpoints",
      "Multi-plant coordination",
      "Reduced production delays"
    ],
  },
];

export default function IndustryAcumenSection() {
  const [selected, setSelected] = useState(industryAcumenData[0]);

  return (
    <section className="bg-white py-12 px-2 sm:px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Industry Selector */}
        <div className="col-span-1 space-y-3">
          {industryAcumenData.map((industry, idx) => (
            <button
              key={industry.name}
              onClick={() => setSelected(industry)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all shadow-sm text-left hover:bg-gradient-to-r from-red-50 to-purple-50
                ${selected.name === industry.name ? "bg-gradient-to-r from-red-500 to-purple-400 text-white border-red-900" : "bg-blue-50 text-black border-red-50"}`}
            >
              <span className="text-2xl">{industry.icon}</span>
              <span className="font-semibold text-base">{industry.name}</span>
            </button>
          ))}
        </div>
        {/* Acumen Details */}
        <div className="col-span-2 flex flex-col justify-center items-start bg-gradient-to-br from-blue-50 via-red-50 to-purple-50 rounded-2xl shadow-lg p-6 md:p-10 min-h-[320px]">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-gray-800">{selected.name}</h3>
          <p className="text-gray-700 mb-5 text-base sm:text-lg">{selected.summary}</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 text-base">
            {selected.insights.map((insight, idx) => (
              <li key={idx}>{insight}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}