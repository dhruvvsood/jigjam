import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = { title: "Start a table · Jigjam" };

export default function NewTablePage() {
  return (
    <Placeholder
      title="Table creation is coming soon"
      body="Soon you'll pick a photo, choose your pieces and get a link for your friends right here."
    />
  );
}
