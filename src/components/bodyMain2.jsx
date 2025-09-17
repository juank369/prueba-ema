"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

export default function BodyMain2() {
  const [optionInfo, setOptionInfo] = useState(0);
  const [markerStyle, setMarkerStyle] = useState({ top: 0, height: 0 });
  const buttonRefs = useRef([]);

  const contentData = [
    {
      image: "/images-main/img-one.jpg",
      title: "A Seamless Journey from Concept to Launch",
      description:
        "We collaborate closely to understand your vision, define objectives, and deliver tailored solutions. Through agile methodologies, we ensure transparency and adaptability at every stage.",
      buttonText: "Learn About Our Process",
    },
    {
      image: "/images-main/img-two.jpg",
      title: "Excellence through Expertise",
      description:
        "From UX/UI design to full-scale application development, our team combines creativity and technical prowess to deliver exceptional results that drive business success.",
      additionalText: "Custom work is branding, web design, UI/UX design",
      buttonText: "Discover Our Services",
    },
    {
      image: "/images-main/img-thre.jpg",
      title: "What can help you?",
      description: "Proven Results, Trusted Partnerships",
      additionalText:
        "Our expert team of UX/UI designers, software developers, and application specialists collaborates to craft innovative, high-quality digital solutions tailored to your needs.",
      buttonText: "Explore how we work!",
      skills: [
        { name: "Branding", percentage: "90%" },
        { name: "Design & Strategy", percentage: "70%" },
        { name: "Online Platform", percentage: "100%" },
        { name: "AI Development and Integration", percentage: "100%" },
      ],
    },
  ];

  const handleOptionClick = (index) => {
    setOptionInfo(index);
  };

  useEffect(() => {
    // Update marker position and height when optionInfo changes
    const selectedButton = buttonRefs.current[optionInfo];
    if (selectedButton) {
      const { offsetTop, offsetHeight } = selectedButton;
      setMarkerStyle({
        top: offsetTop,
        height: offsetHeight,
      });
    }
  }, [optionInfo]);

  return (
    <div className="p-4 px-8 md:p-8 md:px-32">
      <h2 className="text-center mb-8 md:mb-12 text-2xl md:text-4xl font-bold">
        Exceptional Products <span className="text-secondary-color">Stem from Exceptional Teams</span>
      </h2>
      
      {/* Desktop Layout */}
      <div className="hidden md:flex gap-12 items-center min-h-[500px]">
        <ol className="list-none p-0 m-0 border-l-4 border-gray-300 pl-6 min-w-[200px] relative h-fit">
          <div
            className="absolute -left-1 w-1 bg-secondary-color transition-all duration-300 ease-in-out"
            style={{
              top: `${markerStyle.top}px`,
              height: `${markerStyle.height}px`,
            }}
          />
          {["Our Approach", "How We Deliver", "Why Choose Us"].map((text, index) => (
            <li key={index} className="mb-4">
              <button
                ref={(el) => (buttonRefs.current[index] = el)} // Assign ref to each button
                onClick={() => handleOptionClick(index)}
                className={`w-full text-left py-3 px-0 cursor-pointer text-base font-medium transition-colors duration-300 ease-in-out ${
                  optionInfo === index ? "text-secondary-color" : "text-gray-700 hover:text-secondary-color"
                }`}
              >
                {text}
              </button>
            </li>
          ))}
        </ol>
        <div className="flex-1 flex justify-center items-center">
          <img
            src={contentData[optionInfo].image}
            alt={contentData[optionInfo].title}
            className="max-w-[560px] w-full h-auto rounded-lg object-cover"
            loading="lazy"
          />
        </div>
        <div className="flex-1">
          <h3 className="text-3xl mb-4 text-gray-800 font-bold">{contentData[optionInfo].title}</h3>
          <p className="text-lg leading-relaxed mb-4 text-gray-600">{contentData[optionInfo].description}</p>
          {contentData[optionInfo].additionalText && (
            <p className="text-base leading-relaxed mb-4 text-gray-600">{contentData[optionInfo].additionalText}</p>
          )}
          {contentData[optionInfo].skills && (
            <div className="mb-6">
              {contentData[optionInfo].skills.map((skill, index) => (
                <div key={index} className="flex justify-between mb-2 py-2 border-b border-gray-200">
                  <p className="m-0 font-medium">{skill.name}</p>
                  <p className="m-0 text-black font-bold">{skill.percentage}</p>
                </div>
              ))}
            </div>
          )}
          {contentData[optionInfo].buttonText === "Learn About Our Process" ? (
            <Link href="/process-and-tech">
              <button
                className="group flex items-center gap-2 py-3 px-0 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color"
                onMouseEnter={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.remove("opacity-0", "-translate-x-2");
                    arrow.classList.add("opacity-100", "translate-x-0");
                  }
                }}
                onMouseLeave={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.add("opacity-0", "-translate-x-2");
                    arrow.classList.remove("opacity-100", "translate-x-0");
                  }
                }}
              >
                {contentData[optionInfo].buttonText}
                <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
              </button>
            </Link>
          ) : contentData[optionInfo].buttonText === "Discover Our Services" ? (
            <Link href="/process-and-tech">
              <button
                className="group flex items-center gap-2 py-3 px-0 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color"
                onMouseEnter={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.remove("opacity-0", "-translate-x-2");
                    arrow.classList.add("opacity-100", "translate-x-0");
                  }
                }}
                onMouseLeave={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.add("opacity-0", "-translate-x-2");
                    arrow.classList.remove("opacity-100", "translate-x-0");
                  }
                }}
              >
                {contentData[optionInfo].buttonText}
                <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
              </button>
            </Link>
          ) : contentData[optionInfo].buttonText === "Explore how we work!" ? (
            <Link href="/schedule-a-call">
              <button
                className="group flex items-center gap-2 py-3 px-0 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color"
                onMouseEnter={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.remove("opacity-0", "-translate-x-2");
                    arrow.classList.add("opacity-100", "translate-x-0");
                  }
                }}
                onMouseLeave={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.add("opacity-0", "-translate-x-2");
                    arrow.classList.remove("opacity-100", "translate-x-0");
                  }
                }}
              >
                {contentData[optionInfo].buttonText}
                <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
              </button>
            </Link>
          ) : (
            <button
              className="group flex items-center gap-2 py-3 px-0 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color"
              onMouseEnter={(e) => {
                const arrow = e.currentTarget.querySelector(".arrow");
                if (arrow) {
                  arrow.classList.remove("opacity-0", "-translate-x-2");
                  arrow.classList.add("opacity-100", "translate-x-0");
                }
              }}
              onMouseLeave={(e) => {
                const arrow = e.currentTarget.querySelector(".arrow");
                if (arrow) {
                  arrow.classList.add("opacity-0", "-translate-x-2");
                  arrow.classList.remove("opacity-100", "translate-x-0");
                }
              }}
            >
              {contentData[optionInfo].buttonText}
              <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col gap-6">
        {/* Horizontal Buttons */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-center gap-4 overflow-x-auto pb-2">
            {["Our Approach", "How We Deliver", "Why Choose Us"].map((text, index) => (
              <button
                key={index}
                ref={(el) => (buttonRefs.current[index] = el)}
                onClick={() => handleOptionClick(index)}
                className={`whitespace-nowrap py-2 px-4 cursor-pointer text-sm font-medium transition-colors duration-300 ease-in-out rounded-lg border ${
                  optionInfo === index 
                    ? "text-secondary-color border-secondary-color bg-secondary-color/10" 
                    : "text-gray-700 border-gray-300 hover:text-secondary-color hover:border-secondary-color"
                }`}
              >
                {text}
              </button>
            ))}
          </div>
        </div>
        
        {/* Image (mobile) */}
        <div className="flex justify-center">
          <img
            src={contentData[optionInfo].image}
            alt={contentData[optionInfo].title}
            className="max-w-[400px] w-full h-auto rounded-lg object-cover"
            loading="lazy"
          />
        </div>
        
        {/* Content Text */}
        <div className="text-center">
          <h3 className="text-xl mb-3 text-gray-800 font-bold">{contentData[optionInfo].title}</h3>
          <p className="text-base leading-relaxed mb-3 text-gray-600">{contentData[optionInfo].description}</p>
          {contentData[optionInfo].additionalText && (
            <p className="text-sm leading-relaxed mb-3 text-gray-600">{contentData[optionInfo].additionalText}</p>
          )}
          {contentData[optionInfo].skills && (
            <div className="mb-4">
              {contentData[optionInfo].skills.map((skill, index) => (
                <div key={index} className="flex justify-between mb-2 py-2 border-b border-gray-200">
                  <p className="m-0 font-medium text-sm">{skill.name}</p>
                  <p className="m-0 text-black font-bold text-sm">{skill.percentage}</p>
                </div>
              ))}
            </div>
          )}
          {contentData[optionInfo].buttonText === "Learn About Our Process" ? (
            <Link href="/process-and-tech">
              <button
                className="group flex items-center justify-center gap-2 py-3 px-4 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color mx-auto"
                onMouseEnter={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.remove("opacity-0", "-translate-x-2");
                    arrow.classList.add("opacity-100", "translate-x-0");
                  }
                }}
                onMouseLeave={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.add("opacity-0", "-translate-x-2");
                    arrow.classList.remove("opacity-100", "translate-x-0");
                  }
                }}
              >
                {contentData[optionInfo].buttonText}
                <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
              </button>
            </Link>
          ) : contentData[optionInfo].buttonText === "Discover Our Services" ? (
            <Link href="/process-and-tech">
              <button
                className="group flex items-center justify-center gap-2 py-3 px-4 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color mx-auto"
                onMouseEnter={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.remove("opacity-0", "-translate-x-2");
                    arrow.classList.add("opacity-100", "translate-x-0");
                  }
                }}
                onMouseLeave={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.add("opacity-0", "-translate-x-2");
                    arrow.classList.remove("opacity-100", "translate-x-0");
                  }
                }}
              >
                {contentData[optionInfo].buttonText}
                <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
              </button>
            </Link>
          ) : contentData[optionInfo].buttonText === "Explore how we work!" ? (
            <Link href="/schedule-a-call">
              <button
                className="group flex items-center justify-center gap-2 py-3 px-4 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color mx-auto"
                onMouseEnter={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.remove("opacity-0", "-translate-x-2");
                    arrow.classList.add("opacity-100", "translate-x-0");
                  }
                }}
                onMouseLeave={(e) => {
                  const arrow = e.currentTarget.querySelector(".arrow");
                  if (arrow) {
                    arrow.classList.add("opacity-0", "-translate-x-2");
                    arrow.classList.remove("opacity-100", "translate-x-0");
                  }
                }}
              >
                {contentData[optionInfo].buttonText}
                <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
              </button>
            </Link>
          ) : (
            <button
              className="group flex items-center justify-center gap-2 py-3 px-4 cursor-pointer text-base font-medium transition-all duration-300 ease-in-out text-gray-600 hover:text-secondary-color mx-auto"
              onMouseEnter={(e) => {
                const arrow = e.currentTarget.querySelector(".arrow");
                if (arrow) {
                  arrow.classList.remove("opacity-0", "-translate-x-2");
                  arrow.classList.add("opacity-100", "translate-x-0");
                }
              }}
              onMouseLeave={(e) => {
                const arrow = e.currentTarget.querySelector(".arrow");
                if (arrow) {
                  arrow.classList.add("opacity-0", "-translate-x-2");
                  arrow.classList.remove("opacity-100", "translate-x-0");
                }
              }}
            >
              {contentData[optionInfo].buttonText}
              <span className="arrow opacity-0 -translate-x-2 transition-all duration-300 ease-in-out text-sm">→</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}