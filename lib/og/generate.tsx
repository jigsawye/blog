import { readFile } from 'node:fs/promises';
import type { ImageResponseOptions } from 'takumi-js/response';
import { LogoTile } from '../logo';

const jetBrainsMono = readFile('./lib/og/JetBrainsMono-VariableFont_wght.ttf').then((data) => ({
  name: 'JetBrains Mono',
  data,
}));
const notoSansTC = readFile('./lib/og/NotoSansTC-VariableFont_wght.ttf').then((data) => ({
  name: 'Noto Sans TC',
  data,
}));

export async function getImageResponseOptions(): Promise<ImageResponseOptions> {
  return {
    width: 1200,
    height: 630,
    format: 'webp',
    fonts: await Promise.all([jetBrainsMono, notoSansTC]),
  };
}

// The crescent sits on the right. Its geometry is the same as on the site: a disc (80,80) r 80
// minus a disc (63.6,80) r 63.6 in a 160-unit square, turned 3 degrees so the thick side is up.
const moon = { x: 905, y: 300, size: 250 };

/** A number from 0 to 1 for a grid cell. The same cell always gives the same number. */
function hash(x: number, y: number) {
  const noise = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return noise - Math.floor(noise);
}

/** How likely a dot is, from 0 to 1, at an offset from the center of the crescent. */
function smokeDensity(dx: number, dy: number) {
  const radius = Math.hypot(dx, dy);
  if (radius < 76 || radius > 94) return 0;
  const angle = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
  if (angle > 200 && angle < 330) return 0;
  // Dense next to the edge, sparse further out.
  return radius < 81 ? 0.8 : Math.max(0, 0.45 - (radius - 81) / 30);
}

/**
 * Square dots of black smoke around the outer edge of the crescent, in the pixel style of the
 * logo. The smoke covers the same angles as on the site: from 334 degrees through 0 to 196 degrees.
 */
function smokeDots() {
  const dots: string[] = [];
  const cell = 3;
  for (let y = -20; y < 180; y += cell) {
    for (let x = -20; x < 180; x += cell) {
      const density = smokeDensity(x + cell / 2 - 80, y + cell / 2 - 80);
      if (hash(x, y) < density) dots.push(`M${x} ${y}h${cell}v${cell}h-${cell}z`);
    }
  }
  return dots.join('');
}

const smoke = smokeDots();

/** The static scene: the glow, faint rays, the black crescent and its smoke. No shader runs here. */
function Scene() {
  const scale = moon.size / 160;
  return (
    <svg
      width="1200"
      height="630"
      viewBox="0 0 1200 630"
      style={{ position: 'absolute', left: 0, top: 0 }}
    >
      <defs>
        <radialGradient id="bloom" cx={moon.x} cy={moon.y} r="560" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fcfcff" />
          <stop offset="0.13" stopColor="#f8f8fc" />
          <stop offset="0.2" stopColor="#ececf3" stopOpacity="0.92" />
          <stop offset="0.27" stopColor="#cdcdd8" stopOpacity="0.62" />
          <stop offset="0.37" stopColor="#a0a0ac" stopOpacity="0.3" />
          <stop offset="0.48" stopColor="#6e6e7a" stopOpacity="0.1" />
          <stop offset="0.62" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="rays" cx={moon.x} cy={moon.y} r="520" gradientUnits="userSpaceOnUse">
          <stop offset="0.2" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0a0a0c" stopOpacity="1" />
          <stop offset="0.38" stopColor="#0a0a0c" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#0a0a0c" stopOpacity="0" />
        </linearGradient>
        <mask id="cut" maskUnits="userSpaceOnUse" x="-40" y="-40" width="240" height="240">
          <rect x="-40" y="-40" width="240" height="240" fill="#fff" />
          <circle cx="63.6" cy="80" r="63.6" fill="#000" />
          <ellipse cx="-2" cy="80" rx="6" ry="14" fill="#000" />
        </mask>
      </defs>
      <rect width="1200" height="630" fill="#0a0a0c" />
      <rect width="1200" height="630" fill="url(#bloom)" />
      <g opacity="0.16">
        {Array.from({ length: 56 }, (_, i) => {
          const a = (i / 56) * Math.PI * 2 + hash(i, 1) * 0.08;
          const spread = 0.008 + hash(i, 2) * 0.012;
          const len = 250 + hash(i, 3) * 170;
          const x1 = moon.x + Math.cos(a - spread) * len;
          const y1 = moon.y + Math.sin(a - spread) * len;
          const x2 = moon.x + Math.cos(a + spread) * len;
          const y2 = moon.y + Math.sin(a + spread) * len;
          return (
            <path key={i} d={`M${moon.x} ${moon.y}L${x1} ${y1}L${x2} ${y2}Z`} fill="url(#rays)" />
          );
        })}
      </g>
      <g
        transform={`translate(${moon.x - moon.size / 2} ${moon.y - moon.size / 2}) scale(${scale}) rotate(-3 80 80)`}
      >
        <circle cx="80" cy="80" r="80" fill="#070708" mask="url(#cut)" />
        <path d={smoke} fill="#050506" mask="url(#cut)" />
      </g>
      <rect width="1200" height="630" fill="url(#fade)" />
    </svg>
  );
}

function titleSize(title: string) {
  // A CJK character is about twice as wide as a Latin one.
  let width = 0;
  for (const char of title) width += char.charCodeAt(0) > 0x2e80 ? 2 : 1;
  if (width <= 22) return 68;
  if (width <= 44) return 54;
  return 44;
}

export interface MetadataImageProps {
  /** A short label above the title, for example the section name. */
  eyebrow?: string | undefined;
  title: string;
  description?: string | undefined;
}

/** An Open Graph image in the crescent design: text on the left, the crescent on the right. */
export function MetadataImage({ eyebrow, title, description }: MetadataImageProps) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        width: '100%',
        height: '100%',
        backgroundColor: '#0a0a0c',
        color: '#ecebe6',
        fontFamily: 'Noto Sans TC',
      }}
    >
      <Scene />
      <div
        style={{
          position: 'absolute',
          left: 72,
          top: 64,
          bottom: 64,
          width: 560,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <LogoTile width="44" height="44" tile={{ fill: '#ecebe6' }} mark={{ fill: '#111111' }} />
          <span
            style={{
              fontFamily: 'JetBrains Mono',
              fontSize: 22,
              letterSpacing: '0.08em',
              color: '#b5b3ad',
            }}
          >
            JIGSAWYE
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {eyebrow ? (
            <span
              style={{
                fontFamily: 'JetBrains Mono',
                fontSize: 20,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#8a8882',
              }}
            >
              {eyebrow}
            </span>
          ) : null}
          <span
            style={{
              fontSize: titleSize(title),
              fontWeight: 600,
              lineHeight: 1.25,
              letterSpacing: '-0.01em',
            }}
          >
            {title}
          </span>
          {description ? (
            <span style={{ fontSize: 26, lineHeight: 1.5, color: '#9c9992' }}>{description}</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
