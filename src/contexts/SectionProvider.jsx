import { useState } from "react";
import SectionContext from "./SectionContext";

export function SectionProvider({ children }) {
  const [sections, setSections] = useState([]);

  return (
    <SectionContext.Provider value={{ sections, setSections }}>
      {children}
    </SectionContext.Provider>
  );
}
