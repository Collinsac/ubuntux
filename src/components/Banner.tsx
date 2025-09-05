import Image from "next/image";
import React from "react";
import Mask from "../images/maskTwo.png";
import Phone from "../images/topLeftPhone.png";
import { ArrowRight, Send } from "lucide-react";
// orange  FCC062, FBB03B
// blue 2A2D9D, 21237B
type Props = {};

const Banner = (props: Props) => {
  return (
    <div className="bg-gradient-to-tr from-[#FCC062] to-[#FBB03B] rounded-2xl flex md:px-16 sm:px-8 px-5 relative my-10">
      <Image
        src={Mask}
        alt="mask"
        className="absolute top-0 left-0 bottom-0 right-0 w-full h-full object-cover rounded-2xl"
      />
      <div className="flex-1 z-10 md:py-16 sm:py-8 py-5 text-[#21237B]">
        <h2 className="md:text-5xl text-3xl font-bold">UBUNTU-X is also on mobile</h2>
        <p className="md:text-4xl text-sm sm:py-5 py-2 max-w-[500px]">
          Download the mobile version <br /> for both android and IOS
        </p>

        <div className="md:flex items-center gap-x-3">
          <button className="flex items-center gap-2 bg-gradient-to-b from-[#2A2D9D] to-[#21237B] text-white rounded-md p-2 text-xs">
            <Send size={14} />
            <span>Start Sending Money</span>
          </button>

          <button className="flex items-center  gap-2 p-2 text-xs">
            <ArrowRight size={14} />
            <span>Learn More</span>
          </button>
        </div>
      </div>
      {/*  */}

      <div className="flex-1 z-10 lg:relative absolute bottom-0 right-0 w-[30%] ">
        <Image
          src={Phone}
          alt="mask"
          className="absolute top-1/2 -translate-y-1/2 lg:right-16 right-2 w-[500px] object-contain"
        />
      </div>
    </div>
  );
};

export default Banner;
