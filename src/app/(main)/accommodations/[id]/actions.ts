"use server";
import { headers } from "next/headers";
//Global Imports
import { db } from "@/db";
import { auth } from "@/lib/auth";
import { reservations } from "@/db/schema";
//Local Imports
import { ICreateReservationFormValues } from "./schema";

export const createReservation = async (
  formData: ICreateReservationFormValues,
) => {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    const userId = session?.user.id ?? "";
    await db.insert(reservations).values({ ...formData, userId });

    return { success: true };
  } catch {
    return { success: false };
  }
};
