import { useEffect } from "react";
import { SITE } from "../data/site";

export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | Gift Packages in Bayswater, Far Rockaway and the Five Towns`;
  }, [title]);
}
