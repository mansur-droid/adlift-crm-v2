export default function Select({ options, value, onChange, placeholder = 'Select...', className = '' }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`select px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${className}`}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}
