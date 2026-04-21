import { MdEmail } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { MdCall } from "react-icons/md";
import Link from "next/link";
import { navbarSocialIcons } from "@/assest/navbar";
const Footer = () => {
  return (
    <div className="bg-formheading mt-7 text-white py-4">
      <div className="container mx-auto py-1.5 my-6">
        <div className="footerGrid text-center md:text-left ">
          <div className="flex flex-col gap-3 ">
            <h1 className="footerheading">Navigation</h1>
            <ul className="flex flex-col gap-2">
              <li>Home</li>
              <li>Our Service</li>
              <li>Latest Blog</li>
              <li>Contact Us</li>
              <li>About Us</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="footerheading">Our Division</h1>
            <ul className="flex flex-col gap-2">
              <li>Our Team </li>
              <li>Faq</li>
              <li>Privacy policy</li>
              <li>Terms & USe</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="footerheading">Service</h1>
            <ul className="flex flex-col gap-2">
              <li>Maritime Transportation</li>
              <li>Land Freight transportation</li>
              <li>Rail Freight transportation</li>
              <li>Air freight transportation</li>
              <li>Agile warehouse Facility</li>
              <li>Automated Forklifting</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="footerheading">Our Office</h1>
            <ul className="flex flex-col gap-5 ">
              <li className="flex gap-4 items-center">
                <span>
                  <MdEmail size={20} />
                </span>
                <span>logistic@gmail.com</span>
              </li>
              <li className="flex gap-4 items-center">
                <span>
                  <MdLocationOn size={20} />
                </span>
                <span>4517 Washington Ave. Manchester, Kentucky 39495</span>
              </li>
              <li className="flex gap-4 items-center">
                <span>
                  <MdCall size={20} />
                </span>
                <span>+91 9104834474</span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col  ">
            <div className="flex flex-col gap-4 justify-center items-center t:justify-start t:items-start">
              <div className="bg-white w-35 rounded-xl text-center py-0.5">
                <Link href={"/"}>
                  <h1 className="text-darkblue text-2xl font-bold">
                    Logistic <br />
                    <span className="font-semibold text-btnblue text-xl">
                      Solutions
                    </span>
                  </h1>
                </Link>
              </div>
              <li className="list-none">
                We offer the industry's most advanced expertise and cutting-edge
                technology, solving logistics challenges of any scale or
                complexity, both domestically and globally.
              </li>
              <div>
                <ul className="flex gap-5">
                  {navbarSocialIcons.map((socialIcon, index) => {
                    const Icon = socialIcon.icon;
                    return (
                      <li key={index}>
                        <Link href={socialIcon.href || ""} target="_blank">
                          <Icon className="text-2xl text-btnblue" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="border-b-footerborder  mt-14 mx-auto w-full max-w-304 border-none lg:border"></div>
      </div>
    </div>
  );
};

export default Footer;
