function UserSelector({ users, selectedUser, onUserChange }) {
  return (
    <div className="user-selector">
      <h2>Select User</h2>
      <p className="selector-description">
        Switch between different users to see how flags behave based on user context
      </p>
      <div className="user-buttons">
        {users.map(user => (
          <button
            key={user.id}
            className={`user-button ${selectedUser === user.id ? 'active' : ''}`}
            onClick={() => onUserChange(user.id)}
          >
            <span className="user-button-id">{user.id}</span>
            <span className="user-button-role">{user.role}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default UserSelector

