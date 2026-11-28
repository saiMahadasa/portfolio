"use client";

import Image from "next/image";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin, BsGithub } from "react-icons/bs";
import { HiDownload, HiOutlineMail } from "react-icons/hi";
import { FaAws } from "react-icons/fa";
import { SiClaude, SiLanggraph, SiLangchain, SiModelcontextprotocol, SiHuggingface, SiOrcid } from "react-icons/si";
import { useSectionInView } from "@/lib/hooks";
import { orcidUrl } from "@/lib/data";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900 py-8 sm:py-0 sm:pt-16 lg:pt-20"
      style={{ marginTop: 0, marginBottom: 0, paddingBottom: 0 }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center pt-0">
        <div className="grid lg:grid-cols-2 gap-8 items-center w-full">
          
          <motion.div
            className="space-y-4 sm:space-y-6 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-2 sm:space-y-3">
              <motion.h1
                className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-300 dark:to-white bg-clip-text text-transparent">
                  Hi, I'm
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Sai Subrahmanyam
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Mahadasa
                </span>
              </motion.h1>

              <motion.div
                className="space-y-1.5 max-w-2xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold leading-snug text-gray-800 dark:text-gray-100">
                  Senior AI Engineer building agentic AI systems and LLM evaluation.
                </h2>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Domain focus:</span> People and HR tech,
                  and AI for rule-based areas like U.S. immigration.
                </p>
              </motion.div>

              <motion.div
                className="flex justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 dark:border-blue-800 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm px-3 py-1 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                  </span>
                  Currently at CoreWeave · Manhattan, NY
                </span>
              </motion.div>
      </div>

            <motion.div
              className="space-y-3 sm:space-y-4"
              initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                6 years of full-stack and AI experience, now building{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200">multi-agent systems</span> for enterprise HR and
                financial services. I design agentic pipelines in Python that combine RAG retrieval, LLM reasoning, and MCP tool
                calling, using{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200">Claude, LangGraph, FastAPI, and AWS Bedrock</span>,
                with human approval and guardrails built in where decisions matter.
              </p>

              <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                I ship the full product around the agents, from{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200">secure APIs and React interfaces</span> to{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200">Kubernetes deployments on AWS</span>, and work
                directly with business teams to get it adopted.
              </p>
            </motion.div>

      <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
      >
        <Link
          href="#contact"
                className="group relative inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden text-sm sm:text-base"
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}
        >
                <span className="relative z-10 flex items-center gap-2">
                  Get In Touch
                  <BsArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Link>

        <a
                className="group inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-900 dark:text-white font-semibold rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-sm sm:text-base"
          href="/CV.pdf"
          download
        >
                <HiDownload className="mr-2 transition-transform group-hover:translate-y-1" />
                Download CV
              </a>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <a
                className="group p-2 sm:p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          href="https://www.linkedin.com/in/sai-subrahmanyam-mahadasa/"
          target="_blank"
                rel="noopener noreferrer"
        >
                <BsLinkedin className="text-lg sm:text-xl text-blue-600 group-hover:scale-110 transition-transform" />
        </a>
        <a
                className="group p-2 sm:p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
          href="https://github.com/saiMahadasa"
          target="_blank"
                rel="noopener noreferrer"
              >
                <BsGithub className="text-lg sm:text-xl text-gray-900 dark:text-white group-hover:scale-110 transition-transform" />
              </a>
              <a
                className="group p-2 sm:p-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                href={orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ORCID"
              >
                <SiOrcid className="text-lg sm:text-xl text-[#A6CE39] group-hover:scale-110 transition-transform" />
              </a>
              <a
                className="group inline-flex items-center gap-2 px-3 sm:px-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-sm font-medium text-gray-800 dark:text-gray-100"
                href="mailto:saimahadasa1999@gmail.com"
              >
                <HiOutlineMail className="text-lg sm:text-xl text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span className="break-all">saimahadasa1999@gmail.com</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end order-first lg:order-last"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full p-1">
                    <div className="w-full h-full bg-white dark:bg-gray-900 rounded-full p-2">
                      <Image
                        src="/sai.jpg"
                        alt="Sai Subrahmanyam Mahadasa"
                        fill
                        className="rounded-full object-cover object-[center_22%]"
                        unoptimized
                        priority
                      />
                    </div>
                  </div>
                  
                  <div className="absolute -top-6 sm:-top-8 md:-top-12 -right-6 sm:-right-8 md:-right-12 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-r from-[#D97757] to-[#C15F3C] rounded-full flex items-center justify-center shadow-lg">
                    <SiClaude className="text-white text-xs sm:text-sm md:text-xl" title="Claude" />
                  </div>

                  <div className="absolute -bottom-6 sm:-bottom-8 md:-bottom-12 -left-6 sm:-left-8 md:-left-12 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-r from-indigo-600 to-purple-700 rounded-full flex items-center justify-center shadow-lg">
                    <SiLanggraph className="text-white text-xs sm:text-sm md:text-xl" title="LangGraph" />
                  </div>

                  <div className="absolute top-1/2 -right-8 sm:-right-12 md:-right-16 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-gray-700 to-gray-800 rounded-full flex items-center justify-center shadow-lg">
                    <SiModelcontextprotocol className="text-white text-xs sm:text-sm md:text-lg" title="MCP" />
                  </div>

                  <div className="absolute top-1/2 -left-8 sm:-left-12 md:-left-16 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                    <SiLangchain className="text-white text-xs sm:text-sm md:text-lg" title="LangChain" />
                  </div>

                  <div className="absolute -top-4 sm:-top-6 md:-top-8 -left-4 sm:-left-6 md:-left-8 w-8 h-8 sm:w-11 sm:h-11 md:w-14 md:h-14 bg-gradient-to-r from-indigo-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg">
                    <SiHuggingface className="text-white text-xs sm:text-sm md:text-lg" title="Hugging Face" />
                  </div>

                  <div className="absolute -bottom-4 sm:-bottom-6 md:-bottom-8 -right-4 sm:-right-6 md:-right-8 w-8 h-8 sm:w-11 sm:h-11 md:w-14 md:h-14 bg-gradient-to-r from-gray-700 to-indigo-800 rounded-full flex items-center justify-center shadow-lg">
                    <FaAws className="text-white text-xs sm:text-sm md:text-lg" title="AWS Bedrock" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hidden sm:block absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
