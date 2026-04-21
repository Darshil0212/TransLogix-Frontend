import Image from "next/image";
import TruckLoaded from "@/public/images/truckloaded.png";
import ShipLoaded from "@/public/images/shiploaded.png";
import trainLoaded from "@/public/images/trainloaded.png";
import CheckedIcon from "@/public/svg/Checked.svg";
import Link from "next/link";
const HomeAbout = () => {
  const deliveryInfo = ["Air Freight", "Road Freight", "International Shipment"];
  return (
    <div className="px-0  l:px-4 flex flex-col gap-8">
      <div className="text-center">
        <h1 className="text-darkblue text-2xl font-bold  my-2">Who we are</h1>
        <p>About Our Cargo Delivery</p>
      </div>
      <div className="flex justify-around items-center  gap-8 container mx-auto px-0 md:px-0  flex-col lg:flex-row ">
        <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-2 gap-6 py-11">
          <div className="flex flex-col gap-6 ">
            <div className="relative h-90 w-[18rem] rounded-xl overflow-hidden">
              <Image
                src={TruckLoaded}
                alt="Truck"
                fill
                className="object-cover"
              />
            </div>

            <div className="bg-darkblue text-white rounded-xl p-6 flex items-center justify-center gap-4">
              <h2 className="text-6xl font-bold">13</h2>
              <p className="text-lg leading-snug">
                Years Of <br /> Experience
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="relative h-36 rounded-xl overflow-hidden">
              <Image
                src={ShipLoaded}
                alt="Ship"
                fill
                className="object-cover"
              />
            </div>

            <div className="relative h-82 w-full  rounded-xl overflow-hidden">
              <Image
                src={trainLoaded}
                alt="Train"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div className="w-full  l:max-w-[25rem] ll:max-w-[50%] flex flex-col gap-6 px-4 lg:px-0">
          <h1 className="text-3xl font-bold">
            Connecting Continents Delivering Dreams
          </h1>
          <p>
            Solutions Air freight service deliver the knowledge & opportunity to optimize every mile on every lane. Get full-service Truckload division provide more options to manage costs by combining technology intelligence
          </p>
          <p>
           Solutions Air freight service deliver the knowledge & opportunity to optimize every mile on every lane. Get full-service Truckload division provide more options to manage costs by combining technology intelligence
          </p>
          <div>
            <ul className="grid grid-cols-1 gap-5">
              {deliveryInfo.map((info, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="bg-checkboxarrow px-2.5 py-3.5 rounded-md">
                    <Image src={CheckedIcon} alt="checked icon" />
                  </span>
                  <span>{info}</span>
                </li>
              ))}
            </ul>
            <Link href={"/about"}>
            <button className="mt-12 bg-btnblue hover:bg-darkblue px-4 py-2 rounded-md self-center transition-colors text-white">
              About Us
            </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomeAbout;
