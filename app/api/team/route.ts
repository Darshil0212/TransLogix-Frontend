import { NextResponse } from "next/server";
import {team} from "@/assest/services.json";
import servicesData  from "@/assest/services.json"
export async function GET() {
  return NextResponse.json({
    success: true,
    users: team,
    services : servicesData
  });
}
