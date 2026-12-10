import trophy from '../assets/images/trophy.svg'
import trophyCupCircle from '../assets/images/trophy-cup-circle.svg'
import './Trophy.css'

// Trophy in the panel's top-right corner (Figma: "Troféu - vázio", 115×88).
// Dark while there are creatures to see; golden and glowing once all are seen.
export default function Trophy({ won, label, className = '' }) {
  return (
    <div className={`trophy ${won ? 'trophy--won' : ''} ${className}`} role="img" aria-label={label}>
      {won ? (
        <div className="trophy__gold" style={{ '--trophy-mask': `url("${trophy}")` }} />
      ) : (
        <>
          <img className="trophy__shape" src={trophy} alt="" />
          <img className="trophy__circle" src={trophyCupCircle} alt="" />
        </>
      )}
    </div>
  )
}
