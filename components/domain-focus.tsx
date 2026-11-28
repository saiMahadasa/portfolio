"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { FaUsers, FaBalanceScale } from "react-icons/fa";

const areas = [
  {
    icon: FaUsers,
    title: "People and HR tech",
    lines: [
      "At CoreWeave I build AI agents for People teams, covering new hire onboarding, recruiting workflows, and employee growth.",
      "Before that, I shipped LLM assistants that answer employee benefits and leave questions from company policy text.",
    ],
  },
  {
    icon: FaBalanceScale,
    title: "AI for rule-based areas",
    lines: [
      "One example is visa-rules-bench, my benchmark that checks whether language models give the U.S. visa rule that is actually in force after the rules change.",
    ],
    link: { label: "See the research", href: "#research" },
  },
];

export default function DomainFocus() {
  return (
    <section id="domain-focus" className="scroll-mt-28 mb-28 sm:mb-40 w-full max-w-4xl px-4">
      <SectionHeading>Domain focus</SectionHeading>

      <div className="grid gap-5 md:grid-cols-2">
        {areas.map((area, index) => (
          <motion.div
            key={area.title}
            className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 shadow-lg p-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-md">
                <area.icon className="text-white text-lg" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">{area.title}</h3>
            </div>
            <div className="space-y-2 text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300">
              {area.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            {area.link && (
              <a
                href={area.link.href}
                className="mt-4 inline-block text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline"
              >
                {area.link.label} →
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
