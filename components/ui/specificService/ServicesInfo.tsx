"use client";

import Image from "next/image";
import CheckedIcon from "@/public/svg/Checked.svg";
import { useEffect, useState } from "react";

type Service = {
  title: string;
  image: {
    src: string;
    alt: string;
  };
  description: string;
  servicesInfo: string;
  benefits: string[];
  less: string;
  lessDesc: string;
};

type ServiceInfoSchema = {
  params: string;
};

const ServicesInfo = ({ params }: ServiceInfoSchema) => {
 
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await fetch(`/api/service/${params}`);
          console.log(res)
        if (!res.ok) {
          setService(null);
          return;
        }

        const data = await res.json();
        setService(data);
      } catch (error) {
        console.error("Failed to fetch service:", error);
        setService(null);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [params]);

  if (loading) {
    return <p className="text-sm sm:text-base">Loading service...</p>;
  }

  if (!service) {
    return (
      <h1 className="text-lg sm:text-xl font-semibold">
        Service not found
      </h1>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl sm:text-2xl font-semibold">
          {service.title}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="w-full overflow-hidden rounded-xl">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          className="
            w-full
            h-auto
            max-h-[260px]
            sm:max-h-[380px]
            lg:max-h-[480px]
            object-cover
            rounded-xl
          "
          width={1000}
          height={500}
          priority
        />
      </div>

      <div className="flex flex-col gap-2">
        <h6 className="text-lg sm:text-xl font-medium">
          Key benefits of our {service.title} service:
        </h6>
        <p className="text-sm sm:text-base leading-relaxed">
          {service.servicesInfo}
        </p>
      </div>

      <div>
        <h6 className="text-lg sm:text-xl font-medium my-3">
          Some interesting benefits of our services are:
        </h6>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {service.benefits.map((info, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="bg-checkboxarrow p-2 rounded-md flex-shrink-0">
                <Image src={CheckedIcon} alt="checked icon" />
              </span>
              <span className="text-sm sm:text-base">{info}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h6 className="text-lg sm:text-xl font-medium my-3">
          {service.less}
        </h6>
        <p className="text-sm sm:text-base leading-relaxed">
          {service.lessDesc}
        </p>
      </div>
    </div>
  );
};

export default ServicesInfo;
