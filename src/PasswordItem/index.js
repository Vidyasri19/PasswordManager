import './index.css'

const PasswordItem = ({item, show, onDelete}) => {
  const {id, website, username, password, colorClass} = item
  const initial = website[0]?.toUpperCase() ?? '?'

  const onClickDelete = () => onDelete(id)

  return (
    <li className="pw-card">
      <div className={`avatar ${colorClass}`}>{initial}</div>

      <div className="pw-info">
        <p className="pw-website">{website}</p>
        <p className="pw-username">{username}</p>
        {show ? (
          <p className="pw-password">{password}</p>
        ) : (
          <img
            className="stars"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
          />
        )}
      </div>

      <button
        className="del-btn"
        type="button"
        onClick={onClickDelete}
        data-testid="delete"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="del-icon"
        />
      </button>
    </li>
  )
}

export default PasswordItem
