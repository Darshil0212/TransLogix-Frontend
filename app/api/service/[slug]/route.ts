import servicesData from "@/assest/servicesdata.json";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params; 

  const service =
    servicesData[slug as keyof typeof servicesData];

  if (!service) {
    return NextResponse.json(
      { message: "Service not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(service);
}
