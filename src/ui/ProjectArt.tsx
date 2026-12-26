import Image from "next/image";
import type { Project } from "@/content/projects";

export default function ProjectArt({
  art,
  detail = false,
}: {
  art: Project["art"];
  detail?: boolean;
}) {
  if (art.kind === "image") {
    const image = detail && art.detail ? art.detail : art.preview;
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={art.width}
        height={art.height}
        sizes={detail ? "90vw" : "(max-width: 760px) 90vw, 44vw"}
        loading={detail ? "eager" : "lazy"}
      />
    );
  }
  const relay = art.kind === "relay";
  const labels = relay
    ? ["Account check", "Billing", "Service", "Confirm case"]
    : ["Photo", "Face detection", "Face matching", "Attendance"];
  return (
    <svg
      viewBox="0 0 680 366"
      className="diagram"
      role="img"
      aria-label={
        relay
          ? "An account check precedes billing or service lookup and confirmation before case creation"
          : "Attendance processing from a photo to a record through face detection and matching"
      }
    >
      <g stroke="currentColor" strokeWidth="1" fill="none">
        {relay ? (
          <>
            <path d="M104 182H162C227 182 199 97 278 97H372C457 97 422 182 505 182H569M162 182C227 182 199 267 278 267H372C457 267 422 182 505 182" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <circle
                key={i}
                cx="104"
                cy="182"
                r={15 + i * 6}
                opacity={1 - i * 0.09}
              />
            ))}
            <rect x="523" y="136" width="92" height="92" />
            <path d="m546 181 16 16 31-32" strokeWidth="4" stroke="#c34937" />
          </>
        ) : (
          <>
            <path d="M94 181H583" strokeDasharray="4 3" />
            {[94, 260, 426, 583].map((x, i) => (
              <g key={x} transform={"translate(" + x + " 181)"}>
                <rect
                  x="-49"
                  y="-58"
                  width="98"
                  height="116"
                  fill="var(--stone)"
                />
                {i === 0 ? (
                  <>
                    <ellipse rx="23" ry="29" cy="-10" />
                    <path d="M-41 58q40-70 82 0" />
                  </>
                ) : i === 1 ? (
                  <>
                    <path
                      d="M-28-10v-24h21M28-10v-24H7M-28 10v24h21M28 10v24H7"
                      strokeWidth="2"
                    />
                    <path d="M-42 1H42" stroke="#a82b25" strokeWidth="2" />
                  </>
                ) : i === 2 ? (
                  Array.from({ length: 49 }, (_, n) => (
                    <circle
                      key={n}
                      cx={((n % 7) - 3) * 11}
                      cy={(Math.floor(n / 7) - 3) * 11}
                      r={1 + (((n * 13) % 7) + (n % 5)) * 0.27}
                      fill="currentColor"
                    />
                  ))
                ) : (
                  <path
                    d="M-33-31H32M-33-18H32M-33-5H32m-46 26 10 10 22-22"
                    strokeWidth="2"
                  />
                )}
              </g>
            ))}
          </>
        )}
      </g>
      {labels.map((item, i) => (
        <g key={item}>
          <text
            x={relay ? [104, 326, 326, 569][i] : [94, 260, 426, 583][i]}
            y={relay ? [266, 69, 306, 266][i] : 276}
            textAnchor="middle"
            fill="currentColor"
            fontSize="16"
          >
            {item}
          </text>
          {relay && (i === 1 || i === 2) && (
            <circle cx="326" cy={i === 1 ? 97 : 267} r="7" fill="#c34937" />
          )}
        </g>
      ))}
    </svg>
  );
}
