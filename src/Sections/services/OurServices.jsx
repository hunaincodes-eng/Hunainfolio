// import Faqs from "./Faqs";

const Ourservices = () => {
  return (
    <section
      id="services"
      className="w-full lg:mt-[8vh] mt-[8vh]  relative bg-[#457527]"
    >
      <div className="w-full  lg:pb-17 pb-9 md:pb-12 lg:py-0 py-4  px-[1vw] text-center">
        <h2 className="Morganites  lg:text-[15vw] md:text-[14vw] text-6xl lg:leading-[15vw] uppercase text-white">
          Our Services,WHAT I OFFER,
        </h2>
        <h2 className="Morganites h-full  lg:text-[15vw] text-7xl lg:leading-[3.6vw] md:leading-[5vw] md:text-[15vw] leading-6 uppercase text-white">
          <br />
          WHY CHOOSE ME
        </h2>
      </div>
      <div className="h-fit w=full pb-12  bg-[#e0e05f] overflow-hidden ">
        <div
          className="h-full w-full lg:-mt-9 xl:-mt-9 2xl:-mt-9 md:-mt-9  flex items-center justify-center "
        >
          <img
            src="/assets/images/Ourservicesimages.webp"
            alt="Portfolio service showcase"
            width="1200"
            height="1400"
            loading="lazy"
            decoding="async"
            className=" object-center w-60 h-100 md:w-120 md:h-220 lg:w-230 lg:h-240 xl:w-400 xl:h-300 2xl:w-300 2xl:h-260"
          />
          <img
            src="/assets/images/Ourservicesimages1.webp"
            alt="Additional services showcase"
            width="1200"
            height="1400"
            loading="lazy"
            decoding="async"
            className=" object-center w-60 h-100 md:w-120 md:h-220 lg:w-230 lg:h-230 xl:w-400 xl:h-300"
          />
        </div>
      </div>
    </section>
  );
};

export default Ourservices;
