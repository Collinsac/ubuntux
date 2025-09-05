import Image from "next/image";
import React from "react";
import logo from "../images/logo.png";
import { ArrowDownRight } from "lucide-react";
// orange  FCC062, FBB03B
// blue 2A2D9D, 21237B

type Props = {};

const Nav = (props: Props) => {
  return (
    <nav className="flex items-center justify-between text-xs">
      <Image
        src={logo}
        alt="Logo"
        priority
        width={100}
        height={100}
        className="h-5 w-auto "
      />

      <div className="z-50 hidden bg-white p-10 shadow-lg lg:shadow-none lg:p-0 flex flex-col lg:flex-row gap-y-4 items-center flex-1 justify-center lg:justify-between max-w-[600px] fixed lg:static right-0 top-0 bottom-0 ">
        <p>Home</p>
        <p>Features</p>
        <p>How it works</p>
        <p>FAQs</p>
        <p>Reviews</p>
      </div>

      <button className="flex items-center gap-2 bg-gradient-to-b from-[#FCC062] to-[#FBB03B] rounded-md p-2 ">
        <ArrowDownRight size={14} />
        <span>Button CTA</span>
      </button>
    </nav>
  );
};

export default Nav;
