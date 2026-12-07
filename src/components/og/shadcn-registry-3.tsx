import { BrandMark } from "@/components/og/brand-mark";

export interface ShadcnRegistry3Props {
  title: string;
  credit?: string;
  ghost?: string;
  logo?: string;
}

export const ShadcnRegistry3 = ({
  title,
  credit = "",
  ghost = "",
  logo = "",
}: ShadcnRegistry3Props) => (
  <div
    style={{
      backgroundColor: "#262624",
      color: "#f1f1ef",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      overflow: "hidden",
      padding: "80px",
      position: "relative",
      width: "100%",
    }}
  >
    {/* Ghost Watermark */}
    <div
      style={{
        bottom: "-80px",
        color: "rgba(241,241,239,0.04)",
        display: "flex",
        fontSize: "320px",
        fontWeight: 800,
        left: "40px",
        letterSpacing: "-0.04em",
        lineHeight: 0.85,
        position: "absolute",
        userSelect: "none",
      }}
    >
      {ghost || title.split(" ")[0]}
    </div>

    {/* Title + Badge */}
    <div
      style={{
        alignItems: "flex-start",
        display: "flex",
        justifyContent: "space-between",
        position: "relative",
      }}
    >
      {/* Title */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: title.length > 60 ? 52 : 64,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          maxWidth: "800px",
          textWrap: "balance",
        }}
      >
        {title}
        {credit ? (
          <div
            style={{
              color: "#b7b5a9",
              fontSize: "24px",
              fontWeight: 400,
              marginTop: "24px",
            }}
          >
            {credit}
          </div>
        ) : null}
      </div>

      {/* Badge/Logo */}
      <div
        style={{
          alignItems: "center",
          borderRadius: "999px",
          display: "flex",
          flexShrink: 0,
          height: "160px",
          justifyContent: "center",
          marginLeft: "40px",
          overflow: "hidden",
          width: "160px",
        }}
      >
        <BrandMark background="#d97757" fit="cover" radius={999} size={160} src={logo} />
      </div>
    </div>
  </div>
);
