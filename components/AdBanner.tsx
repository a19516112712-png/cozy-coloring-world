import Script from "next/script";

interface AdBannerProps {
  slot?: string;
  className?: string;
}

const ADSENSE_CLIENT = "ca-pub-6710458178434465";

// Google Auto Ads handles all ad injection automatically.
// This loads the script only where the page includes an eligible ad marker.
// Auto Ads placement and consent are configured externally; no CLS guarantee.
export default function AdBanner({ className = "" }: AdBannerProps) {
  return (
    <>
      <Script
        id="tiny-animal-worlds-adsense"
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <div className={className} />
    </>
  );
}
