import Slider from "../Slider";

const HomeOurService = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-8 md:gap-16 my-9 ">
      <div>
        <h1 className="text-darkblue text-2xl font-bold text-center my-2">
          Our Service
        </h1>
        <p>Wide Variety of Logistics Services</p>
      </div>
      <Slider/>
    </div>
  );
};

export default HomeOurService;
