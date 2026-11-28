import Image from "next/image";

export default function OpenReviewLogo({ size = 16 }: { size?: number }) {
  return (
    <Image
      src="/openreview-logo.png"
      alt=""
      aria-hidden
      width={size}
      height={size}
      className="rounded-[3px] flex-shrink-0"
      unoptimized
    />
  );
}
