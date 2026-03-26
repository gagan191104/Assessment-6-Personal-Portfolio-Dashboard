import React, { useState, useEffect } from "react";

function withAnimation(WrappedComponent) {
  return function AnimatedComponent(props) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 100);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.6s ease",
        }}
      >
        <WrappedComponent {...props} />
      </div>
    );
  };
}

export default withAnimation;
