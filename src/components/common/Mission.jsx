import { useState } from "react";
import BookCallButton from "../Ui/BookCallButton";

const tabsData = {
  vision: {
    title: "Our Vision",
    content: (
      <>
        <span className="font-bold">Dazzling World</span> Lauram Ipsum from the
        Figma Community. After installing the plugin, select a text layer or
        create a new one, then use the plugin's options to generate lorem ipsum
        by the word, sentence, or paragraph, with some plugins offering an
        "autogenerph, with some plugins offering anh, with some plugins offering
        an <span className="font-bold">"autogenerate"</span> ugins offering an
        "autogenerate
        <span className="font-bold">
          " feature to fill the frame automatically
        </span>
      </>
    ),
  },
  mission: {
    title: "Our Mission",
    content: (
      <>
        <span className="font-bold">Dazzling World</span> Lauram Ipsum from the
        Figma Community. After installing the plugin, select a text layer or
        create a new one, then use the plugin's options to generate lorem ipsum
        by the word, sentence, or paragraph, with some plugins offering an
        "autogenerph, with some plugins offering anh, with some plugins offering
        an <span className="font-bold">"autogenerate"</span> ugins offering an
        "autogenerate
        <span className="font-bold">
          " feature to fill the frame automatically
        </span>
      </>
    ),
  },
  values: {
    title: "Core Values",
    content: (
      <>
        <span className="font-bold">Dazzling World</span> Lauram Ipsum from the
        Figma Community. After installing the plugin, select a text layer or
        create a new one, then use the plugin's options to generate lorem ipsum
        by the word, sentence, or paragraph, with some plugins offering an
        "autogenerph, with some plugins offering anh, with some plugins offering
        an <span className="font-bold">"autogenerate"</span> ugins offering an
        "autogenerate
        <span className="font-bold">
          " feature to fill the frame automatically
        </span>
      </>
    ),
  },
};

export default function Mission() {
  const [activeTab, setActiveTab] = useState("vision");
  const content = tabsData[activeTab];

  return (
    <section className="bg-white py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main container with shadow */}
        <div className="bg-white rounded-sm shadow-[0_4px_1.4px_0_rgba(0,0,0,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[576px_1fr]">
            {/* Left column - Tabs and Content */}
            <div className="px-6 md:px-10 lg:px-[37px] py-10 lg:py-12 flex flex-col justify-start">
              {/* Tab buttons */}
              <div className="flex flex-wrap gap-0 mb-7">
                <button
                  onClick={() => setActiveTab("vision")}
                  className={`font-poppins font-bold text-[16px] leading-none px-6 py-[18px] rounded-[7px] transition-all capitalize tracking-[0.64px] ${
                    activeTab === "vision"
                      ? "bg-black text-white"
                      : "bg-transparent text-black/78"
                  }`}
                >
                  Our Vision
                </button>
                <button
                  onClick={() => setActiveTab("mission")}
                  className={`font-poppins font-bold text-[16px] leading-none px-6 py-[18px] rounded-[7px] transition-all capitalize tracking-[0.64px] ${
                    activeTab === "mission"
                      ? "bg-black text-white"
                      : "bg-transparent text-black/78"
                  }`}
                >
                  Our Mission
                </button>
                <button
                  onClick={() => setActiveTab("values")}
                  className={`font-poppins font-bold text-[16px] leading-none px-6 py-[18px] rounded-[7px] transition-all capitalize tracking-[0.64px] ${
                    activeTab === "values"
                      ? "bg-black text-white"
                      : "bg-transparent text-black/78"
                  }`}
                >
                  Core Values
                </button>
              </div>

              {/* Content area */}
              <div className="mb-12 max-w-[517px]">
                <p className="font-libre-franklin text-[18px] text-black leading-[33px] text-justify">
                  {content.content}
                </p>
              </div>

              {/* Book a Call Button */}
              <div className="mt-auto">
                <BookCallButton />
              </div>
            </div>

            {/* Right column - Image */}
            <div className="hidden lg:block h-full min-h-[534px] relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/26dea3b005feae02b4fcd95430ca2c366098cea6?width=1408"
                alt="Building illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Mobile image - shown below on smaller screens */}
          <div className="lg:hidden w-full h-64 sm:h-80 md:h-96">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/26dea3b005feae02b4fcd95430ca2c366098cea6?width=1408"
              alt="Building illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
