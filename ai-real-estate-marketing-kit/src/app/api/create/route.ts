import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const listing = await prisma.listing.create({
      data: {
        title: body.title,
        propertyType: body.propertyType,
        price: Number(body.price),
        city: body.city,
        ownerName: body.ownerName,
        ownerEmail: body.ownerEmail,
      },
    });

    return NextResponse.json(listing);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create listing" },
      { status: 500 }
    );
  }
}