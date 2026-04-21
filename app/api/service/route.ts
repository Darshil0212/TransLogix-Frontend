import servicesData from "@/assest/servicesdata.json";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(servicesData);
}
