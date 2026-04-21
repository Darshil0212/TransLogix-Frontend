import Neox from "@/public/images/partners/neox.png";
import BusinessX from "@/public/images/partners/businessx.png";
import Energy from "@/public/images/partners/energy.png";
import Logitagling from "@/public/images/partners/logitagling.png";
import LogisticCompany from "@/public/images/partners/logistic.png";
import LogisticTagline from "@/public/images/partners/logistictagline.png";
import Image from "next/image";

const Partner = () => {
  const partnerImages = [
    {
      img: Neox,
      alt: "Neox img",
      width: "10rem",
      height: "3rem",
    },
    {
      img: BusinessX,
      alt: "BusinessX img",
      width: "10rem",
      height: "4rem",
    },
    {
      img: Energy,
      alt: "Energy img",
      width: "10rem",
      height: "4rem",
    },
    {
      img: Logitagling,
      alt: "Logitagling img",
      width: "10rem",
      height: "3rem",
    },
    {
      img: LogisticCompany,
      alt: "LogisticCompany img",
      width: "10rem",
      height: "3rem",
    },
    {
      img: LogisticTagline,
      alt: "LogisticTagline img",
      width: "10rem",
      height: "3rem",
    },
  ];
  const partnerlogitagline = partnerImages[3];
  console.log(partnerlogitagline);
  return (
    <div>
      <div className="flex flex-col justify-center items-center gap-1.5">
        <h1 className="text-formheading font-semibold text-2xl">
          Our Partners
        </h1>
        <p className="text-lg text-center px-2 ">We always follow the best ways of logistics</p>
      </div>
      <div className="flex justify-center gap-16 my-10 flex-wrap">
        {partnerImages.map((item, index) => (
          <Image
            key={index}
            src={item.img}
            alt={item.alt}
            className={`w-full h-auto ${
              index === 3 ? "opacity-90" : "opacity-35"
            }`}
            style={{
              maxWidth: item.width,
              maxHeight: item.height,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Partner;
