interface AdBannerProps {
  slot?: string;
  className?: string;
}

// Google AdSense Auto Ads script is loaded once in app/layout.tsx <head>.
// Keep AdBanner as a clean no-op placeholder so pages never duplicate the script
// or render empty blank boxes while Auto Ads manages placement.
export default function AdBanner(props: AdBannerProps) {
  void props;
  return null;
}
