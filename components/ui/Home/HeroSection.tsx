import Image from "next/image";
import HeroImg from "@/public/images/homeheroimg.png";
const HeroSection = () => {
  return (
    <div className="relative w-full h-screen">
      <Image src={HeroImg} alt="transport img" fill className="object-cover" loading="eager"  />

      <div className="absolute inset-0 bg-[#000000B2] z-10" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center text-white flex flex-col gap-6 w-full max-w-2xl px-4">
        <h2 className="text-3xl font-semibold">
          Highly trusted and fully digital transport logistics agency.
        </h2>
        <p className="text-md">
          A cutting-edge transport logistics agency offering reliable and fully
          digital solutions. Trusted by clients for seamless and secure delivery
          management.
        </p>
        <button className="bg-btnblue hover:bg-darkblue px-4 py-2 rounded-md self-center transition-colors">
          Get a Quote
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
