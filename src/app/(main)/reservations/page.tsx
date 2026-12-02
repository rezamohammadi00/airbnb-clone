import { headers } from "next/headers";
import { eq } from "drizzle-orm";
//Global Imports
import { db } from "@/db";
import { auth } from "@/lib/auth";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/pageHeader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  accommodations,
  IAccommodation,
  IReservation,
  reservations,
} from "@/db/schema";
import { Button } from "@/components/ui/button";
import { MoreHorizontalIcon } from "lucide-react";

type IRow = {
  reservations: IReservation;
  accommodations: IAccommodation | null;
};

type IColumn = {
  name: string;
  id: string;
  render: (row: IRow, index: number) => React.ReactNode;
};

const columns: IColumn[] = [
  {
    name: "#",
    id: "id",
    render: (row, index) => (
      <TableCell className="text-right">{index + 1}</TableCell>
    ),
  },
  {
    name: "نام اقامتگاه",
    id: "accommodationId",
    render: (row) => <TableCell>{row.accommodations?.name ?? "-"}</TableCell>,
  },
  {
    name: "تاریخ ورود",
    id: "checkIn",
    render: (row) => <TableCell>{row.reservations.checkIn}</TableCell>,
  },
  {
    name: "تاریخ خروج",
    id: "checkOut",
    render: (row) => <TableCell>{row.reservations.checkOut}</TableCell>,
  },
  {
    name: "قیمت کل",
    id: "totalPrice",
    render: (row) => <TableCell>{row.reservations.totalPrice}</TableCell>,
  },
  {
    name: "عملیات",
    id: "actions",
    render: () => (
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="size-8">
                <MoreHorizontalIcon />
                <span className="sr-only">بازکردن منو</span>
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuItem>ویرایش</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">حذف</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    ),
  },
];

export default async function ReservationsPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user.id ?? "";

  const rows = await db
    .select()
    .from(reservations)
    .leftJoin(
      accommodations,
      eq(accommodations.id, reservations.accommodationId),
    )
    .where(eq(reservations.userId, userId));

  return (
    <Container>
      <PageHeader title="لیست رزروها" description="لیست رزروهای شما" />
      <Table className="mt-6">
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.id}>{column.name}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((i, index) => (
            <TableRow key={i.reservations.id}>
              {columns.map((column) => column.render(i, index))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
}
