"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { FaPlus } from "react-icons/fa6";
import { FaMinus } from "react-icons/fa";
import { cn } from "@/lib/utils";

function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      {...props}
      className="flex flex-col gap-4 w-full px-4 mt-20 lg:mt-0"
    />
  );
}

function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(" last:border-b-0 flex flex-col gap-4 ", className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group flex flex-1 items-start justify-between gap-4 rounded-md py-4 px-6 text-left text-md font-medium font-poppins! transition-all outline-none faqborder",
          className
        )}
        {...props}
      >
        {children}


        <span className="w-[1.7rem] h-[1.7rem] bg-aboutCard flex items-center justify-center">
          

          <FaPlus
            className="
              size-5 text-darkblue 
                transition-all duration-300 ease-in-out
              group-data-[state=open]:hidden
            "
          />

          <FaMinus
            className="
              size-5 text-darkblue
              hidden
                transition-all duration-300 ease-in-out
              group-data-[state=open]:block
            "
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}


function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm font-poppins"
      {...props}
    >
      <div className={cn("pt-0 pb-4 px-6", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
