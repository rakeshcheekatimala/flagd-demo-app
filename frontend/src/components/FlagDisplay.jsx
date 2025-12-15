function FlagDisplay({ name, value, type, description }) {
  const getStatusColor = () => {
    if (type === 'boolean') {
      return value ? '#10b981' : '#ef4444'
    }
    return '#3b82f6'
  }

  const formatValue = () => {
    if (type === 'boolean') {
      return value ? 'Enabled' : 'Disabled'
    }
    return value
  }

  return (
    <div className="flag-card">
      <div className="flag-header">
        <h3 className="flag-name">{name}</h3>
        <span 
          className="flag-status" 
          style={{ backgroundColor: getStatusColor() }}
        >
          {formatValue()}
        </span>
      </div>
      <p className="flag-description">{description}</p>
      {type === 'string' && (
        <div className="flag-value-display">
          <strong>Value:</strong> "{value}"
        </div>
      )}
    </div>
  )
}

export default FlagDisplay

