export default function FilterGroup({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {options.map((o) => (
        <button key={o.value} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </fieldset>
  )
}
