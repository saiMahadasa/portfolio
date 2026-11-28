import Header from "@/components/header";
import "./globals.css";
import { Inter } from "next/font/google";
import ActiveSectionContextProvider from "@/context/active-section-context";
import Footer from "@/components/footer";
import { Toaster } from "react-hot-toast";
import Chatbot from "@/components/chatbot";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Sai Subrahmanyam Mahadasa | Senior AI Engineer, Agentic AI and LLM Evaluation",
  description:
    "Senior AI Engineer building agentic AI systems and LLM evaluation, with 6 years of full-stack and AI experience. Domain focus: People and HR tech, and AI for rule-based areas like U.S. immigration. Works with Claude, LangGraph, MCP, RAG, FastAPI, and AWS Bedrock.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body
        className={`${inter.className} bg-gray-50 text-gray-950 relative dark:bg-gray-900 dark:text-gray-50 dark:text-opacity-90`}
      >
        <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
        <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div>

        <ActiveSectionContextProvider>
          <Header />
          {children}
          <Footer />

          <Toaster position="top-left" />
          <Chatbot />
        </ActiveSectionContextProvider>
      </body>
    </html>
  );
}
