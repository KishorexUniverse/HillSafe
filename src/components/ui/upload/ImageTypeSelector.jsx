import { Image as ImageIcon, Satellite } from 'lucide-react'

const imageTypes = [
  {
    value: 'road',
    label: 'Road Image',
    description: 'Road surface and visible damage',
    icon: ImageIcon,
  },
  {
    value: 'satellite',
    label: 'Satellite Image',
    description: 'Terrain and surrounding context',
    icon: Satellite,
  },
]

function ImageTypeSelector({ value, onChange }) {
  return (
    <fieldset className="image-type-fieldset">
      <legend>Image type</legend>
      <div className="image-type-grid">
        {imageTypes.map(({ value: optionValue, label, description, icon: Icon }) => (
          <button
            key={optionValue}
            type="button"
            className={`image-type-card ${value === optionValue ? 'is-selected' : ''}`}
            onClick={() => onChange(optionValue)}
            aria-pressed={value === optionValue}
          >
            <span className="image-type-icon" aria-hidden="true">
              <Icon size={22} />
            </span>
            <span>
              <strong>{label}</strong>
              <small>{description}</small>
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default ImageTypeSelector
