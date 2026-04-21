"use client";

import { Input } from "../input";
import { TbMessageFilled } from "react-icons/tb";
import { Textarea } from "../textarea";
import { sidebar } from "@/assest/services.json";
import { usePathname, useRouter } from "next/navigation";
import { IoMdPerson } from "react-icons/io";
import { IoMail } from "react-icons/io5";
import { IconType } from "react-icons";
import { useEffect, useState } from "react";

type SidebarButton = {
  title: string;
  slug: string;
};

type Service = {
  sidebarButton: SidebarButton | SidebarButton[];
};

const ServiceSliderBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (slug: string) =>
    pathname === `/services/${slug}`;

  const [services, setServices] = useState<Record<string, Service>>({});
  const [loading, setLoading] = useState(true);

  const iconMap: Record<string, IconType> = {
    IoMdPerson,
    IoMail,
  };

  useEffect(() => {
    const fetchServices = async () => {
      try {
        
        const res = await fetch("/api/service");

        if (!res.ok) {
          throw new Error("Failed to fetch services");
        }

        const data = await res.json();
        setServices(data);
      } catch (error) {
        console.error("Error loading services:", error);
        setServices({});
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="flex flex-col gap-10 w-full max-w-sm lg:max-w-none lg:w-80">
     
      <ul className="flex flex-col gap-3 w-full lg:w-76">
        <li className="cursor-default px-3 py-2.5 border-formborder border rounded-md bg-formheading text-white text-center lg:text-left">
          Professional services
        </li>

        {loading && (
          <li className="px-3 py-2.5 text-sm text-gray-500">
            Loading services...
          </li>
        )}

        {!loading &&
          Object.values(services).map((serviceItem, index) => {
            const buttons = Array.isArray(serviceItem.sidebarButton)
              ? serviceItem.sidebarButton
              : [serviceItem.sidebarButton];

            return buttons.map((btn, btnIndex) => (
              <li
                key={`${index}-${btnIndex}`}
                className={`cursor-pointer px-3 py-2.5 border-formborder border rounded-md transition
                  ${
                    isActive(btn.slug)
                      ? "bg-bgbtn text-formheading"
                      : "text-formheading hover:bg-bgbtn"
                  }
                `}
                onClick={() => router.push(`/services/${btn.slug}`)}
              >
                {btn.title}
              </li>
            ));
          })}
      </ul>

   
      <div className="flex flex-col gap-4 w-full lg:w-76">
        <span className="px-3 py-2.5 border-formborder border rounded-md bg-formheading text-white font-poppins text-center lg:text-left">
          Request a Free Consultation!
        </span>

        {sidebar.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <div className="relative" key={index}>
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <Icon size={16} className="text-formIcons" />
              </span>
              <Input
                type="text"
                placeholder={item.fieldName}
                className="pl-11 h-[2.6rem] w-full border-formfiledsborder bg-whitecolor font-poppins"
              />
            </div>
          );
        })}

        <div className="relative">
          <span className="absolute left-4 top-3">
            <TbMessageFilled size={16} className="text-formIcons" />
          </span>
          <Textarea
            placeholder="Your Message"
            className="pl-11 min-h-32 w-full border-formfiledsborder bg-whitecolor font-poppins"
          />
        </div>

        <div className="text-center">
          <button
            type="submit"
            className="bg-btnblue hover:bg-darkblue text-white px-10 py-2 rounded-md transition w-full sm:w-[13rem]"
          >
            Send a Message
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceSliderBar;
