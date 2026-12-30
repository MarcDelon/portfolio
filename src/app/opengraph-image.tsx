import { ImageResponse } from 'next/og';

export const alt = 'MD — Marc Delon Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            fontSize: 320,
            fontWeight: 900,
            color: '#0E0E0E',
            letterSpacing: '-0.08em',
            fontFamily: 'sans-serif',
            lineHeight: 0.9,
          }}
        >
          MD
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            fontWeight: 600,
            color: '#6E6E6E',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            fontFamily: 'sans-serif',
          }}
        >
          MARC DELON · FULL-STACK DEVELOPER
        </div>
      </div>
    ),
    { ...size }
  );
}
