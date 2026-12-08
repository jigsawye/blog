import type { SVGProps } from 'react';

// Path data comes from the approved logo files (logo-c3). The light and dark versions share it.
const markPath =
  'M96 16h4v4h-4zM112 16h4v4h-4zM116 20h4v4h-4zM88 24h4v4h-4zM96 24h4v4h-4zM104 24h4v4h-4zM112 24h4v4h-4zM120 24h4v4h-4zM128 24h4v4h-4zM136 24h4v4h-4zM92 28h4v4h-4zM100 28h4v4h-4zM108 28h4v4h-4zM116 28h4v4h-4zM124 28h4v4h-4zM76 32h64v4h-64zM144 32h4v4h-4zM68 36h68v4h-68zM140 36h4v4h-4zM148 36h4v4h-4zM60 40h88v4h-88zM152 40h4v4h-4zM56 44h20v4h-20zM96 44h48v4h-48zM148 44h4v4h-4zM52 48h12v4h-12zM108 48h48v4h-48zM160 48h4v4h-4zM48 52h8v4h-8zM116 52h36v4h-36zM156 52h4v4h-4zM44 56h8v4h-8zM120 56h44v4h-44zM168 56h4v4h-4zM40 60h4v4h-4zM124 60h36v4h-36zM164 60h4v4h-4zM40 64h4v4h-4zM128 64h44v4h-44zM36 68h4v4h-4zM132 68h36v4h-36zM136 72h36v4h-36zM32 76h4v4h-4zM136 76h32v4h-32zM172 76h4v4h-4zM140 80h32v4h-32zM176 80h4v4h-4zM140 84h28v4h-28zM172 84h4v4h-4zM140 88h32v4h-32zM176 88h4v4h-4zM140 92h28v4h-28zM172 92h4v4h-4zM140 96h32v4h-32zM176 96h4v4h-4zM140 100h28v4h-28zM172 100h4v4h-4zM140 104h40v4h-40zM140 108h28v4h-28zM172 108h4v4h-4zM140 112h32v4h-32zM176 112h4v4h-4zM140 116h28v4h-28zM172 116h4v4h-4zM32 120h4v4h-4zM136 120h36v4h-36zM176 120h4v4h-4zM136 124h32v4h-32zM172 124h4v4h-4zM36 128h4v4h-4zM132 128h40v4h-40zM176 128h4v4h-4zM132 132h36v4h-36zM40 136h4v4h-4zM128 136h36v4h-36zM168 136h4v4h-4zM44 140h4v4h-4zM124 140h36v4h-36zM48 144h4v4h-4zM120 144h36v4h-36zM160 144h4v4h-4zM52 148h8v4h-8zM112 148h40v4h-40zM156 148h4v4h-4zM56 152h12v4h-12zM100 152h48v4h-48zM152 152h4v4h-4zM60 156h84v4h-84zM148 156h4v4h-4zM68 160h72v4h-72zM144 160h4v4h-4zM152 160h4v4h-4zM76 164h52v4h-52zM132 164h4v4h-4zM88 168h4v4h-4zM96 168h4v4h-4zM104 168h4v4h-4zM112 168h4v4h-4zM120 168h4v4h-4zM128 168h4v4h-4zM136 168h4v4h-4zM108 172h4v4h-4zM124 172h4v4h-4zM96 176h4v4h-4zM104 176h4v4h-4zM112 176h4v4h-4zM120 176h4v4h-4zM128 176h4v4h-4z';

/** The mark without a tile. Set its color with `fill` or `color`. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 200" shapeRendering="crispEdges" fill="currentColor" {...props}>
      <path d={markPath} />
    </svg>
  );
}

/** The mark on its rounded tile. */
export function LogoTile({
  tile,
  mark,
  ...props
}: SVGProps<SVGSVGElement> & { tile: SVGProps<SVGRectElement>; mark: SVGProps<SVGPathElement> }) {
  return (
    <svg viewBox="0 0 200 200" shapeRendering="crispEdges" {...props}>
      <rect width="200" height="200" rx="34" {...tile} />
      <path d={markPath} {...mark} />
    </svg>
  );
}
