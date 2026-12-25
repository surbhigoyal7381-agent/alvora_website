import { ImageResponse } from 'next/og'

export const alt = 'Alvora: performance reviews your people can trust'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#2f0f2b', color: '#fff', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 800, letterSpacing: 2 }}>ALVORA</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>Performance reviews your people can trust.</div>
          <div style={{ fontSize: 30, marginTop: 24, color: '#e9c9e3' }}>Goals, evidence, appraisal and increments in one closed loop.</div>
        </div>
        <div style={{ display: 'flex', height: 14, borderRadius: 7, background: 'linear-gradient(90deg,#923685,#594e90,#0073a0)' }} />
      </div>
    ),
    size,
  )
}
