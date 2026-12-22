import type { Metadata } from "next";
import { HomeBody } from "@/components/public/HomeBody";
import { MenuProvider, StickyBar } from "@/components/public/SiteHeader";
import { HERO } from "@/lib/public-site/content";
import {getLivePublicJobs,publicJobsEnabled} from '@/lib/server/public-jobs/runtime';
import {toLiveJobDisplay} from '@/lib/jobs/live-display';
import {weeklyFeatured} from '@/lib/jobs/rotation';

export const metadata: Metadata = {
  title: { absolute: "Beeliv Hospitality" },
  description: HERO.body,
};

// Featured jobs depend on today's date, so the page is rendered per request.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Featured = 4 open jobs: anything posted this week first, the rest rotate weekly (lib/jobs/rotation.ts).
  let jobs:Parameters<typeof HomeBody>[0]['jobs']=[],jobsUnavailable=false;
  if(publicJobsEnabled()){
    try{const result=await getLivePublicJobs({featured:true,limit:50});jobs=weeklyFeatured(result.items,result.asOf,4).map(job=>toLiveJobDisplay(job,result.asOf));}catch{jobsUnavailable=true;}
  }
  return (
    <MenuProvider>
      <StickyBar sentinelId="ps-hero-end" />
      <HomeBody jobs={jobs} jobsUnavailable={jobsUnavailable} />
    </MenuProvider>
  );
}
