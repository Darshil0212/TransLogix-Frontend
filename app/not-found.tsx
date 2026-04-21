import Link from "next/link";
import PlainImg from "@/public/images/plainimg.png";
import TruckImg from "@/public/images/truckimg.png";
import Road from "@/public/images/road.png";
import Image from "next/image";

export default function NotFound() {
  return (
    <>
      <div className="relative w-full min-h-screen overflow-hidden bg-white flex items-center justify-center">
        {/* 404 Text */}
        <h1
          className="
            absolute z-10 font-extrabold text-darkblue
            tracking-[1.5rem]
            text-[6rem]
            sm:text-[8rem]
            md:text-[12rem]
            lg:text-[16rem]
            xl:text-[20rem]
            top-32
            ml:top-28
            
          "
        >
          404
        </h1>

        {/* Road */}
        <Image
          src={Road}
          alt="Road image"
          className="
            absolute z-0 opacity-85
            bottom-0
            w-[95%]
            sm:w-[85%]
            md:w-[75%]
            lg:w-[60%]
          "
          loading="eager"
        />

        {/* Truck */}
        <Image
          src={TruckImg}
          alt="Truck image"
          className="
            absolute z-20
            bottom-20
            top-64
            left-[9rem]
            -translate-x-1/2
            w-32
            sm:w-32
            md:w-40
            lg:w-48
            mm:top-[15rem]
            mm:left-[10rem]
            mm:rotate-[-30deg]
            ml:top-[14rem]
            ml:left-[11rem]
            ml:rotate-[-36deg]
            t:top-16
            t:left-[26rem]
            t:rotate-[-15deg]
            l:left-[30rem]
            l:rotate-[-24deg]
            rotate-[-27deg]
            ll:left-[40rem]
            ll:top-0
            ll:rotate-[-45deg]
            4k:top-8
            4k:left-[75rem]
          "
        />

        {/* Plane */}
        <Image
          src={PlainImg}
          alt="Plane image"
          className="
            absolute z-30
            top-12
            left-1/2
            -translate-x-1/2
            w-52
            sm:w-36
            md:w-48
            lg:w-68
            t:top-8
            t:left-48
            4k:top-8
            4k:left-[45rem]
          "
          style={{
            filter: "drop-shadow(0px 0px 7px rgba(0,0,0,0.25))",
          }}
        />
      </div>

      {/* Text Content */}
      <div className="flex flex-col items-center text-center px-4 py-8">
        <h1 className="text-2xl sm:text-3xl font-bold">Page Not Found</h1>
        <p className="text-base sm:text-lg max-w-xl mt-2">
          Sorry, the page you’re looking for can’t be found.
          <br className="hidden sm:block" />
          It may have been moved or deleted.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block bg-btnblue text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
        >
          Go Back Home
        </Link>
      </div>
    </>
  );
}
