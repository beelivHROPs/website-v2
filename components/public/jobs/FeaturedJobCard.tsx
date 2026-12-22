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
import { cardState, type JobCardData } from "@/lib/jobs/card";
import { STATE_CHIP } from "@/lib/jobs/status";

/** Approved job photo card (Talent DK_AJobs, the Applicant "Jobs for you" card): photo with status, bookmark and title; pay; type · department and "View role". */
export function FeaturedJobCard({ job }: { job: JobCardData }) {
  const saved = useGuestSavedJobs().includes(job.id);
  const href = `/jobs/${job.id}`;
  const st = cardState(job);
  const status = st === "open" ? { label: "Open", dot: "bg-[#16a34a]" } : st === "closing-soon" ? { label: "Closes soon", dot: "bg-[#d97706]" } : { label: STATE_CHIP[st], dot: "bg-[#9a94a3]" };
  const [amount, per] = (job.pay ?? "").split(/\s*\/\s*/);
  return (
    <article className="jc-public group relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_1px_2px_rgba(28,18,40,.05),0_14px_30px_-18px_rgba(28,18,40,.3)] transition-shadow hover:shadow-[0_1px_2px_rgba(28,18,40,.06),0_20px_38px_-18px_rgba(28,18,40,.38)]">
      <Link href={href} className="relative block h-[178px] overflow-hidden bg-[#F6EEF9]" aria-label={`${job.role} at ${job.company}`}>
        <JobCover image={job.image} department={job.department} className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.03]" />
        <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,10,30,0)_35%,rgba(20,10,30,.78))]" />
        <span className="absolute top-3.5 left-3.5 inline-flex h-7 items-center gap-1.5 rounded-full bg-white px-2.5 text-[12.5px] font-extrabold text-(--ink)">
          <span className={`size-[7px] rounded-full ${status.dot}`} aria-hidden="true" />
          {status.label}
        </span>
        <span className="absolute inset-x-4 bottom-3 text-white">
          <b className="ps-serif block truncate !text-[25px] leading-[1.1] font-semibold">{job.role}</b>
          <span className="block truncate text-[13px] text-white/85">
            {job.company}
            {job.location ? ` · ${job.location}` : ""}
          </span>
        </span>
      </Link>
      <button
        type="button"
        onClick={() => toggleGuestSavedJob(job.id)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${job.role} from saved jobs` : `Save ${job.role}`}
        title={saved ? "Saved on this device" : "Save role"}
        className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border-0 bg-white text-(--beeliv-purple) shadow-[0_2px_8px_rgba(0,0,0,.15)]"
      >
        <Bookmark className="size-[18px]" strokeWidth={1.7} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      </button>
      <div className="flex grow flex-col px-4 pt-3 pb-3.5">
        <p className="flex items-baseline justify-between gap-2 border-b border-[#ece6ef] pb-3">
          {amount ? <b className="text-[16px] text-(--ink) tabular-nums">{amount}</b> : <span className="text-[14px] text-(--muted-text)">Pay discussed at interview</span>}
          {per ? <span className="text-[13px] text-(--muted-text)">/ {per}</span> : null}
        </p>
        <p className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="truncate text-[13px] text-(--muted-text)">{[job.employmentType, job.department].filter(Boolean).join(" · ")}</span>
          <Link href={href} className="shrink-0 text-[14px] font-extrabold whitespace-nowrap text-(--beeliv-purple)" aria-label={`View role: ${job.role} at ${job.company}`}>
            View role →
          </Link>
        </p>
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
