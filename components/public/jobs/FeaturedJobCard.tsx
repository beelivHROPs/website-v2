"use client";

/**
 * Home "Featured opportunities" card, desktop (Home-Desktop-2.dc.html, section 07): photo on top with the
 * bookmark, then title, company, location + type chips and "View Role". The photo is the job's own photo, or the
 * department illustration the job cards already use when the job has none. The bookmark is the same guest
 * save as the other public job cards (lib/jobs/guest-saved.ts).
 */
import Link from "next/link";
import { Bookmark } from "@/components/applicant/icons";
import { JobCover } from "@/components/applicant/primitives";
import { toggleGuestSavedJob, useGuestSavedJobs } from "@/lib/jobs/guest-saved";
import type { JobCardData } from "@/lib/jobs/card";

const PIN = "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z";
const CLOCK = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2";

function Chip({ d, children }: { d: string; children: string }) {
  return (
    <span className="ps-chip inline-flex items-center gap-1 !px-2.5 !py-1 !text-[12px]">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#686672" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
      {children}
    </span>
  );
}

export function FeaturedJobCard({ job }: { job: JobCardData }) {
  const saved = useGuestSavedJobs().includes(job.id);
  const href = `/jobs/${job.id}`;
  return (
    <article className="ps-cd jc-public flex h-full flex-col overflow-hidden">
      <div className="relative h-[150px] overflow-hidden bg-[rgba(236,234,242,.6)]">
        <JobCover image={job.image} department={job.department} className="absolute inset-0 size-full" />
        <button
          type="button"
          onClick={() => toggleGuestSavedJob(job.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${job.role} from saved jobs` : `Save ${job.role}`}
          title={saved ? "Saved on this device" : "Save role"}
          className={`absolute top-2.5 right-2.5 flex size-9 items-center justify-center rounded-[10px] border-0 bg-white/90 transition-colors hover:bg-white ${saved ? "text-(--beeliv-purple)" : "text-(--ink)"}`}
        >
          <Bookmark className="size-[18px]" strokeWidth={1.7} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
      <div className="flex grow flex-col gap-2 px-[18px] pt-[18px] pb-5">
        <Link href={href} className="text-[18px] leading-tight font-bold text-(--ink) hover:text-(--beeliv-purple)">
          {job.role}
        </Link>
        <span className="text-[14px] text-(--muted-text)">{job.company}</span>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {job.location ? <Chip d={PIN}>{job.location}</Chip> : null}
          {job.employmentType ? <Chip d={CLOCK}>{job.employmentType}</Chip> : null}
        </div>
        <Link href={href} className="ps-ln mt-auto self-start pt-2.5 text-[15px] font-bold" aria-label={`View role: ${job.role} at ${job.company}`}>
          View Role →
        </Link>
      </div>
    </article>
  );
}

/**
 * Home "Featured opportunities" card, phones: the Talent phone job card (PT_Jobs sheet). Photo on the left, title,
 * company and location, the bookmark, then pay / type / shift chips and a "Posted · Closes" footer with "View role".
 */
export function PhoneFeaturedJobCard({ job }: { job: JobCardData }) {
  const saved = useGuestSavedJobs().includes(job.id);
  const href = `/jobs/${job.id}`;
  const chip = "inline-flex h-[26px] items-center rounded-[13px] px-2.5 text-[12.5px]";
  return (
    <article className="jc-public relative flex h-full flex-col gap-3 rounded-[20px] bg-white p-3.5 text-[#1f1a20] shadow-[0_1px_2px_rgba(28,18,40,.05),0_12px_26px_-14px_rgba(28,18,40,.2)]">
      <div className="flex items-start gap-3.5">
        <span className="block size-[76px] shrink-0 overflow-hidden rounded-2xl">
          <JobCover image={job.image} department={job.department} className="size-full" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <Link href={href} className="text-[16.5px] leading-[1.25] font-bold text-[#1f1a20] after:absolute after:inset-0 after:content-['']">
            {job.role}
          </Link>
          <span className="truncate text-[13.5px] text-[#625a64]">{job.company}</span>
          {job.location ? (
            <span className="flex items-center gap-1 text-[13px] text-[#625a64]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" />
                <circle cx="12" cy="11" r="2" />
              </svg>
              <span className="truncate">{job.location}</span>
            </span>
          ) : null}
        </span>
        <button
          type="button"
          onClick={() => toggleGuestSavedJob(job.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${job.role} from saved jobs` : `Save ${job.role}`}
          className="relative z-10 -mt-2 -mr-2 flex size-10 shrink-0 items-center justify-center border-0 bg-transparent text-[#5b087b]"
        >
          <Bookmark className="size-5" strokeWidth={1.8} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {job.pay ? <span className={`${chip} bg-[#f6eefa] font-extrabold text-[#5b087b]`}>{job.pay}</span> : null}
        {job.employmentType ? <span className={`${chip} bg-[#f3eff4] font-semibold text-[#4a434c]`}>{job.employmentType}</span> : null}
        {job.shift ? <span className={`${chip} bg-[#f3eff4] font-semibold text-[#4a434c]`}>{job.shift}</span> : null}
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#f0ebf1] pt-2.5 text-[12.5px] text-[#7a7280]">
        <span className="truncate">{[job.postedLabel, job.closes].filter(Boolean).join(" · ")}</span>
        <b className="shrink-0 text-[#5b087b]">View role</b>
      </div>
    </article>
  );
}
