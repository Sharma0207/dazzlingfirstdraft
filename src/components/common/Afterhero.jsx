import BookCallButton from "../Ui/BookCallButton";

export default function Afterhero() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20">
          {/* Left column */}
          <div className="flex flex-col justify-start">
            <div className="mb-6">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ae102de8e02824e85a1a2e68d783cff7786b1a1b?width=136"
                alt="Graduation Cap"
                className="w-[68px] h-[68px]"
              />
            </div>

            <h2 className="font-playfair-display text-[29px] font-bold text-black leading-[33px] mb-6">
              India's Leading Provider of Private Beauty Training since 2003.
            </h2>

            <p className="font-libre-franklin text-[18px] text-black leading-[33px] mb-10 max-w-[633px]">
              <span className="font-bold">Dazzling World</span> Lauram Ipsum
              from the Figma Community. After installing the plugin, select a
              text layer or create a new one, then use the plugin's options to
              generate lorem ipsum by the word, sentence, or paragraph, with
              some plugins offering an "autogenerph, with some plugins offering
              anh, with some plugins offering an{" "}
              <span className="font-bold">"autogenerate"</span> ugins offering
              an "autogenerate
              <span className="font-bold">
                " feature to fill the frame automatically
              </span>
            </p>

            <div className="mt-auto">
              <BookCallButton />
            </div>
          </div>

          {/* Right column - Statistics Grid */}
          <div className="flex flex-col relative">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-x-12 gap-y-8 mb-8">
              {/* OVER 128,000 - STUDENTS TRAINED */}
              <div className="col-span-2 sm:col-span-1">
                <div className="mb-3">
                  <h3 className="font-libre-franklin text-[45px] font-bold leading-[33px] text-black">
                    OVER{" "}
                    <span className="text-[#D09163]">128,000</span>
                  </h3>
                </div>
                <p className="font-libre-franklin text-[17px] font-semibold leading-[17px] text-[#969696] uppercase">
                  Students
                  <br />
                  Trained
                </p>
              </div>

              {/* 120+ - AVAILABLE COURSES */}
              <div className="col-span-2 sm:col-span-1">
                <div className="mb-3">
                  <h3 className="font-libre-franklin text-[45px] font-bold leading-[33px] text-black">
                    120+
                  </h3>
                </div>
                <p className="font-libre-franklin text-[17px] font-semibold leading-[17px] text-[#969696] uppercase">
                  Available Courses
                </p>
              </div>

              {/* 16 - QUALIFIED & EXPERIENCED TUTORS */}
              <div>
                <div className="mb-3">
                  <h3 className="font-libre-franklin text-[45px] font-bold leading-[33px] text-black">
                    16
                  </h3>
                </div>
                <p className="font-libre-franklin text-[17px] font-semibold leading-[17px] text-[#969696] uppercase">
                  Qualified &<br />
                  Experienced Tutors
                </p>
              </div>

              {/* 8 - TRAINING CENTERS */}
              <div>
                <div className="mb-3">
                  <h3 className="font-libre-franklin text-[45px] font-bold leading-[33px] text-black">
                    8
                  </h3>
                </div>
                <p className="font-libre-franklin text-[17px] font-semibold leading-[17px] text-[#969696] uppercase">
                  Training
                  <br />
                  Centers
                </p>
              </div>

              {/* 35 - YEARS EXPERIENCE */}
              <div className="col-span-2 sm:col-span-1">
                <div className="mb-3">
                  <h3 className="font-libre-franklin text-[45px] font-bold leading-[33px] text-black">
                    35
                  </h3>
                </div>
                <p className="font-libre-franklin text-[17px] font-semibold leading-[17px] text-[#969696] uppercase">
                  Years
                  <br />
                  Experience
                </p>
              </div>
            </div>

            {/* Update Date */}
            <div className="mt-auto pt-4">
              <p className="font-libre-franklin text-[17px] font-normal leading-[33px] text-black text-right">
                Update as of 31 March 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
