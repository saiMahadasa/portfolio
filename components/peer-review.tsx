"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { peerReviewData, openReviewUrl } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { FaClipboardCheck, FaExternalLinkAlt } from "react-icons/fa";

export default function PeerReview() {
  const { ref } = useSectionInView("Peer Review", 0.5);

  return (
    <section
      ref={ref}
      id="peer-review"
      className="scroll-mt-28 mb-28 sm:mb-40 w-full max-w-4xl px-4"
    >
      <SectionHeading>Peer Review</SectionHeading>

      <motion.div
        className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 shadow-lg p-6 sm:p-8"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <ul className="divide-y divide-gray-100 dark:divide-gray-700">
          {peerReviewData.map((item) => (
            <li key={item.venue} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <FaClipboardCheck className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
              <span className="text-sm sm:text-base text-gray-800 dark:text-gray-200">
                <span className="font-semibold">{item.role}</span>, {item.venue}
              </span>
            </li>
          ))}
        </ul>

        <a
          href={openReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-100 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all"
        >
          OpenReview profile
          <FaExternalLinkAlt className="text-xs" />
        </a>
      </motion.div>
    </section>
  );
}
