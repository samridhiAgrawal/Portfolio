import { createContext, useContext, useEffect, useState } from "react";

interface CursorPosition {
  x: number;
  y: number;
}

interface CursorContextType {
  cursorPosition: CursorPosition;
  setHovering: (hovering: boolean) => void;
  isHovering: boolean;
}

const CursorContext = createContext<CursorContextType | undefined>(undefined);

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (context === undefined) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
};

interface CursorProviderProps {
  children: React.ReactNode;
}

export const CursorProvider: React.FC<CursorProviderProps> = ({ children }) => {
  const [cursorPosition, setCursorPosition] = useState<CursorPosition>({
    x: 0,
    y: 0,
  });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateCursorPosition = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", updateCursorPosition);

    return () => {
      window.removeEventListener("mousemove", updateCursorPosition);
    };
  }, []);

  const setHovering = (hovering: boolean) => {
    setIsHovering(hovering);
  };

  return (
    <CursorContext.Provider value={{ cursorPosition, setHovering, isHovering }}>
      {children}
    </CursorContext.Provider>
  );
};
