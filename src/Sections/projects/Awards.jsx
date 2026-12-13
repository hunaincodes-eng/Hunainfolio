import React from "react";
import Textanimation from "../../Components/Ui/Textaniamtion";

const Awards = () => {
  const data = [
    {
      cardimg: "assets/images/certification.webp",
    },
  ];
  return (
    <section className="pb-5 lg:mt-12 mt-7 md:mt-20   w-full flex flex-col items-center justify-center lg:px-8 px-1">
      <h2 className="text-center">
        <Textanimation
          text="1st Runner-Up in Web Design | Techwiz Pakistan Web Design Competition"
          classname="Satoshis lg:text-2xl xl:text-2xl md:text-1xl 2xl:text-3xl text-lg"
        />
      </h2>
    <div className="flex  justify-center w-full gap-8 flex-wrap lg:py-10 py-4 ">
        {data.map((elem, index) => (
          <div
            key={index}
            className="xl:h-[60vh] md:h-[50vh]  lg:h-[56vh]  2xl:h-[66vh] h-44 relative group"
          >
            <img
              src={elem.cardimg}
              alt="Certification"
              loading="lazy"
              height={500}
              width={500}
              className="w-full shadow-[7px_13px_0px_0px_rgba(0,0,0,0.8)] h-full object-cover object-center border-3 rounded-2xl "

            />

            {/* Optional overlay for smoother effect */}
            <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-0 transition-opacity duration-500 rounded-xl"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Awards;
