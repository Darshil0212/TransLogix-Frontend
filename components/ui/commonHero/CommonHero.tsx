import Image, { StaticImageData } from "next/image";

interface CommonHeroSchema {
  image: StaticImageData;
  title: string;
}

const CommonHero = ({ image, title }: CommonHeroSchema) => {
  return (
    <div
      className="
        relative
        w-full
        h-55
        ms:h-65
        t:h-80
        l:h-85
        ll:h-90
      "
    >
      {/* HERO IMAGE */}
      <Image
        src={image}
        alt={`${title} image`}
        fill
        priority
        className="object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* CONTENT */}
      <div className="absolute inset-0 flex items-center justify-center text-white text-center px-4">
        <h1
          className="
            font-bold
            text-2xl
            ms:text-3xl
            t:text-4xl
            l:text-5xl
          "
        >
          {title}
        </h1>
      </div>
    </div>
  );
};

export default CommonHero;
