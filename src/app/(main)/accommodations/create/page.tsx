//Global Imports
import { db } from "@/db";
import { categories } from "@/db/schema";
import { PageHeader } from "@/components/shared/pageHeader";
import { Container } from "@/components/shared/container";
//Local Imports
import { CreateAccommodationForm } from "./form";

export default async function CreateAccommodationPage() {
  const all = await db.select().from(categories);

  return (
    <Container>
      <div className="space-y-6">
        <PageHeader
          title="اقامتگاه"
          description="برای ثبت اقامتگاه فرم زیر را تکمیل کنید."
        />
        <CreateAccommodationForm categories={all} />
      </div>
    </Container>
  );
}
