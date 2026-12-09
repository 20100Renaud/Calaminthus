import { createContext, useContext, useState } from "react";

const SectionContext = createContext(null);

export function SectionProvider({ children }) {
  const [sections, setSections] = useState([]);

  return (
    <SectionContext.Provider value={{ sections, setSections }}>
      {children}
    </SectionContext.Provider>
  );
}

export function useSections() {
  const context = useContext(SectionContext);

  if (!context) {
    throw new Error("useSections doit être utilisé dans un SectionProvider");
  }

  return context;
}
