import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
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
          borderRadius: 96,
        }}
      >
        <div
          style={{
            fontSize: 256,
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
