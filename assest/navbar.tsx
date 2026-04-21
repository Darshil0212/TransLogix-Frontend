import { IconType } from "react-icons";
import { MdEmail } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { MdCall } from "react-icons/md";
import { MdFacebook } from "react-icons/md";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa6";

type NavbarItem = {
  icon: IconType;
  title: string;
  href?: string;
  action?: "email" | "phone" | "location";
};
type NavbarSocialIcon = {
  icon: IconType;
  href?: string;
};
export const navbarInfo: NavbarItem[] = [
  {
    icon: MdEmail,
    title: "solutions@transpot.com",
    href : "mailto:shubhambabariya.2004@gmail.com",
    action: "email",
  },
  {
    icon: MdLocationOn,
    title: "6391 Elgin St. Celina, Delaware 10299",
    href : "https://www.google.com/maps",
    action: "location",
  },
  {
    icon: MdCall,
    title: "+91 9104834474",
    href : "tel:+919104834474",
    action: "phone",
  },
];
export const navbarSocialIcons: NavbarSocialIcon[] = [
  {
    icon: MdFacebook,
    href : "https://www.facebook.com/",
  },
  {
    icon: FaTwitter,
    href : "https://www.twitter.com/",
  },
  {
    icon : FaLinkedin,
    href : "https://www.linkedin.com/",
  },
  {
    icon : FaPinterest,
    href : "https://www.pinterest.com/",
  }
];
