import { z } from "zod";

export const createReservationSchema = z.object({
  accommodationId: z.uuid(),
  checkIn: z.iso.date(),
  checkOut: z.iso.date(),
  totalPrice: z.number().positive(),
});

export type ICreateReservationFormValues = z.infer<
  typeof createReservationSchema
>;
