import "./blobs.scss"
import Goo from "@lafleche/gooey-react"

export interface BlobI {
  pos: [number, number]
  size: number
  color: number
}

export type BlobsI = Partial<Record<Breakpoint, BlobI[]>>

const breakpoints = ["xs", "sm", "md", "lg", "xl", "xxl"] as const
type Breakpoint = (typeof breakpoints)[number]

const BLOB_COLORS = ["#1d4ed8", "#2563eb", "#2862ae", "#3073c5", "#25759a"]

function Blobs({ blobs }: { blobs: Partial<Record<Breakpoint, BlobI[]>> }) {
  const groupedBlobs = breakpoints.reduce<
    { classes: Breakpoint[]; items: BlobI[] }[]
  >((acc, bp) => {
    const currentItems = blobs[bp]

    if (currentItems !== undefined) {
      acc.push({ classes: [bp], items: currentItems })
    } else if (acc.length > 0) {
      acc[acc.length - 1].classes.push(bp)
    }

    return acc
  }, [])

  return (
    <Goo composite className="blobs">
      {groupedBlobs.map(({ classes, items }) => (
        <svg key={classes[0]} className={classes.join(" ")}>
          {items.map((blob, i) => (
            <circle
              cx={`${blob.pos[0]}%`}
              cy={`${blob.pos[1]}%`}
              r={`${blob.size}%`}
              fill={BLOB_COLORS[blob.color]}
              key={i}
            />
          ))}
        </svg>
      ))}
    </Goo>
  )
}

export default Blobs
