import { ImageResponse } from 'next/og'

export const alt = 'Sherif Shaaban — Backend Engineer / Systems Architect'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px', backgroundColor: '#000c24', color: '#fafafa', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#a7b2c8', fontSize: 18, letterSpacing: '0.16em' }}><span style={{ color: '#3377ff', fontSize: 36, fontWeight: 700 }}>S.</span> SHERIF SHAABAN / ENGINEERING</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', color: '#a7b2c8', fontSize: 22, marginBottom: 18 }}>Backend Engineer <span style={{ color: '#3377ff' }}>/</span> Systems Architect</div><div style={{ display: 'flex', flexDirection: 'column', fontSize: 84, fontWeight: 600, letterSpacing: '-0.06em', lineHeight: 1.05 }}><span>Systems built</span><span>to work in the real world.</span></div><div style={{ display: 'flex', marginTop: 28, color: '#a7b2c8', fontSize: 21 }}>Node.js · TypeScript · PostgreSQL · Distributed systems</div></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(69,115,194,.4)', paddingTop: 20, color: '#a7b2c8', fontSize: 15, letterSpacing: '0.12em' }}><span>CAIRO, EGYPT</span><span>MY-PORTFOLIO-EIGHT-DUN-70.VERCEL.APP</span></div>
    </div>, size,
  )
}
