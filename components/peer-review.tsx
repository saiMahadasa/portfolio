"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { peerReviewData, openReviewUrl } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { FaClipboardCheck, FaUsers, FaExternalLinkAlt, FaCheckCircle } from "react-icons/fa";
import OpenReviewLogo from "./openreview-logo";

const conferenceStyles = [
  { header: "from-blue-600 to-indigo-700", dot: "bg-blue-500", icon: FaClipboardCheck },
  { header: "from-indigo-600 to-purple-700", dot: "bg-purple-500", icon: FaUsers },
];

export default function PeerReview() {
  const { ref } = useSectionInView("Peer Review", 0.5);
  const totalRoles = peerReviewData.reduce((n, group) => n + group.venues.length, 0);

  return (
    <section
      ref={ref}
      id="peer-review"
      className="scroll-mt-28 mb-28 sm:mb-40 w-full max-w-4xl px-4"
    >
      <SectionHeading>Peer Review</SectionHeading>

      <motion.div
        className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-300"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <span>
          <span className="text-xl font-bold text-gray-900 dark:text-white">{totalRoles}</span>{" "}
          {totalRoles === 1 ? "review role" : "review roles"}
        </span>
        <span className="hidden sm:inline h-4 w-px bg-gray-300 dark:bg-gray-600" />
        <span>
          <span className="text-xl font-bold text-gray-900 dark:text-white">{peerReviewData.length}</span>{" "}
          {peerReviewData.length === 1 ? "conference" : "conferences"}
        </span>
        <span className="hidden sm:inline h-4 w-px bg-gray-300 dark:bg-gray-600" />
        <span>{peerReviewData.map((group) => group.conference).join(" · ")}</span>
      </motion.div>

      <div className={`grid gap-5 ${peerReviewData.length > 1 ? "md:grid-cols-2" : ""}`}>
        {peerReviewData.map((group, index) => {
          const style = conferenceStyles[index % conferenceStyles.length];
          const Icon = style.icon;

          return (
            <motion.div
              key={group.conference}
              className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className={`relative bg-gradient-to-r ${style.header} px-6 py-5 text-white`}>
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10" />
                <div className="relative flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                    <Icon className="text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-tight">{group.conference}</h3>
                    <p className="text-xs text-white/80">{group.conferenceName}</p>
                  </div>
                </div>
                <span className="relative mt-4 inline-block rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold">
                  {group.role}
                </span>
              </div>

              <ul className="space-y-2.5 px-6 py-5">
                {group.venues.map((venue) => (
                  <li key={venue} className="flex items-center gap-3 text-sm sm:text-base text-gray-800 dark:text-gray-200">
                    <FaCheckCircle className="flex-shrink-0 text-green-500" />
                    {venue}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="mt-6 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <a
          href={openReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-100 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
        >
          <OpenReviewLogo size={18} />
          View on OpenReview
          <FaExternalLinkAlt className="text-xs text-gray-400" />
        </a>
      </motion.div>
    </section>
  );
}
