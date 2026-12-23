import { useEffect, useState } from "react";

const BUILD_DATE = new Date(typeof __BUILD_DATE__ !== "undefined" ? __BUILD_DATE__ : Date.now());

/**
 * "Now" that is hydration-safe: starts at the build time (what the prerendered
 * HTML shows), then switches to the visitor's clock once mounted.
 */
const useClientDate = () => {
  const [date, setDate] = useState(BUILD_DATE);
  useEffect(() => setDate(new Date()), []);
  return date;
};

export default useClientDate;
