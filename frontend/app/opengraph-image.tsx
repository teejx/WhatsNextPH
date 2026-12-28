import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'WhatsNextPH — Modern Filipino Digital Magazine';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          color: '#fafafa',
          padding: '72px 84px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: 20,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#a1a1aa',
          }}
        >
          <span>Manila, Philippines</span>
          <span>•</span>
          <span>Digital Magazine</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: '#ffffff',
            }}
          >
            WhatsNextPH
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: '#d4d4d8',
              maxWidth: '900px',
            }}
          >
            News, technology breakthroughs, archipelago travel, and contemporary Filipino culture.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #27272a',
            paddingTop: '28px',
            fontSize: 22,
            color: '#a1a1aa',
          }}
        >
          <span>whatsnextph.com</span>
          <span>News · Tech · Travel · Lifestyle</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
