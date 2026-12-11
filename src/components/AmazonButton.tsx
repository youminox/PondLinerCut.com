"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "btn btn-amber shine text-xs sm:text-sm",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      data-magnetic
      className={className}
    >
      <span>{label}</span>
      <span className="text-[11px] opacity-80">({region === "ES" ? "Amazon.es" : "Amazon.com"}) ↗</span>
    </a>
  );
}
