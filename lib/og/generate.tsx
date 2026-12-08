import type { ReactNode } from 'react';
import { readFile } from 'node:fs/promises';
import type { ImageResponseOptions } from '@takumi-rs/image-response';
import { LogoTile } from '../logo';

export interface MetadataImageProps {
  children: ReactNode;
  eyebrow?: ReactNode;
  accentColor?: string;
  backgroundColor?: string;
}

const jetBrainsMono = readFile('./lib/og/JetBrainsMono-VariableFont_wght.ttf').then((data) => ({
  name: 'JetBrains Mono',
  data,
}));
const notoSansTC = readFile('./lib/og/NotoSansTC-VariableFont_wght.ttf').then((data) => ({
  name: 'Noto Sans TC',
  data,
}));

const logo = (
  <LogoTile width="60" height="60" tile={{ fill: '#111111' }} mark={{ fill: '#ecebe6' }} />
);

function MetadataEyebrow({ children, accentColor }: { children: ReactNode; accentColor: string }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        height: '28px',
        gap: '12px',
      }}
    >
      <span
        style={{
          width: '48px',
          height: '6px',
          borderRadius: '999px',
          backgroundColor: accentColor,
        }}
      />
      <span
        style={{
          fontSize: '28px',
          fontWeight: 600,
          textTransform: 'uppercase',
          color: 'rgba(240,240,240,0.75)',
        }}
      >
        {children}
      </span>
    </div>
  );
}

function BrandRow() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        color: 'rgb(240,240,240)',
      }}
    >
      {logo}
      <span
        style={{
          fontSize: '48px',
          fontWeight: 600,
        }}
      >
        JIGSAWYE
      </span>
    </div>
  );
}

export async function getImageResponseOptions(): Promise<ImageResponseOptions> {
  return {
    width: 1200,
    height: 630,
    format: 'webp',
    fonts: await Promise.all([jetBrainsMono, notoSansTC]),
  };
}

export function MetadataImage({
  children,
  eyebrow,
  accentColor,
  backgroundColor,
}: MetadataImageProps) {
  const resolvedAccentColor = accentColor ?? 'rgb(99,102,241)';
  const resolvedBackgroundColor = backgroundColor ?? 'rgb(10,10,10)';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        color: 'rgb(240,240,240)',
        backgroundColor: resolvedBackgroundColor,
        padding: '4rem',
        gap: '8px',
      }}
    >
      <MetadataEyebrow accentColor={resolvedAccentColor}>{eyebrow}</MetadataEyebrow>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: 16,
          paddingBottom: 16,
          flexGrow: 1,
          gap: '24px',
        }}
      >
        {children}
      </div>
      <BrandRow />
    </div>
  );
}

export function MetadataTitle({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontWeight: 600,
        fontSize: '72px',
      }}
    >
      {children}
    </span>
  );
}

export function MetadataDescription({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontSize: '48px',
      }}
    >
      {children}
    </span>
  );
}
