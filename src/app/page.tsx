import React from "react";
import { getDatabase } from "@/lib/db";
import LandingPageView from "@/components/LandingPageView";

export const dynamic = "force-dynamic";

// Server Component with fresh database read
export default function HomePage() {
  const db = getDatabase();

  return <LandingPageView db={db} />;
}
