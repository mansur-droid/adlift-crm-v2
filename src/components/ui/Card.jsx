export default function Card({ children, className = '' }) {
  return (
    <div className={`card bg-white border border-gray-200 rounded-lg p-6 ${className}`}>
      {children}
    </div>
  )
}
