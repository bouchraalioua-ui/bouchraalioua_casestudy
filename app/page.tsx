import Script from "next/script";
import { markup } from "@/content/markup";

// The page is plain markup plus one browser script (public/site.js).
// Numbers and wording come from Vercel_FY2027_Final_Submission.xlsx.
export default function Page() {
  return (
    <>
      <div id="site" dangerouslySetInnerHTML={{ __html: markup }} />
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
