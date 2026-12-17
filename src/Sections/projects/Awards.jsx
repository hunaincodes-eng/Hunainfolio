
import Textanimation from "../../Components/Ui/Textaniamtion";

const AWARDS = [
  {
    id: "techwiz-certification",
    cardimg: "/assets/images/certification.webp",
    alt: "Techwiz Pakistan Web Design Competition certificate",
  },
];

const Awards = () => {
  return (
    <section className="w-full flex flex-col items-center justify-center px-1 pb-5 lg:mt-12 mt-7 md:mt-20 lg:px-8">

      {/* Award heading */}
      <h2 className="text-center">
        <Textanimation
          text="1st Runner-Up in Web Design | Techwiz Pakistan Web Design Competition"
          classname="Satoshis lg:text-2xl xl:text-2xl md:text-xl 2xl:text-3xl text-lg"
        />
      </h2>

      {/* Award images */}
      <div className="flex w-full flex-wrap justify-center gap-8 lg:py-10 py-4">
        {AWARDS.map((award) => (
          <div
            key={award.id}
            className="relative h-44 group md:h-[50vh] lg:h-[56vh] xl:h-[60vh] 2xl:h-[66vh]"
          >
            <img
              src={award.cardimg}
              alt={award.alt}
              loading="lazy"
              decoding="async"
              width="500"
              height="500"
              className="h-full w-full rounded-2xl border-2 border-black object-cover object-center shadow-[7px_13px_0px_0px_rgba(0,0,0,0.8)]"
            />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Awards;
