import React from "react";
import logo from "../images/logoTwo.png";
import Image from "next/image";
import { Facebook, Instagram, Twitter } from "lucide-react";

// orange  FCC062, FBB03B
// blue 2A2D9D, 21237B
type Props = {};

const Footer = (props: Props) => {
  return (
    <footer className="relative mt-40">
      <div className="absolute lg:-left-20 md:-left-10 -left-5 lg:-right-20 md:-right-10 -right-5 bg-gradient-to-tr from-[#2A2D9D] to-[#21237B] pb-5 p-16 text-white">
        <div className="flex md:flex-row flex-col gap-y-3 md:items-center justify-between w-full">
          <Image
            src={logo}
            alt="Logo"
            priority
            width={100}
            height={100}
            className="h-5 w-fit"
          />

          <div className="flex items-center gap-2">
            <Facebook size={15} />
            <Twitter size={15} />
            <Instagram size={15} />
            <p>@ubuntu-x</p>
          </div>
        </div>

        <div className="md:flex items-center mt-16 gap-4">
          <p>© 2023 Ubuntu-X. All rights reserved.</p>
          <p className="ml-auto">Terms of Service</p>
          <p>Privacy policy</p>
          <p>Cookie Policy</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
