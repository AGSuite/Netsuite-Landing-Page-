import crmplus1 from '../assets/crmplus5.png';
import serviceplus1 from '../assets/serviceplus1.png';
import financeplus1 from '../assets/finance2.png';
import peopleplus1 from '../assets/peopleplus2.png';
import workplace1 from '../assets/workplace3.png';
import marketingplus1 from '../assets/marketingplus1.png';
import projectplus1 from '../assets/projectplus1.png';
import pattern from '../assets/pattern.png';

const SuiteAppCard = ({ title, description, icon, bgColor }) => {
    return (
      <div className={`flex flex-col lg:flex-row gap-4 lg:gap-6 p-5 xl:p-7
       hover:cursor-default rounded-lg group transition duration-300 z-20 hover:z-30
        shadow-md shadow-transparent hover:shadow-gray-100/40 border border-transparent
         hover:border-gray-200 hover:-translate-y-2 overflow-hidden relative ${bgColor}`}
         style={{backgroundImage: `url(${pattern})`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className="flex min-w-max items-start">
           
          </div>
        
        <div className="space-y-5 flex flex-col md:flex-1 relative">
          <h2 className="text-xl font-semibold text-gray-900">
            {title}
          </h2>
          <p className="text-gray-700 text-justify line-clamp-3">
            {description}
          </p>
          <a href="#home" className="text-sky-700 flex items-center gap-x-3 w-max">
            Try now
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    )
  }
  
  const suiteAppData = [
    {
      id: 1,
      title: "Enterprise Resource Planning (ERP)",
      description: "Automate core business processes and gain real-time visibility into operational and financial performance",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      title: "Accounting Software",
      description: "Transform general ledger management, optimize accounts receivable and accounts payable, and streamline tax management.",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      title: "Global Business Management",
      description: "Manage multiple subsidiaries and business units from a single, cloud-based solution, ensuring standardized processes and compliance across geographies.",
      bgColor: "bg-yellow-50"
    },
    {
      id: 4,
      title: "CRM",
      description: "Leverage NetSuite Customer Relationship Management (CRM) solution to replace spreadsheets and inaccurate manual processes with automated ones to improve responsiveness to customers' needs.",
      bgColor: "bg-pink-50"
    },
    {
      id: 5,
      title: "SRP",
      description: "Improve cash flow and eliminate revenue leakage by completing projects within timelines with NetSuite Services Resource Planning (SRP).",
      bgColor: "bg-purple-50"
    },
    {
      id: 6,
      title: "Business Intelligence",
      description: "With NetSuite SuiteAnalytics, companies can perform actionable analysis and gain meaningful operational and financial insights into performance across multiple departments and teams.",
      bgColor: "bg-orange-50"
    },
    {
      id: 7,
      title: "OpenAir",
      description: "As a leading cloud-based Professional Services Automation solution, NetSuite OpenAir ensures timely delivery of projects by enhancing resource utilization.",
      bgColor: "bg-teal-50"
    },
    {
      id: 8,
      title: "SuiteSuccess ",
      description: "A complete suite of ERP, CRM, PSA, omnichannel commerce, HR, and BI solutions built on the NetSuite cloud platform.",
      bgColor: "bg-teal-50"
    },
    {
      id: 9,
      title: "E-Commerce Solutions",
      description: "Unify business operations and commerce applications to provide personalized shopping experiences across channels.",
      bgColor: "bg-teal-50"
    }

  ]
  
  const SuiteApp = () => {
    return (
      <section id="suiteapp" className="py-20">
        <div className="max-w-7xl  px-5 sm:px-10 md:px-12 lg:px-5 flex flex-col items-center gap-10 xl:gap-14">
          <div className="flex flex-col gap-5">
            <div className="space-y-10 text-center">
              <h1 className="font-bold text-gray-800 text-4xl ">Smart Solutions with NetSuite for Every Business Need</h1>
            </div>
            <p className="text-gray-700 text-center">Explore our powerful solutions designed for every business need.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {
              suiteAppData.map(service => (
                <SuiteAppCard key={service.id} {...service} />
              ))
            }
          </div>
        </div>
      </section>
    )
  }
  
  export default SuiteApp;
  