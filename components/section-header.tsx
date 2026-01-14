import Image from "next/image";
import React from "react";

type SectionHeaderProps = {
  headerTitle: string;
  imageSrc?: string;
  font?: string;
};

export default function SectionHeader({ headerTitle, imageSrc = "/purpose-icon.svg", font = "quicksand" }: SectionHeaderProps) {
  return (
    <div className={`mb-10 flex items-center gap-3 text-md font-medium uppercase tracking-wider font-${font}`}>
      <Image src={imageSrc} alt="icon" width={40} height={40} className="object-contain w-10 h-10" />
      {headerTitle}
    </div>
  );
}