// import { motion } from "framer-motion";

// import gradientDarkBg from "../assets/bg3.webp";
// import patternBg from "../assets/pattern.png";

// const plans = [
//   {
//     name: "STANDARD Plan",
//     users: "Up to 30 Users",
//   },
//   {
//     name: "PREMIUM Plan",
//     users: "30+ Users",
//   },
// ];

// const PricingSection = () => {
//   return (
//     <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: `url(${gradientDarkBg})` }}>
//       <div className="max-w-6xl mx-auto text-center relative z-10">
//         <h1 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-100 mb-6">
//           Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 from-20% via-indigo-200 via-30% to-teal-500">Oracle Netsuite</span> Plan
//         </h1>
//         <p className="text-xl text-gray-100 mb-12 max-w-3xl mx-auto">
//           Flexible user-based plans for every business size. Contact us for a personalized quote.
//         </p>

//         {/* Pricing Cards */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
//           {plans.map((plan, index) => (
//             <motion.div 
//               key={index} 
//               className={"relative p-8 shadow-2xl rounded-xl text-center transform hover:scale-105 transition-all duration-300 flex flex-col h-full justify-between overflow-hidden"}
//               initial={{ opacity: 0, y: 50 }} 
//               whileInView={{ opacity: 1, y: 0 }} 
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               style={{ backgroundImage: `url(${patternBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
//             >
//               <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: `url(${patternBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
//               <div className="relative z-10">
//                 <h3 className="text-2xl sm:text-3xl font-medium mb-6 text-gray-800">{plan.name}</h3>
//                 <div className="mb-6">
//                   <p className="text-3xl font-medium text-green-600">{plan.users}</p>
//                 </div>
//                 <div className="flex flex-col flex-1 justify-between">
//                   <a 
//                     href="#form" 
//                     className="inline-block mt-auto px-8 py-4 bg-gradient-to-r from-red-500 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
//                   >
//                     Get a Quote
//                   </a>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//         <div className="mt-12 text-center">
//           <p className="text-white text-lg">
//             * Contact us for a custom Oracle Netsuite solution tailored to your business needs.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PricingSection;

const PricingSection = () => {
  const scrollToHome = () => {
    const homeSection = document.getElementById("home");
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="bg-gray-100 py-20 px-4 md:px-20 text-gray-800">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-10 md:p-16">
    

        {/* Main Heading */}
        <h4 className="text-3xl md:text-3xl font-bold text-center mb-6">
          How Much Does Oracle NetSuite ERP Cost?
        </h4>

        {/* Paragraphs */}
        <p className="text-lg md:text-xl text-left leading-relaxed mb-4">
          Companies of every size, from pre-revenue startups to fast-growing businesses,
          have made the move to NetSuite. Looking for a better way to run your business
          but wondering about the cost?
        </p>
        <p className="text-md md:text-lg text-left leading-relaxed mb-4">
          Users subscribe to NetSuite for an annual license fee. Your license is made up
          of three main components: core platform, optional modules, and the number of users.
          There is also a one-time implementation fee for initial setup.
        </p>
        <p className="text-md md:text-lg text-left leading-relaxed mb-4">
          As your business grows, you can easily activate new modules and add users —
          that’s the beauty of cloud software.
        </p>
        <p className="text-md md:text-lg text-left leading-relaxed mb-8 font-medium">
          Get started now with Industry Editions of NetSuite ERP that include accounting
          capabilities and modules to address industry-specific needs.
        </p>

        {/* Gradient Button */}
        <div className="flex justify-center">
          <button
            onClick={scrollToHome}
            className="bg-gradient-to-r from-red-500 to-red-500 hover:from-blue-600 hover:to-purple-600 text-white font-semibold px-8 py-3 rounded-full transition duration-300 shadow-lg hover:shadow-xl"
          >
            Get Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
