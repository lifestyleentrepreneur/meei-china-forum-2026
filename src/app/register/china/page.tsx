import { redirect } from "next/navigation";

// /register/china was the $200 In-China Pass page (3 December 2026). Since
// 4 December 2026 the site shows no prices: people living in China register on
// /register as local delegates, and the team emails the price. This keeps the
// links already shared working.
export default function ChinaPassPage() {
  redirect("/register?delegate=local");
}
