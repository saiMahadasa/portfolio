"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { researchData, researchProfiles } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { FaBalanceScale, FaGithub, FaRegFileAlt, FaDatabase, FaInfoCircle, FaLinkedin } from "react-icons/fa";
import { SiGooglescholar, SiHuggingface, SiOrcid } from "react-icons/si";
import OpenReviewLogo from "./openreview-logo";

const profileLinks = [
  { label: "ORCID", href: researchProfiles.orcid, icon: <SiOrcid className="text-[#A6CE39]" /> },
  { label: "OpenReview", href: researchProfiles.openReview, icon: <OpenReviewLogo /> },
  { label: "Google Scholar", href: researchProfiles.googleScholar, icon: <SiGooglescholar className="text-[#4285F4]" /> },
  { label: "Hugging Face", href: researchProfiles.huggingFace, icon: <SiHuggingface className="text-[#FFB000]" /> },
  { label: "GitHub", href: researchProfiles.github, icon: <FaGithub className="text-gray-900 dark:text-white" /> },
  { label: "LinkedIn", href: researchProfiles.linkedin, icon: <FaLinkedin className="text-[#0A66C2]" /> },
];

export default function Research() {
  const { ref } = useSectionInView("Research", 0.5);
  const { benchmark, paper } = researchData;

  return (
    <section
      ref={ref}
      id="research"
      className="scroll-mt-28 mb-28 sm:mb-40 w-full max-w-4xl px-4"
    >
      <SectionHeading>Research</SectionHeading>

      <motion.article
        className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 shadow-lg"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-blue-600 to-indigo-700" />

        <div className="p-6 sm:p-8 pl-8 sm:pl-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md">
              <FaBalanceScale className="text-white text-lg" />
            </div>
            <span className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Benchmark · LLM evaluation
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold leading-snug text-gray-900 dark:text-white mb-3 font-mono">
            {benchmark.name}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300 mb-6">
            {benchmark.summary}
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <a
              href={benchmark.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-white px-4 py-2 text-sm font-semibold text-white dark:text-gray-900 shadow hover:-translate-y-0.5 hover:shadow-lg transition-all"
            >
              <FaGithub />
              Code on GitHub
            </a>
            <a
              href={benchmark.huggingFaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-100 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <SiHuggingface className="text-[#FFB000]" />
              Dataset on Hugging Face
            </a>
          </div>

          <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              <FaRegFileAlt />
              Paper
              <span className="normal-case tracking-normal">· {paper.label}</span>
            </div>
            <a
              href={paper.paperUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 dark:text-blue-300 hover:underline"
            >
              {paper.title}
            </a>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              {paper.authors} · {paper.status}
            </p>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300">
              {paper.keyFinding}
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              <a
                href={paper.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 dark:bg-white px-4 py-2 text-sm font-semibold text-white dark:text-gray-900 shadow hover:-translate-y-0.5 hover:shadow-lg transition-all"
              >
                <FaRegFileAlt />
                Paper (SSRN)
              </a>
              <a
                href={paper.dataUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-100 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <FaDatabase className="text-gray-500 dark:text-gray-400" />
                Code and data (Zenodo DOI)
              </a>
            </div>

            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              {paper.priorVersionNote}
            </p>
          </div>

          <p className="mt-5 flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
            <FaInfoCircle className="mt-0.5 flex-shrink-0" />
            This is research on how language models handle changing rules. It is not legal advice, and the
            benchmark items can go out of date.
          </p>
        </div>
      </motion.article>

      <motion.div
        className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 sm:mr-1">
          Research profiles
        </span>
        <div className="flex flex-wrap gap-2">
          {profileLinks.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3.5 py-1.5 text-sm font-medium text-gray-800 dark:text-gray-100 shadow-sm hover:-translate-y-0.5 hover:shadow-md hover:border-blue-300 transition-all"
            >
              {profile.icon}
              {profile.label}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
