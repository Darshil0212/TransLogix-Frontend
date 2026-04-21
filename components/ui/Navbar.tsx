"use client";
import { navbarInfo, navbarSocialIcons } from "@/assest/navbar";
import { Separator } from "./separator";
import { Sling as Hamburger } from "hamburger-react";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="fixed w-full top-0 left-0 z-50 bg-white shadow-md">
      <div className="bg-darkgray py-5" />

      <div className="flex items-center justify-between py-2 container mx-auto px-4  max-w-full  lg:max-w-7xl ">
        <div className="flex items-center gap-5">
          <div>
            <Link href={"/"}>
              <h1 className="text-darkblue  text-2xl md:text-2xl lg:text-xl font-bold">
                Logistic <br />
                <span className="font-semibold text-btnblue text-xl md:text-xl lg:text-lg">
                  Solutions
                </span>
              </h1>
            </Link>
          </div>

          <div>
            <ul className="hidden lg:flex gap-2 items-center">
              {navbarInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={index} className="flex items-center gap-2">
                    <Separator
                      orientation="vertical"
                      className="mx-3.5"
                      style={{ height: "2.5rem", width: ".12rem" }}
                    />
                    <Link
                      href={item.href || ""}
                      target="_blank"
                      className="flex gap-2"
                    >
                      <Icon className="text-darkblue text-2xl" />
                      <span className=" md:text-lg lg:text-[16px]  text-darkblue font-medium">
                        {item.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex items-center  gap-4 ">
          <div className="hidden lg:flex gap-5">
            <ul className="flex gap-5">
              {navbarSocialIcons.map((socialIcon, index) => {
                const Icon = socialIcon.icon;
                return (
                  <li key={index}>
                    <Link href={socialIcon.href || ""} target="_blank">
                      <Icon className="text-xl text-btnblue" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* hamburger visible on small screens */}
          <span className="lg:hidden" aria-hidden={isOpen ? "false" : "true"}>
            <Hamburger
              toggled={isOpen}
              toggle={setOpen}
              aria-label="Toggle navigation" 
              size={30}
              color="#16459e"
            />
          </span>
        </div>
      </div>

     
        <div className="hidden lg:block  bg-darkblue text-white   ">
          <div className=" mx-auto px-10 lg:px-4 py-2">
            <div className="flex items-center justify-between py-2 container mx-auto px-0 lg:px-4  max-w-full  lg:max-w-7xl ">
              <ul className="flex gap-10">
                <Link href={"/"}>
                  <li className="cursor-pointer text-md">Home</li>
                </Link>
                <Link href={"/pages"}>
                  <li className="cursor-pointer text-md">Pages</li>
                </Link>
                <Link href={"/services"}>
                  <li className="cursor-pointer text-md">Our Services</li>
                </Link>
                <Link href={"/blog"}>
                  <li className="cursor-pointer text-md">Latest Blog</li>
                </Link>
                <Link href={"/contact"}>
                  <li className="cursor-pointer text-md">Contact Us</li>
                </Link>
                <Link href={"/about"}>
                  <li className="cursor-pointer text-md">About Us</li>
                </Link>
              </ul>
              <div>
                <button className="border px-4 py-1.5 rounded-md hover:bg-btnblue transition-colors">
                  Get a Quote
                </button>
              </div>
            </div>
          </div>
        </div>
   

      <div
        className={`lg:hidden bg-darkblue text-white overflow-hidden transition-[max-height] duration-300 ${
          isOpen ? "max-h-screen" : "max-h-0"
        }`}
      >
        <div className="px-4 py-4 my-4">
          <ul className="flex flex-col gap-6">
            <Link href={"/"}>
              <li className="py-2 border-b border-white/10 text-lg! ">Home</li>
            </Link>
            <Link href={"/pages"}>
              <li className="py-2 border-b border-white/10 text-lg!">Pages</li>
            </Link>
            <Link href={"/services"}>
              <li className="py-2 border-b border-white/10 text-lg!">Our Services</li>
            </Link>
            <Link href={"/blog"}>
              <li className="py-2 border-b border-white/10 text-lg!">Latest Blog</li>
            </Link>
            <Link href={"/contact"}>
            
              <li className="py-2 border-b border-white/10 text-lg!">Contact Us</li>
            </Link>
            <Link href={"/about"}>
              <li className="py-2  border-b border-white/10 text-lg!">About Us</li>
            </Link>
          </ul>
          <div className="mt-4 w-full">
            <button className=" border px-4 py-2 rounded-md hover:bg-btnblue/90 transition-colors text-2xl">
              Get a Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
