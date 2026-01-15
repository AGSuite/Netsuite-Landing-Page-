import { FaRocket, FaMoneyBillWave, FaSmile, FaUserTie, FaIndustry,FaUser } from "react-icons/fa";
// import PartnerAward from "../assets/Partner Award.png"; // ✅ Make sure the image exists in this path

const features = [
  {
    icon: <FaRocket className="w-6 h-6 text-gray-800" />,
    title: "Customers Go Live 60% Faster",
    description: "Accelerate implementation timelines and reduce time-to-value.",
  },
  {
    icon: <FaMoneyBillWave className="w-6 h-6 text-gray-800" />,
    title: "Implementation Costs Are 50% Less",
    description: "Save big with our efficient, proven deployment strategies.",
  },
  {
    icon: <FaSmile className="w-6 h-6 text-gray-800" />,
    title: "90% Customer Retention",
    description: "Our satisfied clients stay and grow with us.",
  },
  {
    icon: <FaUserTie className="w-6 h-6 text-gray-800" />,
    title: "30+ NetSuite Experts",
    description: "Leverage the knowledge of our certified professionals.",
  },
  {
    icon: <FaIndustry className="w-6 h-6 text-gray-800" />,
    title: "Industry Expertise",
    description: "Tailored solutions designed for your specific industry challenges.",
  },
  {
    icon: <FaUser className="w-6 h-6 text-gray-800" />,
    title: "180+ Enterprises Served",
    description: "Delivering scalable cloud solutions trusted by over 180 enterprises worldwide.",
  },
];

export default function WhyChooseAgsuite() {
  return (
    <section className="min-h-max bg-white">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-40 sm:h-56 md:h-64 flex items-start z-0"></div>

      <div className="relative mx-auto pt-16 sm:pt-24 pb-12 sm:pb-20 lg:max-w-7xl w-full px-4 sm:px-6 md:px-10 text-center space-y-8 sm:space-y-10">
        {/* Heading */}
        <h1 className="text-gray-900 mx-auto max-w-3xl font-bold text-2xl sm:text-3xl lg:text-3xl">
          Why Choose AGSuite Technologies ?
        </h1>
        <p className="text-gray-700 mx-auto max-w-2xl text-base sm:text-lg">
          Trusted by fast-growing companies, AGSuite delivers powerful, tailored NetSuite ERP implementations with measurable business results.
        </p>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 bg-gradient-to-tr from-pink-100 via-orange-100 to-purple-100 border border-gray-100 p-4 sm:p-6 rounded-2xl max-w-5xl mx-auto text-left divide-y-0 lg:divide-x divide-gray-300">
           
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 sm:gap-6 px-2 py-4 sm:px-4 sm:py-6 bg-white/60 rounded-xl">
              <div className="w-10 flex flex-col items-center">
                <span className="p-3 rounded-xl flex w-max bg-white/80">
                  {feature.icon}
                </span>
              </div>
              <div className="flex-1 space-y-1">
                <h2 className="text-gray-900 font-semibold text-base sm:text-lg">
                  {feature.title}
                </h2>
                <p className="text-gray-700 text-xs sm:text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
