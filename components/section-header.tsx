import Image from "next/image";
import React from "react";

type SectionHeaderProps = {
  headerTitle: string;
};

export default function SectionHeader({ headerTitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-10 flex items-center gap-3 text-md font-medium uppercase tracking-wider font-quicksand">
      <Image
        src="/purpose-icon.svg"
        alt="Our Purpose Icon"
        width={40}
        height={40}
        className="object-contain"
      />
      {headerTitle}
    </div>
  );
}
