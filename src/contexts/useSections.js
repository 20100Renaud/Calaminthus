import { useContext } from "react";
import SectionContext from "./SectionContext";

export function useSections() {
  const context = useContext(SectionContext);

  if (!context) {
    throw new Error("useSections doit être utilisé dans un SectionProvider");
  }

  return context;
}
