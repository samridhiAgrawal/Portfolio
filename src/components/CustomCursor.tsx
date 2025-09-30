import React, { useEffect, useState } from "react";
import { useCursor } from "../contexts/CursorContext";

const CustomCursor: React.FC = () => {
  const { cursorPosition, isHovering } = useCursor();
  const [isVisible, setIsVisible] = useState(true);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  useEffect(() => {
    // Show cursor immediately
    setIsVisible(true);
  }, []);

  // Hide cursor when mouse leaves the window
  useEffect(() => {
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  // Detect interactive elements
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.matches(
        'button, a, [role="button"], input, textarea, select, [tabindex]'
      );
      setIsHoveringInteractive(isInteractive);
    };

    const handleMouseOut = () => {
      setIsHoveringInteractive(false);
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);

  const isHoveringAny = isHovering || isHoveringInteractive;

  // Debug logging
  console.log("Cursor position:", cursorPosition, "Visible:", isVisible);

  return (
    <div
      style={{
        position: "fixed",
        left: cursorPosition.x,
        top: cursorPosition.y,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      {/* Outer circle */}
      <div
        style={{
          position: "relative",
          width: isHoveringInteractive ? "60px" : "40px",
          height: isHoveringInteractive ? "60px" : "40px",
          border: `2px solid ${
            isHoveringInteractive
              ? "rgba(223, 182, 109, 0.9)"
              : "rgba(223, 182, 109, 0.6)"
          }`,
          background: isHoveringInteractive
            ? "rgba(223, 182, 109, 0.2)"
            : "rgba(223, 182, 109, 0.1)",
          borderRadius: "50%",
          backdropFilter: "blur(2px)",
          transition: "all 0.2s ease-out",
        }}
      >
        {/* Inner dot - positioned absolutely within the circle */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: isHoveringInteractive ? "12px" : "8px",
            height: isHoveringInteractive ? "12px" : "8px",
            transform: "translate(-50%, -50%)",
            background: isHoveringInteractive ? "#c9a96e" : "#dfb66d",
            borderRadius: "50%",
            boxShadow: isHoveringInteractive
              ? "0 0 15px rgba(223, 182, 109, 0.8)"
              : "0 0 10px rgba(223, 182, 109, 0.5)",
            transition: "all 0.1s ease-out",
          }}
        />
      </div>
    </div>
  );
};

export default CustomCursor;
