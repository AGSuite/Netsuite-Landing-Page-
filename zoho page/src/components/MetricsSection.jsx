import { useState, useEffect } from "react";
import CountUp from "react-countup";
import netsuitelogo from "../assets/netsuitelogo.webp"; // adjust path if needed
import { useInView } from "react-intersection-observer";

const COUNTERS = [
  {
    end: 180,
    label: "Enterprises Served",
    suffix: "+",
  },
  {
    end: 30,
    label: "Netsuite Experts",
    suffix: "+",
  },
  {
    end: 50,
    label: "Global Roll-outs",
    suffix: "+",
  },
  {
    end: 15,
    label: "Years Experience",
    suffix: "+",
  },
];

// eslint-disable-next-line react/prop-types
const AnimatedCounter = ({ end, suffix, label }) => {
  const { ref, inView } = useInView({
    triggerOnce: false, // allows repeated triggering when scrolling in/out
    threshold: 0.5, // triggers when 50% of element is visible
  });

  // State to control when to play the count-up animation
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (inView) {
      setPlay(true);
    } else {
      setPlay(false);
    }
  }, [inView]);

  return (
    <div ref={ref} className="p-4 rounded-lg ">
      <span className="font-semibold text-xl sm:text-3xl md:text-5xl text-black">
        {play ? (
          <CountUp start={0} end={end} duration={2} suffix={suffix} />
        ) : (
          `0${suffix}`
        )}
      </span>
      <h2 className="text-black font-medium my-2 text-sm sm:text-base md:text-lg">
        {label}
      </h2>
    </div>
  );
};

const MetricsSection = () => {
  return (
    <section
      className="py-12 sm:py-16 md:py-24 bg-cover bg-center bg-gradient-to-br from-pink-100 via-orange-50 to-gray-50 mx-2 sm:mx-4 md:mx-10 mt-10 sm:mt-16 md:mt-10 mb-10 rounded-4xl"
      style={{ backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
        {/* Left Side: Headline and Text */}
        <div className="w-full md:w-1/2 space-y-6 sm:space-y-8 md:space-y-10">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black capitalize text-left">
            Empowering Enterprises Globally with Proven Expertise
          </h1>
          <p className="text-gray-800 text-base sm:text-lg md:text-xl text-left">
            Trusted by 180+ businesses worldwide, AGSuite delivers scalable
            Netsuite solutions with unmatched precision and global reach.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 mt-2 sm:mt-4">
            <img
              src={netsuitelogo}
              alt="Oracle Netsuite Logo"
              className="h-10 sm:h-14 md:h-16 w-auto"
            />
          </div>
        </div>
        {/* Right Side: Metrics */}
        <div className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 text-center w-full max-w-md">
            {COUNTERS.map(({ end, label, suffix }) => (
              <AnimatedCounter
                key={label}
                end={end}
                label={label}
                suffix={suffix}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
