export default function GiftBox({ open = false }) {
  return (
    <span className={`gift ${open ? 'is-open' : ''}`}>
      <span className="gift-glow" />
      <span className="gift-lid">
        <span className="bow bow-left" />
        <span className="bow bow-right" />
      </span>
      <span className="gift-body" />
    </span>
  )
}
