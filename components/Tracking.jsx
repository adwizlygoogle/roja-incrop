"use client";

import Script from "next/script";
import { useEffect } from "react";
import { ADS_ID, captureAttribution } from "@/lib/tracking";


/** Loads the Google Ads tag on every page and stores gclid / UTM params. */
export default function Tracking() {
  useEffect(() => {
    captureAttribution();
  }, []);

  if (!ADS_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ADS_ID}', { allow_enhanced_conversions: true });`}
      </Script>
    </>
  );
}
