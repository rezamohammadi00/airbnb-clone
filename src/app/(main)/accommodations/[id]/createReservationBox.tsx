"use client";
import { useState } from "react";
import { differenceInCalendarDays } from "date-fns";
import { type DateRange } from "react-day-picker";
//Global Imports
import { IAccommodation } from "@/db/schema";
import { DatePickerWithRange } from "@/components/shared/datePickerWithRange";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createReservation } from "./actions";

export const CreateReservationBox = ({
  accommodation,
}: {
  accommodation: IAccommodation;
}) => {
  const [date, setDate] = useState<DateRange | undefined>(undefined);
  const totalPrice =
    date?.from && date?.to
      ? differenceInCalendarDays(date.to, date.from) *
        accommodation.pricePerNight
      : 0;

  const handleCreateAccommodation = async () => {
    if (totalPrice == 0) {
      return toast.add({
        type: "error",
        title: "خطا در ثبت اقامتگاه",
        description: "لطفاً یک بازه تاریخ معتبر انتخاب کنید",
      });
    }

    try {
      await createReservation({
        accommodationId: accommodation.id,
        checkIn: date?.from?.toISOString() ?? "",
        checkOut: date?.to?.toISOString() ?? "",
        totalPrice,
      });

      setDate(undefined);

      toast.add({
        type: "success",
        title: "اقامتگاه ثبت شد",
        description: "اقامتگاه شما با موفقیت ثبت شد",
      });
    } catch {
      toast.add({
        type: "error",
        title: "خطا در ثبت اقامتگاه",
        description: "مشکلی در ثبت اقامتگاه شما به وجود آمد",
      });
    }
  };

  return (
    <Card size="sm" className="mx-auto w-full max-w-xs">
      <CardHeader>
        <CardTitle>ثبت اقامتگاه</CardTitle>
        <CardDescription>
          برای ثبت اقامتگاه خود، مراحل زیر را دنبال کنید.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 py-2 text-sm">
          <li className="flex gap-2">
            <DatePickerWithRange date={date} setDate={setDate} />
          </li>
          <li className="flex flex-col gap-2 ">
            <span>مبلغ کل</span>
            <Input value={totalPrice} readOnly disabled />
          </li>
        </ul>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          size="sm"
          className="w-full"
          onClick={handleCreateAccommodation}
        >
          ثبت اقامتگاه
        </Button>
      </CardFooter>
    </Card>
  );
};
