import { prisma } from "@/lib/db/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const body = await request.json();

  await prisma.listing.update({
    where: {
      id,
    },
    data: {
      title: body.title,
      propertyType: body.propertyType,
      price: Number(body.price),
      city: body.city,
    },
  });

  return NextResponse.json({
    success: true,
  });
}