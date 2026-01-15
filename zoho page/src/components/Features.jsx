import PropTypes from 'prop-types';
import { MdDashboard, MdSecurity, MdInsights } from "react-icons/md";
import { FaMoneyBillWave, FaChartLine, FaHandsHelping, FaCheckCircle } from "react-icons/fa";
import officeimg2 from "../assets/officeimg2.png";

// FeatureItem component with left-aligned description list and prop validation
const FeatureItem = ({ title, description, icon, iconColor }) => {
  const IconComponent = icon;
  return (
    <div className="p-4 bg-white border border-gray-100 rounded-2xl h-56 flex flex-col justify-between items-center shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:scale-105">
      <IconComponent size={32} className={iconColor} />
      <h1 className="text-lg font-semibold capitalize text-gray-900">{title}</h1>
      <ul className="text-md text-gray-700 mt-2 text-left my-2 space-y-1 w-full">
        {description.map((point, idx) => (
          <li key={idx} className="flex items-center gap-2 justify-start">
            <FaCheckCircle className="text-green-500" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

FeatureItem.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.arrayOf(PropTypes.string).isRequired,
  icon: PropTypes.elementType.isRequired,  // React component prop
  iconColor: PropTypes.string.isRequired,
};

const features = [
  {
    id: 1,
    title: "Unified Business Management",
    description: [
      "ERP, CRM and more in one platform",
      "Real-time visibility across departments",
      "Centralized data management",
      "Streamlined business processes",
    ],
    icon: MdDashboard,
    iconColor: "text-sky-600",
    color: "bg-sky-600",
  },
  {
    id: 2,
    title: "Financial Management",
    description: [
      "Automated accounting processes",
      "Comprehensive financial reporting",
      "Multi-currency and tax support",
      "Audit-ready compliance",
    ],
    icon: FaMoneyBillWave,
    iconColor: "text-indigo-600",
    color: "bg-indigo-600",
  },
  {
    id: 3,
    title: "Advanced Security",
    description: [
      "Role-based access controls",
      "Data encryption and privacy",
      "Robust user authentication",
      "Regular security updates",
    ],
    icon: MdSecurity,
    iconColor: "text-orange-600",
    color: "bg-orange-600",
  },
  {
    id: 4,
    title: "Business Intelligence",
    description: [
      "Customizable dashboards",
      "Real-time analytics",
      "Data-driven insights",
      "Forecasting and planning tools",
    ],
    icon: MdInsights,
    iconColor: "text-rose-600",
    color: "bg-rose-600",
  },
  {
    id: 5,
    title: "Scalability & Flexibility",
    description: [
      "Supports growing businesses",
      "Configurable workflows",
      "Multi-subsidiary management",
      "Global business support",
    ],
    icon: FaChartLine,
    iconColor: "text-emerald-600",
    color: "bg-emerald-600",
  },
  {
    id: 6,
    title: "Customer Support & Services",
    description: [
      "24/7 global support",
      "Extensive partner network",
      "Implementation assistance",
      "Training and resources",
    ],
    icon: FaHandsHelping,
    iconColor: "text-pink-600",
    color: "bg-pink-600",
  },
];

const Features = () => {
  return (
    <section id="whychooseagsuite" className="py-8 bg-cover">
      <div className="max-w-7xl mx-auto px-5 sm:px-10 md:px-12 lg:px-5">
        <h2 className="text-3xl font-bold mb-10 text-center bg-gradient-to-r from-black via-black to-black bg-clip-text text-transparent">
          Oracle Netsuite Advantages
        </h2>
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10 xl:gap-14">
          {/* Feature grid */}
          <div className="lg:w-[55%] xl:w-3/5 grid sm:grid-cols-2 gap-8">
            {features.map((feature) => (
              <FeatureItem key={feature.id} {...feature} />
            ))}
          </div>
          {/* Text content */}
          <div className="flex-1 py-10 lg:py-8 space-y-8 max-w-2xl">
            <div className="relative flex justify-center items-center mb-6">
              <span className="absolute top-0 right-0 translate-x-1/3 -translate-y-1/3 w-40 h-24 rounded-full bg-gradient-to-tr from-orange-300 via-red-200 to-red-400 blur-2xl opacity-70 z-0" />
              <img
                src={officeimg2}
                alt="Oracle Netsuite"
                className="mb-15 rounded-2xl mx-auto relative z-10"
              />
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              Ready to Transform Your Business?
            </h2>
            <p className="text-gray-700 text-lg">
              Join thousands of businesses that have streamlined their operations with Oracle Netsuite.
            </p>
            <div className="flex">
              <a
                href="#"
                className="bg-red-500 text-white text-xl rounded-full px-6 font-bold h-12 flex w-max items-center"
              >
                Try it now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
