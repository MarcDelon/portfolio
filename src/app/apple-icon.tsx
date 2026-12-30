import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 900,
            color: '#0E0E0E',
            letterSpacing: '-0.08em',
            fontFamily: 'sans-serif',
            lineHeight: 1,
          }}
        >
          MD
        </div>
      </div>
    ),
    { ...size }
  );
}
