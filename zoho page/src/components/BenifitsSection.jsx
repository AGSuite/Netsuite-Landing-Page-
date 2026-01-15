import { useEffect, useState } from "react";
import netsuitimg from "../assets/netsuiteimg.webp";
import bluebg from "../assets/redbg1.png"

const BenefitsSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("netsuiteplatform");
      if (section) {
        const top = section.getBoundingClientRect().top;
        setIsVisible(top < window.innerHeight - 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="netsuiteplatform"
      className="relative py-20 px-6 sm:px-10 md:px-16 bg-gray-50 bg-no-repeat bg-center bg-cover"
      style={{
        backgroundImage: `url(${bluebg})`,
      }}
    >
      <h4 className="relative text-3xl font-bold text-center mb-12 text-gray-100 z-10">
        NetSuite ERP - Unified Cloud Solution for Complete Business Growth
      </h4>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 z-10">
        {/* Left Image */}
        <div
          className={`w-full md:w-1/2 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <img
            src={netsuitimg}
            alt="NetSuite Dashboard"
            className="rounded-xl w-full h-full object-contain shadow-lg transition-transform duration-1000 hover:scale-105"
          />
        </div>

        {/* Right Info */}
        <div
          className={`w-full md:w-1/2 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}
        >
          <p className="text-base text-gray-200 font-bold mb-2">Key Modules:</p>
          <ul className="list-disc list-inside text-gray-200 space-y-2 mb-6 text">
            <li>
              <strong>ERP Financials:</strong> Automate accounting, tax, and
              multi-entity reporting.
            </li>
            <li>
              <strong>CRM:</strong> Manage leads, customer relationships, and
              sales.
            </li>
            <li>
              <strong>Commerce:</strong> Sync online/offline sales and inventory
              in real time.
            </li>
            <li>
              <strong>HR:</strong> Simplify payroll, attendance, and employee
              management.
            </li>
            <li>
              <strong>PSA & SCM:</strong> Oversee projects, procurement,
              inventory, and fulfillment.
            </li>
            <li>
              <strong>BFN:</strong> Collaborate easily with partners and
              vendors.
            </li>
            <li>
              <strong>Global Scale:</strong> Supports multi-currency, language,
              tax, and subsidiaries.
            </li>
            <li>
              <strong>Role-Based Access:</strong> Dashboards tailored for CEOs,
              CFOs, sales, HR, support, shipping, eCommerce, vendors, and
              partners.
            </li>
          </ul>

          <p className="text-md text-gray-100 mb-4">
            <strong>Partnered for Success:</strong> AGSuite, a certified NetSuite
            Solution Provider, delivers tailored implementation and ongoing
            optimization. We’re your strategic partner for driving results and
            long-term growth through every stage of your digital transformation.
          </p>
          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#home"
              className="px-6 py-3 bg-red-600  text-white font-semibold rounded-lg shadow-md transition-transform hover:scale-105"
            >
              Book Free Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
