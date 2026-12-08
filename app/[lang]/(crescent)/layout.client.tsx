'use client';

import {
  ShaderMount,
  getShaderColorFromString as color,
  getShaderNoiseTexture,
  godRaysFragmentShader,
  perlinNoiseFragmentShader,
  smokeRingFragmentShader,
  type ShaderMountUniforms,
} from '@paper-design/shaders';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { localizedPath, type Locale } from '@/lib/i18n';
import { LogoMark } from '@/lib/logo';
import { messages } from '@/lib/messages';
import { crescentTransition } from './profile';
import styles from './crescent.module.css';

type Place = 'home' | 'side';

interface Layer {
  ref: RefObject<HTMLDivElement | null>;
  shader: string;
  uniforms: ShaderMountUniforms;
  speed: number;
  maxPixelCount: number;
  /** Home-only layers. They stop when the crescent is at the side, because they are not visible. */
  backdrop?: boolean;
}

const patternSizing = {
  u_fit: 0,
  u_rotation: 0,
  u_offsetX: 0,
  u_offsetY: 0,
  u_originX: 0.5,
  u_originY: 0.5,
  u_worldWidth: 0,
  u_worldHeight: 0,
};

const objectSizing = { ...patternSizing, u_fit: 1, u_scale: 1 };

function perlin(
  back: string,
  front: string,
  o: { p: number; s: number; oc: number; pe: number; la: number; scale: number },
): ShaderMountUniforms {
  return {
    u_colorBack: color(back),
    u_colorFront: color(front),
    u_proportion: o.p,
    u_softness: o.s,
    u_octaveCount: o.oc,
    u_persistence: o.pe,
    u_lacunarity: o.la,
    u_scale: o.scale,
    ...patternSizing,
  };
}

function loadImage(image: HTMLImageElement) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    if (image.complete) return resolve(image);
    image.onload = () => resolve(image);
    image.onerror = reject;
  });
}

function placeOf(pathname: string): Place {
  const path = pathname.replace(/^\/(en|zh-TW)(?=\/|$)/, '') || '/';
  return path === '/' ? 'home' : 'side';
}

function CrescentScene({ place }: { place: Place }) {
  // Play the entrance only when the document loads on the home page.
  const [intro] = useState(place === 'home');
  const placeRef = useRef(place);
  const mounts = useRef(new Map<Layer, ShaderMount>());

  const sky = useRef<HTMLDivElement>(null);
  const rays = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const smoke = useRef<HTMLDivElement>(null);
  const ink = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mounted = mounts.current;
    let cancelled = false;

    async function mount() {
      const noise = getShaderNoiseTexture();
      const noiseTexture = noise ? await loadImage(noise) : undefined;
      const layers: Layer[] = [
        // Overcast sky: a soft gray cloud layer.
        {
          ref: sky,
          shader: perlinNoiseFragmentShader,
          uniforms: perlin('#0b0b0d', '#3c3c44', {
            p: 0.5,
            s: 1,
            oc: 5,
            pe: 0.5,
            la: 2,
            scale: 3.2,
          }),
          speed: 0.05,
          maxPixelCount: 400000,
          backdrop: true,
        },
        // Ragged black clouds further out.
        {
          ref: ink,
          shader: perlinNoiseFragmentShader,
          uniforms: perlin('#00000000', '#050506f0', {
            p: 0.38,
            s: 0.12,
            oc: 5,
            pe: 0.6,
            la: 2.1,
            scale: 4.2,
          }),
          speed: 0.06,
          maxPixelCount: 400000,
          backdrop: true,
        },
        // Rays of light that stream out from behind the crescent.
        {
          ref: rays,
          shader: godRaysFragmentShader,
          uniforms: {
            u_colorBack: color('#00000000'),
            u_colorBloom: color('#ffffff'),
            u_colors: ['#ffffff38', '#ffffff70', '#ffffffb0'].map(color),
            u_colorsCount: 3,
            u_density: 0.14,
            u_spotty: 0.5,
            u_midSize: 0,
            u_midIntensity: 0,
            u_intensity: 0.95,
            u_bloom: 0.2,
            ...(noiseTexture && { u_noiseTexture: noiseTexture }),
            ...objectSizing,
          },
          speed: 0.35,
          maxPixelCount: 420000,
        },
        // Black smoke that clings to the thick side of the crescent.
        {
          ref: smoke,
          shader: smokeRingFragmentShader,
          uniforms: {
            u_colorBack: color('#00000000'),
            u_colors: ['#050506', '#050506', '#050506c0'].map(color),
            u_colorsCount: 3,
            u_noiseScale: 2.8,
            u_thickness: 0.2,
            u_radius: 0.2,
            u_innerShape: 0.9,
            u_noiseIterations: 8,
            ...(noiseTexture && { u_noiseTexture: noiseTexture }),
            ...objectSizing,
          },
          speed: 0.45,
          maxPixelCount: 260000,
        },
        // Gray smoke inside the light.
        {
          ref: core,
          shader: perlinNoiseFragmentShader,
          uniforms: perlin('#00000000', '#55555fc8', {
            p: 0.4,
            s: 0.9,
            oc: 3,
            pe: 0.5,
            la: 2,
            scale: 3.6,
          }),
          speed: 0.14,
          maxPixelCount: 120000,
        },
      ];
      // Mount in order. When a layer fails (no WebGL), stop: the static scene stays.
      for (const layer of layers) {
        if (cancelled || !layer.ref.current) return;
        const paused = layer.backdrop && placeRef.current === 'side';
        const shader = new ShaderMount(
          layer.ref.current,
          layer.shader,
          layer.uniforms,
          undefined,
          paused ? 0 : layer.speed,
          0,
          1,
          layer.maxPixelCount,
        );
        mounted.set(layer, shader);
        // Show the canvas only after it has drawn a frame, so no empty or partial frame shows.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => shader.canvasElement.classList.add(styles.drawn)),
        );
      }
    }

    mount().catch(() => {});
    return () => {
      cancelled = true;
      for (const shader of mounted.values()) shader.dispose();
      mounted.clear();
    };
  }, []);

  useEffect(() => {
    placeRef.current = place;
    for (const [layer, shader] of mounts.current) {
      if (layer.backdrop) shader.setSpeed(place === 'side' ? 0 : layer.speed);
    }
  }, [place]);

  return (
    <div
      aria-hidden="true"
      className={`${styles.scene} ${intro ? styles.intro : ''}`}
      style={{ viewTransitionName: 'crescent-scene' }}
    >
      <div className={`${styles.full} ${styles.backdrop}`}>
        <div ref={sky} className={`${styles.full} ${styles.sky}`} />
      </div>
      <div className={styles.anchor}>
        <div className={`${styles.c} ${styles.bloom}`} />
        <div ref={rays} className={`${styles.c} ${styles.rays}`} />
        <div ref={core} className={`${styles.c} ${styles.core}`} />
        <div className={`${styles.c} ${styles.stage}`}>
          {/* 160-unit square. Crescent = disc (80,80) r 80 minus disc (63.6,80) r 63.6, with a soft cut at the left so the horns do not meet. */}
          <svg className={styles.cres} viewBox="0 0 160 160">
            <defs>
              <mask
                id="crescent-cut"
                maskUnits="userSpaceOnUse"
                x="-40"
                y="-40"
                width="240"
                height="240"
              >
                <rect x="-40" y="-40" width="240" height="240" fill="#fff" />
                <g filter="url(#crescent-inner)">
                  <circle cx="63.6" cy="80" r="63.6" fill="#000" />
                </g>
                <ellipse cx="-2" cy="80" rx="10" ry="20" fill="#000" filter="url(#crescent-tip)" />
              </mask>
              <filter id="crescent-soft" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.035"
                  numOctaves="2"
                  seed="4"
                  result="n"
                >
                  <animate
                    attributeName="baseFrequency"
                    values="0.03;0.046;0.036;0.05;0.03"
                    dur="26s"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
                <feGaussianBlur stdDeviation="1.5" />
              </filter>
              <filter id="crescent-inner" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.1" />
              </filter>
              <filter id="crescent-tip" x="-150%" y="-150%" width="400%" height="400%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>
            {/* The inner edge stays clean. Only the outer edge is ragged. */}
            <g mask="url(#crescent-cut)">
              <circle cx="80" cy="80" r="80" fill="#070708" filter="url(#crescent-soft)" />
            </g>
          </svg>
          <div className={styles.reach}>
            <div ref={smoke} className={styles.smoke} />
          </div>
          <div className={styles.gap} />
        </div>
      </div>
      <div className={`${styles.full} ${styles.backdrop}`}>
        <div ref={ink} className={`${styles.full} ${styles.ink}`} />
        <svg className={`${styles.full} ${styles.grain}`} width="100%" height="100%">
          <filter id="crescent-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#crescent-grain)" />
        </svg>
        <div className={`${styles.full} ${styles.vig}`} />
        <div className={styles.fade} />
        <div className={styles.shade} />
        <div className={`${styles.full} ${styles.night}`} />
      </div>
    </div>
  );
}

/** Switches to the other language through the site provider, which also stores the choice. */
function LocaleSwitch() {
  const { locale, locales, onChange } = useI18n();
  const other = locales?.find((item) => item.locale !== locale);
  if (!other) return null;
  return (
    <button
      type="button"
      lang={other.locale}
      onClick={() => onChange?.(other.locale)}
      className="cursor-pointer"
    >
      {other.name}
    </button>
  );
}

/** The dark shell for Home, About and Archive. It keeps one crescent scene alive across them. */
export function CrescentShell({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const place = placeOf(pathname);
  const text = messages[locale];
  const menu = [
    { href: localizedPath('/about', locale), label: text.about },
    { href: localizedPath('/blog', locale), label: text.blog },
    { href: localizedPath('/projects', locale), label: text.projects },
  ];

  return (
    <div data-place={place} className={`${styles.shell} ${className}`}>
      <CrescentScene place={place} />
      <header className={styles.top} style={{ viewTransitionName: 'crescent-header' }}>
        <Link
          href={localizedPath('/', locale)}
          transitionTypes={[crescentTransition]}
          className={styles.brand}
        >
          <LogoMark width={16} height={16} aria-hidden="true" />
          JIGSAWYE
        </Link>
        <nav className={styles.menu}>
          {menu.map((item) => (
            <span key={item.href} className={styles.menu}>
              <Link
                href={item.href}
                transitionTypes={[crescentTransition]}
                className={pathname === item.href ? styles.on : undefined}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
              <span aria-hidden="true">·</span>
            </span>
          ))}
          <LocaleSwitch />
        </nav>
      </header>
      {children}
    </div>
  );
}
