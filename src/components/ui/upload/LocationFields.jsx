import Input from '../Input.jsx'

function LocationFields({ values, errors, onChange }) {
  const updateField = (field) => (event) => {
    onChange((current) => ({ ...current, [field]: event.target.value }))
  }

  return (
    <fieldset className="location-fieldset">
      <legend>Location information</legend>
      <p>Optional details for organizing this local preview.</p>
      <div className="location-fields-grid">
        <Input
          id="location-name"
          label="Location Name"
          placeholder="e.g. North Ridge Corridor"
          value={values.locationName}
          onChange={updateField('locationName')}
        />
        <Input
          id="latitude"
          label="Latitude"
          placeholder="-90 to 90"
          inputMode="decimal"
          value={values.latitude}
          onChange={updateField('latitude')}
          error={errors.latitude}
        />
        <Input
          id="longitude"
          label="Longitude"
          placeholder="-180 to 180"
          inputMode="decimal"
          value={values.longitude}
          onChange={updateField('longitude')}
          error={errors.longitude}
        />
        <Input
          as="textarea"
          id="description"
          label="Description"
          placeholder="Add optional context about the road or terrain."
          value={values.description}
          onChange={updateField('description')}
          className="location-description"
        />
      </div>
    </fieldset>
  )
}

export default LocationFields
