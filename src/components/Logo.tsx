interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "dark" | "light";
}

export function Logo({ className = "", size = "md", variant = "dark" }: LogoProps) {
  const sizes = {
    sm: { width: 120, ams: 28, auto: 18 },
    md: { width: 160, ams: 38, auto: 24 },
    lg: { width: 220, ams: 52, auto: 32 },
    xl: { width: 280, ams: 66, auto: 42 },
  };

  const { width, ams, auto } = sizes[size];
  const textColor = variant === "dark" ? "#0F172A" : "#FFFFFF";

  return (
    <svg
      viewBox="0 0 220 70"
      width={width}
      className={className}
      aria-label="AMS AUTO"
      role="img"
    >
      {/* Top wing left */}
      <path
        d="M10 22 L55 22 L50 16 L15 16 Z"
        fill="#E30613"
      />
      <path
        d="M15 26 L50 26 L48 30 L17 30 Z"
        fill="#0084A8"
      />
      
      {/* AMS Text */}
      <text
        x="60"
        y="38"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize={ams}
        fontWeight="900"
        fill={textColor}
        letterSpacing="-1"
      >
        AMS
      </text>
      
      {/* Top wing right */}
      <path
        d="M165 22 L210 22 L205 16 L170 16 Z"
        fill="#E30613"
      />
      <path
        d="M170 26 L205 26 L203 30 L172 30 Z"
        fill="#0084A8"
      />
      
      {/* AUTO Text */}
      <text
        x="110"
        y="62"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize={auto}
        fontWeight="800"
        fill="#0084A8"
        letterSpacing="4"
        textAnchor="middle"
      >
        AUTO
      </text>
    </svg>
  );
}
