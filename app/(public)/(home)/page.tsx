import type { Metadata } from "next";
import { pageMetadata } from "@/lib/public-site/seo";
import { HomeBody } from "@/components/public/HomeBody";
import { MenuProvider, StickyBar } from "@/components/public/SiteHeader";
import { HERO } from "@/lib/public-site/content";
import {getLivePublicJobs,publicJobsEnabled} from '@/lib/server/public-jobs/runtime';
import {toLiveJobDisplay} from '@/lib/jobs/live-display';

export const metadata: Metadata = pageMetadata({
  title: "Beeliv Hospitality - Hospitality Consulting, Training and Recruitment",
  description: HERO.body,
  path: "/",
  absoluteTitle: true,
});

// Featured jobs depend on today's date, so the page is rendered per request.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Featured = the 4 newest open jobs (newest posted first). A new job pushes the oldest of the 4 off.
  let jobs:Parameters<typeof HomeBody>[0]['jobs']=[],jobsUnavailable=false;
  if(publicJobsEnabled()){
    try{const result=await getLivePublicJobs({featured:true,limit:4});jobs=result.items.map(job=>toLiveJobDisplay(job,result.asOf));}catch{jobsUnavailable=true;}
  }
  return (
    <MenuProvider>
      <StickyBar sentinelId="ps-hero-end" />
      <HomeBody jobs={jobs} jobsUnavailable={jobsUnavailable} />
    </MenuProvider>
  );
}
