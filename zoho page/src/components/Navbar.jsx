import { useState, useCallback, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoWhite from "../assets/whitelogo.webp";
import netsuiteLogoWhite from "../assets/oraclewhite1.png";
import logoBlack from "../assets/netsuitelogo.webp";
import oracleLogo from "../assets/logo.webp";


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("home");
    setIsOpen(false);
  }, []);

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
    setIsOpen(false);
  }, []);

  const navItems = [
    { label: "Oracle Netsuite Platform", id: "home" },
    { label: "Why You'll Love Netsuite", id: "whyyoulllovenetsuite" },
    { label: "Oracle Netsuite Advantages", id: "whychooseagsuite" },
    { label: "Industry Acumen", id: "industryacumen" },
    { label: "Pricing", id: "pricing" },
  ];

  return (
    <nav
      className={`flex items-center justify-between p-4  border-gray-200 shadow-md fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white text-black" : "text-gray-100"}`}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Left Logo */}
      <img
        src={scrolled ? oracleLogo : logoWhite}
        alt="Left Logo"
        className="h-9 w-auto cursor-pointer"
        onClick={scrollToTop}
      />

      {/* Desktop Navigation */}
      <ul className="hidden md:flex space-x-6 mx-15 text-base font-medium">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollToSection(item.id)}
              className={`px-1 py-2 rounded-lg transition-all text-2 ${
                activeSection === item.id
                  ? scrolled
                    ? " text-purple-500"
                    : " text-purple-500"
                  : scrolled
                  ? "hover: hover:text-black"
                  : "hover: hover:text-red-400"
              }`}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Right Logo */}
      <img
        src={scrolled ? logoBlack : netsuiteLogoWhite}
        alt="Right Logo"
        className="h-11 w-auto hidden md:block cursor-pointer"
        onClick={scrollToTop}
      />

      {/* Mobile Menu Toggle */}
      <button
        className={`md:hidden focus:outline-none ${scrolled ? "text-black" : "text-black"}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className={`absolute top-full left-0 w-full ${scrolled ? "bg-white" : "bg-white/60"} shadow-md md:hidden z-50`}>
          <ul className="flex flex-col items-center space-y-4 py-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`block px-6 py-2 rounded-lg w-full text-center transition-all ${scrolled ? "text-black" : "text-black"} ${
                    activeSection === item.id
                      ? scrolled
                        ? "bg-black text-white"
                        : "bg-red-500 text-white"
                      : scrolled
                      ? "hover:bg-black hover:text-white"
                      : "hover:bg-red-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
