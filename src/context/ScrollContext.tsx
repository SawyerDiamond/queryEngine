import { createContext, useContext, type RefObject } from "react";

interface ScrollContextType {
  scrollRef: RefObject<HTMLDivElement | null>;
}

export const ScrollContext = createContext<ScrollContextType>({
  scrollRef: { current: null },
});

export const useScrollContext = () => useContext(ScrollContext);
