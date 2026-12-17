// import Faqs from "./Faqs";

const Ourservices = () => {
  return (
    <div  id="services" className="w-full lg:mt-[8vh] mt-[8vh] h-full relative bg-[#457527]">

      {/* Top Section */}
      <div className="w-full  lg:pb-17 pb-9 md:pb-12 lg:py-0 py-4  px-[1vw] text-center">
        <h2 className="Morganites  lg:text-[15vw] md:text-[14vw] text-6xl lg:leading-[15vw] uppercase text-white">
          Our Services,WHAT I OFFER,  
        </h2>
        <h2 className="Morganites h-full  lg:text-[15vw] text-7xl lg:leading-[4vw] md:leading-[5vw] md:text-[15vw] leading-6 uppercase text-white">
      <br />WHY CHOOSE ME
        </h2>
      </div>

      {/* Bottom Section */}
      <div className=" w-full">
        <div className="h-full w-full bg-[#e0e05f]   flex items-center justify-center overflow-hidden border border-black">
          <div className="flex items-center justify-center w-full lg:h-[183vh] overflow-hidden" data-scroll data-scroll-speed="0.4">
   <img
              src="/assets/images/Ourservicesimages.webp"
              alt="Portfolio service showcase"
              width="1200"
              height="1400"
              loading="lazy"
              decoding="async"
              className="object-contain object-center w-60 h-100 md:w-110 md:h-210 lg:w-230 lg:h-240 xl:w-300 xl:h-250 2xl:w-300 2xl:h-260"
            />
   <img
              src="/assets/images/Ourservicesimages1.webp"
              alt="Additional services showcase"
              width="1200"
              height="1400"
              loading="lazy"
              decoding="async"
              className="object-contain object-center w-60 h-100 md:w-110 md:h-210 lg:w-230 lg:h-230 xl:w-300 xl:h-250"
            />        </div>
        </div>
      </div>

      {/* <Faqs/> */}
    

    </div>
  );
};

export default Ourservices;
