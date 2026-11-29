import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";
import { formatCode, isValidCode, normalizeCode } from "@/lib/tableCode";

export const metadata: Metadata = { title: "Join a table · Jigjam" };

export default async function TablePage({ params }: { params: Promise<{ code: string }> }) {
  const code = normalizeCode((await params).code);
  if (!isValidCode(code)) {
    return <Placeholder title="No table with that code" body="Check the link? Codes look like PQ4-82X." />;
  }
  return (
    <Placeholder
      title="Tables open soon"
      body={`This is where you'll join table ${formatCode(code)}. The game is still being built.`}
    />
  );
}
