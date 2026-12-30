import type { Metadata } from "next";
import { RequestSent } from "@/components/public/request/RequestSent";

// A thank-you screen: kept out of search results (and out of the sitemap).
export const metadata: Metadata = { title: "Request received", robots: { index: false, follow: true } };

export default function RequestSentPage() {
  return <RequestSent />;
}
