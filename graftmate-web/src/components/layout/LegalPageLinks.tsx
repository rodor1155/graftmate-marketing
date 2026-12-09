import Link from "next/link";

export function LegalPageLinks() {
  return (
    <p className="text-sm text-muted-dim">
      <Link href="/terms" className="text-secondary hover:underline">
        Terms &amp; Conditions
      </Link>{" "}
      &middot;{" "}
      <Link href="/privacy" className="text-secondary hover:underline">
        Privacy Policy
      </Link>{" "}
      &middot;{" "}
      <Link href="/dpa" className="text-secondary hover:underline">
        Data Processing Addendum
      </Link>{" "}
      &middot;{" "}
      <Link href="/" className="text-secondary hover:underline">
        Back to GraftMate
      </Link>
    </p>
  );
}