import Image from "next/image";
import CheckedIcon from "@/public/svg/Checked.svg";
import Architech from "@/public/images/architech.png";
import ArchitechSuggestion from "@/public/images/archisuggestion.png";
import Link from "next/link";
const HomeService = () => {
  const logicInfo = [
    "Economical Air Freight",
    "Pakaging & Storage",
    "Warehousing",
    "Time Bound deliveries",
    "Same day Delivery",
    "Multi-modal Transport",
  ];
  return (
    <div className="flex justify-around items-center flex-col md:flex-col lg:flex-row gap-20 container mx-auto px-0 md:px-5  lg:px-10 py-10">
      <div className="w-full lg:w-[50%]  flex flex-col gap-6 text-left px-4 md:px-0">
        <p className="text-darkblue text-lg">Welcome to</p>
        <h1 className="text-3xl font-bold">Logistic Solutions</h1>
        <p>
          At Logistic Solutions, we are committed to revolutionizing logistics
          with our zero-emission, environmentally friendly transport solutions.
          Our comprehensive services include seamless coordination of goods
          transportation, secure warehousing, expert packaging, and efficient
          order fulfillment.
        </p>
        <div>
          <ul className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {logicInfo.map((info, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="bg-checkboxarrow px-2.5 py-3.5 rounded-md">
                  <Image src={CheckedIcon} alt="checked icon" />
                </span>
                <span>{info}</span>
              </li>
            ))}
          </ul>
          <Link href={"/services"}>
            <button className="my-5 bg-btnblue hover:bg-darkblue px-4 py-2 rounded-md self-center transition-colors text-white">
              Our Services
            </button>
          </Link>
        </div>
      </div>
      <div className="relative w-full lg:w-[50%] px-4 md:px-0">
        <div className="relative w-full h-auto max-w-100 max-h-100  mm:max-w-[21rem] ml:max-w-[35rem]  rounded-xl overflow-hidden mx-auto ">
          <Image
            src={Architech}
            alt="architech image"
            className="object-cover w-full h-full"
          />
          </div>

        <div className="absolute  top-32  left-40 w-full h-auto max-w-40 ms:left-[10rem]  mm:left-[13rem] ml:left-[16.5rem] ml:top-[10rem] t:left-[33rem] t:top-[15rem] t:max-w-[13rem] l:top-[11rem] l:left-[16rem] ll:top-[14rem] ll:left-[29rem] 4k:top-[14rem] 4k:left-[28rem]   rounded-xl overflow-hidden border-4 border-white shadow-lg">
          <Image
            src={ArchitechSuggestion}
            alt="architech suggestion image"
            className="w-full h-auto object-cover"
            />
        </div>
      </div>
    </div>
  );
};

export default HomeService;
