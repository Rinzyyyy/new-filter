import { useEffect, useState } from "react";

export default function useDetectMediaDevice(mobileBreakpoint?: number) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    setIsMobile(window.innerWidth < (mobileBreakpoint || 640));

    const handleResize = () => {
      setIsMobile(window.innerWidth < (mobileBreakpoint || 640));
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileBreakpoint]);

  return {
    isMobile,
  };
}
