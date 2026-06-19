import { prisma } from "@/lib/db/prisma";
import { NextResponse } from "next/server";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  await prisma.listing.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}