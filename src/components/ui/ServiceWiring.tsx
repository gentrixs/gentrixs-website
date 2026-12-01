import type { ReactNode } from 'react'
import { MARK_PATH, MARK_VIEWBOX } from '../../assets/brand/wordmark'

/* Line-art for the Home "Our services" board: a centre chip wired to one shape per service.
   Every stroke has class "wr" and pathLength 1, so the section can draw it in with a dash offset. */

const p = { className: 'wr', pathLength: 1 }

/** One shape per service, drawn around 0,0 inside roughly ±48. Order matches `services` in content/home.ts. */
export function ServiceShape({ kind }: { kind: number }): ReactNode {
  switch (kind) {
    case 0: // AI agents & voice: assistant head with a voice waveform under it
      return (
        <g>
          <rect {...p} x={-30} y={-30} width={60} height={42} rx={13} />
          <line {...p} x1={-11} y1={-15} x2={-11} y2={-5} /><line {...p} x1={11} y1={-15} x2={11} y2={-5} />
          <line {...p} x1={0} y1={-30} x2={0} y2={-40} /><circle {...p} cx={0} cy={-44} r={3.6} />
          <line {...p} x1={-30} y1={-13} x2={-37} y2={-13} /><line {...p} x1={30} y1={-13} x2={37} y2={-13} />
          {[-30, -20, -10, 0, 10, 20, 30].map((x, i) => {
            const h = [4, 9, 15, 7, 13, 8, 4][i]
            return <line {...p} key={x} x1={x} y1={32 - h} x2={x} y2={32 + h} />
          })}
        </g>
      )
    case 1: // Micro SaaS: two product windows, a growth line and a pay button
      return (
        <g>
          <path {...p} d="M-40 8V-32a5 5 0 0 1 5-5H17a5 5 0 0 1 5 5v6" />
          <rect {...p} x={-24} y={-20} width={66} height={54} rx={6} />
          <line {...p} x1={-24} y1={-8} x2={42} y2={-8} />
          <circle {...p} cx={-16} cy={-14} r={1.6} /><circle {...p} cx={-10} cy={-14} r={1.6} /><circle {...p} cx={-4} cy={-14} r={1.6} />
          <polyline {...p} points="-15,22 -3,10 6,16 19,1" />
          <rect {...p} x={22} y={16} width={14} height={9} rx={4.5} />
        </g>
      )
    case 2: // Workflow automation: steps handing work to each other, and a loop back
      return (
        <g>
          <rect {...p} x={-46} y={-10} width={22} height={20} rx={5} />
          <rect {...p} x={-11} y={-40} width={22} height={20} rx={5} />
          <rect {...p} x={-11} y={20} width={22} height={20} rx={5} />
          <rect {...p} x={24} y={-10} width={22} height={20} rx={5} />
          <path {...p} d="M-35 -10V-24a6 6 0 0 1 6-6h18" /><path {...p} d="M-35 10V24a6 6 0 0 0 6 6h18" />
          <path {...p} d="M11 -30h18a6 6 0 0 1 6 6v14" /><path {...p} d="M11 30h18a6 6 0 0 0 6-6V10" />
          <polyline {...p} points="31,-15 35,-10 39,-15" /><polyline {...p} points="31,15 35,10 39,15" />
          <circle {...p} cx={0} cy={0} r={5} />
        </g>
      )
    default: // Product design: a curve with its handles, frame corners and a pointer
      return (
        <g>
          <path {...p} d="M-38 26C-22 -44 14 44 36 -24" />
          <rect {...p} x={-41} y={23} width={6} height={6} /><rect {...p} x={33} y={-27} width={6} height={6} />
          <line {...p} x1={-38} y1={26} x2={-26} y2={-18} /><circle {...p} cx={-26} cy={-21} r={3} />
          <line {...p} x1={36} y1={-24} x2={22} y2={18} /><circle {...p} cx={21} cy={21} r={3} />
          <polyline {...p} points="-46,-34 -46,-44 -36,-44" /><polyline {...p} points="36,44 46,44 46,34" />
          <path {...p} d="M2 -6l4 16 4-5 7-1z" />
        </g>
      )
  }
}

const CX = 590, CY = 310
/** Node centres: top-left, top-right, bottom-left, bottom-right (same order as the services). */
const NODES = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const

/** A circuit trace from the chip to a node, `d` px off the middle lane. Written for the top-left, mirrored for the rest. */
function trace(sx: number, sy: number, d: number) {
  const X = (x: number) => CX - sx * (x - CX), Y = (y: number) => CY - sy * (y - CY)   // sx/sy = -1 is the top-left as written, +1 mirrors it
  const y0 = 285 + d, x1 = 430 - d, y1 = 140 + d, r = 14
  return `M${X(533)} ${Y(y0)}L${X(x1 + r)} ${Y(y0)}Q${X(x1)} ${Y(y0)} ${X(x1)} ${Y(y0 - r)}L${X(x1)} ${Y(y1 + r)}Q${X(x1)} ${Y(y1)} ${X(x1 - r)} ${Y(y1)}L${X(366)} ${Y(y1)}`
}

/** The full board (desktop): chip in the middle, three-lane traces, one socketed shape per service. viewBox 1180 × 620. */
export function ServiceBoard() {
  return (
    <svg className="svw-board" viewBox="0 0 1180 620" aria-hidden="true">
      <g className="svw-hub">
        <circle className="wr svw-faint" pathLength={1} cx={CX} cy={CY} r={96} strokeDasharray="0.012 0.012" />
        <rect {...p} x={535} y={255} width={110} height={110} rx={16} />
        <rect {...p} className="wr svw-faint" x={551} y={271} width={78} height={78} rx={9} />
        {[-36, -18, 0, 18, 36].flatMap((o) => [
          <line {...p} key={`t${o}`} x1={CX + o} y1={255} x2={CX + o} y2={244} />, <line {...p} key={`b${o}`} x1={CX + o} y1={365} x2={CX + o} y2={376} />,
          <line {...p} key={`l${o}`} x1={535} y1={CY + o} x2={524} y2={CY + o} />, <line {...p} key={`r${o}`} x1={645} y1={CY + o} x2={656} y2={CY + o} />,
        ])}
        <svg x={566} y={282.7} width={48} height={54.6} viewBox={MARK_VIEWBOX}><path className="svw-mark" fillRule="evenodd" d={MARK_PATH} /></svg>
      </g>
      {NODES.map(([nx, ny], i) => {
        const sx = nx, sy = ny
        const x = CX + nx * 290, y = CY + ny * 170
        return (
          <g className="svw-node" data-i={i} key={i}>
            <g className="svw-traces">
              {[-9, 0, 9].map((d) => <path {...p} key={d} className={`wr${d ? ' svw-faint' : ''}`} d={trace(sx, sy, d)} />)}
              <path className="svw-sig" pathLength={100} d={trace(sx, sy, 0)} />
              {[-9, 0, 9].map((d) => <circle key={d} className="svw-dot" cx={CX + nx * (224 - 0)} cy={CY + ny * (170 - d)} r={2.6} />)}
            </g>
            <g className="svw-shape" transform={`translate(${x} ${y})`}>
              <circle {...p} cx={0} cy={0} r={64} />
              <circle className="wr svw-faint" pathLength={1} cx={0} cy={0} r={74} strokeDasharray="0.004 0.021" />
              <ServiceShape kind={i} />
            </g>
          </g>
        )
      })}
    </svg>
  )
}
