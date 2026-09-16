import { useEffect, useState } from "react";

export default function useMediaQuery(query: string) {
  const [isMatch, setIsMatch] = useState(false);

  useEffect(() => {
    const media = window?.matchMedia(query);
    setIsMatch(media.matches);
    const handleChange = (e: any) => setIsMatch(e.matches);
    media?.addEventListener("change", handleChange);
    return () => media?.removeEventListener("change", handleChange);
  }, []);

  return isMatch;
}
