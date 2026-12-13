// import gsap from "gsap";
// import React, { useEffect, useRef } from "react";
// import Button from "./Ui/Button";
// import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
// import Textanimation from "./Ui/Textaniamtion";
// const Footer = () => {
//   const icons = [
//     {
//       icon: <FaLinkedin />,
//       Link: "https://www.linkedin.com/in/muhammad-hunain-khan/",
//     },
//     { icon: <FaGithub />, Link: "https://github.com/hunain-dev" },
//     { icon: <FaEnvelope />, Link: "mailto:huniiali1122@gmail.com" },

//   ];


  
//   const textRef = useRef(null);

//   useEffect(() => {
//     const text = textRef.current;
//     const width = text.offsetWidth;

//     gsap.fromTo(
//       text,
//       { x: 30 },
//       {
//         x: -width,
//         duration: width / 30, // adjust speed
//         repeat: -2,
//         ease: "linear",
//       }
//     );
//   }, []);

//   return (
//     <div id="contact" className="min-h-full    lg:mt-2 mt-0 w-full">


//       <div className="h-full w-full  flex items-center overflow-hidden lg:text-[13vw] text-[18vw] ">
//         {/* Duplicate text manually for seamless loop */}
//         <div ref={textRef} className="actay tracking-tighter flex whitespace-nowrap  actay">
//         {`Let's create something extra ordinary together `}
//           {`Let's create something extra ordinary together `}
//           </div>

//         <div className="actay not-first:flex tracking-tighter whitespace-nowrap ">
//         {`Let's create something extra ordinary together `}
//         {`Let's create something extra ordinary together `}
//         </div>
//         <div className="actay flex whitespace-nowrap tracking-tighter ">
//         {`Let's create something extra ordinary together `}
//         {`Let's create something extra ordinary together `}
//         </div>
//         <div className="actay flex whitespace-nowrap tracking-tighter  ">
//         {`Let's create something extra ordinary together `}
//           {`Let's create something extra ordinary together `}
//           </div>
//         <div className="actay flex whitespace-nowrap tracking-tighter ">
//         {`Let's create something extra ordinary together `}
//         {`Let's create something extra ordinary together `}
//         </div>
//       </div>



      
//       <div className="relative flex  z-99  h-fit    lg:py-12 xl:py-9 2xl:py-14 ">
//         {/* Main Content */}
//         <div className=" w-full mx-auto  grid lg:grid-cols-2 md:grid-cols-2  ">
//           <div className="actay w-full h-full  px-3 py-3">
//         <div className="h-fit mt-6 lg:w-fit ">
//       <Button
//       href={`https://wa.me/923252991455?text=${encodeURIComponent("Hello Hunain")}`}
//         btntext="0325-2991455"
//         classname="uppercase px-15 py-2 bg-[#BBFD6A]"
//         type="button"
        
//       />
// </div>
//        </div>
//           <div className="h-full px-7 py-3 cursor-pointer  flex lg:items-end items-center  lg:justify-right md:items-end md:justify-right flex-col">
//             <div className="flex flex-row gap-4 mt-2 md:mt-4 ">
//               {icons.map((item, idx) => (
//                 <a
//                   key={idx}
//                   href={item.Link}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="inline-block"
//                 >
                  
//                   <div
//                     className="w-11 h-11 flex items-center justify-center rounded-full cursor-pointer shadow-lg transition-transform duration-500 border border-black hover:scale-125 hover:rotate-12 hover:shadow-2xl"
//                     style={{ backgroundColor: item.color }}
//                   >
//                     <div className="text-black text-2xl">{item.icon}</div>
//                   </div>
//                 </a>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>


//     </div>
//   );
// };

// export default Footer;




import gsap from "gsap";
import { useEffect, useRef } from "react";
import { CiLinkedin } from "react-icons/ci";
import { FaInstagram, FaGithub  } from "react-icons/fa";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const containeref = useRef(null);

  const letters = ["H", "u", "n", "a", "i", "n"];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".letter",
        {
          y: "-110%",
          opacity: 0,
        },
        {
          y: "0%",
          opacity: 1,
          duration: 2,
          stagger: 0.23,

          ease: "power3.out",
          scrollTrigger: {
            trigger: containeref.current,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, containeref);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="h-fit w-full lg:px-3">

      <div className="w-full lg:px-4 px-1 py-3 grid mb-10  lg:grid-cols-2">

        <div className="h-full w-full flex items-start lg:gap-12 gap-8 md:gap-5 justify-center flex-col">

          <h2 className="actay text-xl 9xl:text-2xl 2xl:text-[1.5vw] md:text-lg leading-7 2xl:leading-9 9xl:leading-9 md:leading-6">
            "Have an idea? Let's turn it
            <br />
            into an experience your audience won't forget."
          </h2>

          <div className="h-full py-5 w-full uppercase flex items-center justify-start gap-3">

            <a

                  href={`https://wa.me/923252991455?text=${encodeURIComponent("Hello Hunain")}`}
            className="normal-case lg:px-6 lg:py-1 py-2 px-3 9xl:text-xl lg:text-md text-sm md:px-6 2xl:text-lg md:text-md hover:bg-black hover:text-white transition-all duration-500 cursor-pointer tracking-tight border rounded-full">
              book a call
            </a>

            <a  href="mailto:huniiali1122@gmail.com" className="normal-case lg:px-6 lg:py-1 py-2 px-3 9xl:text-xl lg:text-md text-sm md:px-6 2xl:text-lg md:text-md hover:bg-black hover:text-white transition-all duration-500 cursor-pointer tracking-tight border rounded-full">
              Drop us email

          
            </a>

     

          </div>
        </div>

        <div className="h-full text-2xl 9xl:text-3xl md:text-2xl w-full flex items-start lg:gap-5 gap-3 lg:justify-end justify-start">

          <a
          
          
          href="https://www.linkedin.com/in/muhammad-hunain-khan/" aria-label="LinkedIn">
            <CiLinkedin />
          </a>

          <a href="https://www.instagram.com/muhammd_hunain_khan/" aria-label="Instagram">
            <FaInstagram />
          </a>

          <a
            href="https://github.com/hunaincodes-eng/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Git-hub"
          >
<FaGithub />
          </a>

        </div>
      </div>

      <div
        ref={containeref}
        className="w-full relative overflow-hidden"
      >
        {letters.map((letter, index) => (
          <span
            key={index}
            className="Kind letter inline-block xl:text-[25.9vw] lg:text-[25.7vw] md:text-[26vw] text-[25.9vw] tracking-tight leading-[0.99] uppercase"
          >
            {letter}
          </span>
        ))}
      </div>

    </footer>
  );
};

export default Footer;