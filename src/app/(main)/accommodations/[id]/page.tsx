import Image from "next/image";
import { eq } from "drizzle-orm";
//Global Imports
import { db } from "@/db";
import { accommodations } from "@/db/schema";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/pageHeader";
//Local Imports
import { CreateReservationBox } from "./createReservationBox";


export default async function AccommodationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rows = await db
    .select()
    .from(accommodations)
    .where(eq(accommodations.id, id));

  const accommodation = rows?.[0];

  return (
    <Container>
      <div className="space-y-6">
        <PageHeader title="جزئیات اقامتگاه" />
        <div className="relative w-full h-[60vh] overflow-hidden rounded-xl">
          <Image
            fill
            src={"/images/card-placeholder.webp"}
            alt={accommodation.name}
            className="object-cover w-full"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* right */}
          <div className="col-span-2 flex flex-col gap-4">
            <h3 className="text-lg font-semibold">{accommodation.name}</h3>
            <p className="text-muted-foreground">
              {accommodation?.description ??
                "توضیحاتی برای این اقامتگاه در دسترس نیست."}
            </p>
          </div>
          {/* left */}
          <CreateReservationBox accommodation={accommodation} />
        </div>
      </div>
    </Container>
  );
}
