import {
  FaLaptopCode,
  FaUserTie,
  FaTruckLoading,
  FaBullhorn,
  FaNewspaper,
  FaShoppingCart,
  FaShippingFast,
  FaIndustry,
} from "react-icons/fa";

const industries = [
  {
    id: 1,
    title: "Software and Technology",
    description:
      "Empowering software firms with scalable solutions for growth and innovation.",
    icon: <FaLaptopCode className="w-8 h-8 text-blue-600" />,
  },
  {
    id: 2,
    title: "IT and Professional Services",
    description:
      "Optimizing service delivery and resource management for IT providers.",
    icon: <FaUserTie className="w-8 h-8 text-green-600" />,
  },
  {
    id: 3,
    title: "Wholesale Distribution",
    description:
      "Streamlining supply chains and inventory for wholesale distributors.",
    icon: <FaTruckLoading className="w-8 h-8 text-yellow-600" />,
  },
  {
    id: 4,
    title: "Advertising and Digital Marketing Agencies",
    description:
      "Managing campaigns, clients, and reporting with powerful ERP tools.",
    icon: <FaBullhorn className="w-8 h-8 text-red-600" />,
  },
  {
    id: 5,
    title: "Media and Publishing",
    description:
      "Driving audience engagement and monetization through modern systems.",
    icon: <FaNewspaper className="w-8 h-8 text-indigo-600" />,
  },
  {
    id: 6,
    title: "Retail & E-Commerce",
    description:
      "Enhancing customer experience and operational efficiency for retailers.",
    icon: <FaShoppingCart className="w-8 h-8 text-pink-600" />,
  },
  {
    id: 7,
    title: "Transportation and Logistics",
    description:
      "Enabling smart logistics, real-time tracking, and delivery accuracy.",
    icon: <FaShippingFast className="w-8 h-8 text-orange-600" />,
  },
  {
    id: 8,
    title: "Manufacturing",
    description:
      "Improving production planning, quality control, and supply management.",
    icon: <FaIndustry className="w-8 h-8 text-purple-600" />,
  },
];

const IndustryAcumen = () => {
  return (
    <section id="industryacumen" className="py-20 ">
        
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="text-black font-bold text-3xl uppercase tracking-wide">
            Industry Acumen
          </span>
          
          <p className="text-gray-700 mt-2 max-w-xl mx-auto">
            Explore how our solutions serve different industries with tailored impact.
          </p>
        </div>

        {/* Industry Cards */}
        <div className="relative">
          {/* Pattern background */}
         
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-2 gap-6 z-10">
            {industries.map(({ id, title, description, icon }) => (
              <div
                key={id}
                className="relative flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7 rounded-lg bg-cover bg-center bg-gradient-to-br from-pink-100 via-orange-50 to-gray-50 transition duration-300 shadow-md hover:shadow-xl border border-transparent hover:border-gray-300 hover:-translate-y-2 overflow-hidden"
              >
                {/* Icon */}
                <div className="flex min-w-max items-start z-10">
                  <div className="p-2 rounded-full shadow-sm bg-gradient-to-br from-gray-100 to-neutral-300">
                    <div className="bg-white rounded-full p-3 flex items-center justify-center">
                      {icon}
                    </div>
                  </div>
                </div>
                {/* Content */}
                <div className="space-y-3 flex flex-col md:flex-1 z-10">
                  <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
                  <p className="text-gray-700 text-sm">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustryAcumen;
