import emptyBar from '../assets/images/loading-bar-empty.png'
import fullBar from '../assets/images/loading-bar-full.png'
import './LoadingBar.css'

// The bar art has 5 golden blocks, one per 20%. These are the x positions
// (in the 790px-wide art) where each block ends, so a block shows whole.
const BLOCK_ENDS = [0, 174, 324, 474, 624, 790]
const BAR_WIDTH = 790

export default function LoadingBar({ percent, label, className = '' }) {
  const blocks = Math.floor(Math.min(Math.max(percent, 0), 100) / 20)
  const hiddenWidth = BAR_WIDTH - BLOCK_ENDS[blocks]

  return (
    <div
      className={`loading-bar ${className}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
    >
      <img className="loading-bar__art" src={emptyBar} alt="" />
      <img
        className="loading-bar__art loading-bar__fill"
        src={fullBar}
        alt=""
        style={{ clipPath: `inset(0 ${hiddenWidth}px 0 0)` }}
      />
    </div>
  )
}
