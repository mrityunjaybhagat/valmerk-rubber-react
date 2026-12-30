export default function FeatureList({ items }) {
  return <div className="features">
    {items.map(({ icon: Icon, label }) => <div className="feature" key={label}><Icon size={34} strokeWidth={1.65} aria-hidden="true"/><span>{label}</span></div>)}
  </div>
}
