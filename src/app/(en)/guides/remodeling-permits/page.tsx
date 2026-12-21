import { PermitsGuidePage, permitsGuideMetadata } from "@/views/guide";

export const metadata = permitsGuideMetadata("en");

export default function Page() {
  return <PermitsGuidePage locale="en" />;
}
