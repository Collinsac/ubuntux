import React from "react";
import Nav from "./Nav";
import CountryCarosel from "./CountryCarosel";
import Mask from "../images/Mask.png";
import Phone from "../images/leftPhone.png";
import Image from "next/image";
import { ArrowRight, Send } from "lucide-react";

// orange  FCC062, FBB03B
// blue 2A2D9D, 21237B

type Props = {};

const Header = (props: Props) => {
  return (
    <header className="min-h-screen py-8 font-semibold">
      <Nav />
      <div className="bg-gradient-to-tr from-[#2A2D9D] to-[#21237B] rounded-2xl flex gap-x-3 justify-between md:p-16 sm:p-8 p-5 relative overflow-hidden md:my-10 my-5">
        <Image
          src={Mask}
          alt="mask"
          className="absolute top-0 left-0 bottom-0 right-0 w-full h-full object-cover"
        />
        <div className="lg:flex-1 sm:flex-[2] flex-[3] z-10 lg:mt-20">
          <h1 className="md:text-5xl text-3xl text-[#FBB03B] font-bold">
            lorem ipsum dolor sit amt consecutar
          </h1>
          <p className="text-white md:text-base text-sm sm:py-5 py-2 max-w-[500px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et
          </p>

          <div className="md:flex items-center gap-x-3">
            <button className="flex items-center gap-2 bg-gradient-to-b from-[#FCC062] to-[#FBB03B] rounded-md p-2 text-xs">
              <Send size={14} />
              <span>Start sending</span>
            </button>

            <button className="flex items-center text-white gap-2 p-2 text-xs">
              <ArrowRight size={14} />
              <span>Learn More</span>
            </button>
          </div>
        </div>
        {/*  */}

        <div className="flex-1 sm:z-10 sm:relative absolute top-1/3 sm:w-auto w-20 right-2 z-0">
          <Image
            src={Phone}
            alt="mask"
            className="absolute md:-top-10 sm:-top-5 top-10 right-0 lg:right-16 lg:w-[250px] md:w-[200px] sm:w-[150px] w-[80px]"
          />
        </div>
      </div>
      <CountryCarosel />
    </header>
  );
};

export default Header;
