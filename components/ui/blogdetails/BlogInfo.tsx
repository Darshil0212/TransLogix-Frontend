import Image from "next/image";
import TransportImg from "@/public/images/blog/transportblog.png";
import { FaCalendarAlt } from "react-icons/fa";
import { TbMessage2Filled } from "react-icons/tb";
import TrucksBlog from "@/public/images/blog/trucksblog.png";
import TruckDeliveryBlog from "@/public/images/blog/delieveryblog.png";
import MenLoaded from "@/public/images/blog/menblog.png";

const BlogInfo = () => {
  return (
    <div className="flex flex-col gap-3.5 w-full max-w-[70rem] lg:w-280">

      <div>
        <Image
          src={TransportImg}
          alt="Transpot Img"
          className="
            w-full 
            lg:w-280 
            h-[14rem] 
            sm:h-[20rem] 
            lg:h-112 
            object-cover 
            rounded-2xl
          "
          style={{ filter: "drop-shadow(0px 0px 14px rgba(0, 0, 0, 0.25))" }}
        />
      </div>

      <div className="mx-2 flex flex-wrap sm:flex-nowrap gap-6 sm:gap-14">
        <div className="flex gap-3.5 items-center">
          <FaCalendarAlt className="text-xl" />
          <p>20 Nov, 23</p>
        </div>
        <div className="flex gap-3.5 items-center">
          <TbMessage2Filled className="text-xl" />
          <p>20 Comments</p>
        </div>
      </div>

      <div>
        <h1 className="text-xl sm:text-2xl my-1 font-bold">
          The Impact of E-commerce Growth on Logistics Management
        </h1>
        <p className="text-sm sm:text-base">
          The rise of e-commerce has dramatically transformed various
          industries, with logistics management being one of the most
          significantly affected. As online shopping becomes more popular, the
          necessity for efficient and effective logistics management grows.
          Let’s look into the impact of e-commerce growth on logistics
          management, explore the types of logistics management, and outline the
          logistics management process.
        </p>
      </div>

      <div>
        <p className="text-sm sm:text-base">
          Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia
          nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus
          nulla, sollicitudin at euismod nec, feugiat at nisi. Quisque vitae
          interdum tempus. Phasellus a rhoncus erat. Vivamus vel eros vitae est
          aliquet pellentesque vitae et nunc. Sed vitae leo vitae nisl
          pellentesque semper euismod justo
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl my-1 font-bold">
          Content without backward-compatible data.
        </h1>
        <p className="text-sm sm:text-base">
          Equal blame belongs to those who fail in their duty through weaknes of
          will which is the same as saying through shrinking from toil and pain.
        </p>
        <p className="text-sm sm:text-base">
          As a app web crawler expert, I help organizations adjust to the
          expanding significace of internet promoting. placeholder text for use
          in your graphic, print. quality levels at each site. CleanNet's
          proprietary software enables CleanNet Quality..
        </p>
      </div>

     <div
  className="
    grid
    grid-cols-1
    sm:grid-cols-2
    xl:grid-cols-3
    gap-4
    lg:gap-4
  "
>
  <Image
    src={TrucksBlog}
    alt="Truck img"
    className="
      w-full
      h-[12rem]
      sm:h-68
      object-cover
      rounded-xl
    "
  />

  <Image
    src={TruckDeliveryBlog}
    alt="Truck img"
    className="
      w-full
      h-[12rem]
      sm:h-68
      object-cover
      rounded-xl
    "
  />

  <Image
    src={MenLoaded}
    alt="Men loaded img"
    className="
      w-full
      h-[12rem]
      sm:h-68
      object-cover
      rounded-xl
    "
  />
</div>


      <div>
        <h1 className="text-xl sm:text-2xl my-1 font-bold">
          Impact on Logistics Management
        </h1>
        <p className="text-sm sm:text-base">
          Over the last decade, e-commerce has grown at an exponential rate,
          completely changing the retail scene. According to Statista, worldwide
          e-commerce sales were around 4.28 trillion USD in 2020 and are
          projected to reach 6.38 trillion USD by 2024. This increase is being
          driven by a number of factors, including growing internet penetration,
          broad smartphone adoption, and consumer preference for the convenience
          of online purchasing.
        </p>
      </div>

      <div>
        <ul>
          <li className="list-disc text-base sm:text-lg font-semibold">
            Increased Demand for Speed and Efficiency:
          </li>
          <p className="text-sm sm:text-base">
            E-commerce growth has heightened consumer expectations for rapid
            delivery times, often within the same or the next day.
          </p>
        </ul>
      </div>

      <div>
        <ul>
          <li className="list-disc text-base sm:text-lg font-semibold">
            Complexity in Inventory Management:
          </li>
          <p className="text-sm sm:text-base">
            Managing inventory has become more challenging due to the diversity
            and volume of products handled by e-commerce businesses.
          </p>
        </ul>
      </div>

      <div>
        <ul>
          <li className="list-disc text-base sm:text-lg font-semibold">
            Expansion of Fulfillment Centers:
          </li>
          <p className="text-sm sm:text-base">
            To meet the demand for quick deliveries, e-commerce companies are
            building more fulfilment centers closer to major customer bases.
          </p>
        </ul>
      </div>

      <div>
        <ul>
          <li className="list-disc text-base sm:text-lg font-semibold">
            Rise of Third-Party Logistics (3PL):
          </li>
          <p className="text-sm sm:text-base">
            Many e-commerce companies outsource logistics activities to
            third-party logistics providers (3PLs).
          </p>
        </ul>
      </div>

    </div>
  );
};

export default BlogInfo;
