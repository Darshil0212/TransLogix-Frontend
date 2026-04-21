import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Accordians() {
  return (
    <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
      
      <AccordionItem value="item-1">
        <AccordionTrigger className="bg-whitecolor px-6">
          What is the LBS weight cost of goods transportation?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            LBS (pounds) weight cost is calculated based on the actual or
            dimensional weight of your shipment. Carriers charge whichever
            weight is higher to ensure fair pricing.
          </p>
          <p>
            This pricing model is commonly used in air and express freight
            services.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-2">
        <AccordionTrigger>
          What are the pick up points of logistics?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Pickup points are predefined locations such as warehouses,
            fulfillment centers, or customer addresses where goods are collected.
          </p>
          <p>
            We also offer door-to-door pickup services based on shipment size
            and location.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-3">
        <AccordionTrigger>
          What is the cost of goods transportation?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Transportation cost depends on distance, shipment weight, delivery
            speed, and transport mode (road, air, or sea).
          </p>
          <p>
            Additional factors like fuel charges and handling fees may also
            apply.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-4">
        <AccordionTrigger>
          What are the pick up points of logistics?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Pickup points vary based on service type and region. These may
            include partner hubs, regional depots, or customer-specified
            locations.
          </p>
          <p>
            Flexible pickup scheduling is available for bulk shipments.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-5">
        <AccordionTrigger>
          What is the cost of goods transportation?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Pricing is optimized using route planning and shipment consolidation
            to reduce overall transportation costs.
          </p>
          <p>
            Customers can request custom quotes for high-volume or recurring
            shipments.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-6">
        <AccordionTrigger>
          How much time it takes for LTL Freight transport?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            LTL (Less Than Truckload) freight typically takes 3–7 business days
            depending on distance and routing.
          </p>
          <p>
            Transit time may vary due to consolidation stops and delivery zones.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-7">
        <AccordionTrigger>
          Do you offer International shipping?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Yes, we provide international shipping services across multiple
            countries using trusted global carriers.
          </p>
          <p>
            All international shipments include tracking and customs support.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-8">
        <AccordionTrigger>
          What is the process for customs clearance?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Customs clearance involves documentation verification, duty payment,
            and compliance checks by customs authorities.
          </p>
          <p>
            Our team assists with paperwork to ensure smooth and timely clearance.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-9">
        <AccordionTrigger>
          How long does it take for a package to be delivered?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Delivery time depends on shipping type—standard, express, or freight.
          </p>
          <p>
            Domestic deliveries usually take 2–5 business days, while
            international shipments may take longer.
          </p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="item-10">
        <AccordionTrigger>
          What services does Ligisticsolutation provide?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            We provide end-to-end logistics solutions including transportation,
            warehousing, freight forwarding, and supply chain management.
          </p>
          <p>
            Our services are designed to improve delivery efficiency and reduce
            operational costs.
          </p>
        </AccordionContent>
      </AccordionItem>

    </Accordion>
  );
}
