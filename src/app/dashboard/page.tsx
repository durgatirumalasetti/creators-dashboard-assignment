import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";

/* Home has no design yet — land creators on Bookings. */
export default function DashboardPage() {
  redirect(ROUTES.bookings);
}
