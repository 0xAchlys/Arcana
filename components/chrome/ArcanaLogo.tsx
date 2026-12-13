import React from "react";

export interface ArcanaLogoProps {
  size?: number;
  className?: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function ArcanaLogo({ size = 24, className = "w-6 h-6" }: ArcanaLogoProps) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${basePath}/logo.png`}
        alt="Arcana"
        width={size}
        height={size}
        className={`hidden dark:block object-contain ${className}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${basePath}/logo-light.png`}
        alt="Arcana"
        width={size}
        height={size}
        className={`block dark:hidden object-contain ${className}`}
      />
    </>
  );
}
