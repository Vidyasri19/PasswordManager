import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import PasswordItem from '../PasswordItem'
import './index.css'

const colors = ['amber', 'blue', 'orange', 'emerald', 'teal', 'red', 'violet']

class PasswordManager extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    search: '',
    showPasswords: false,
    passwordsList: [],
  }

  onChangeWebsite = e => this.setState({website: e.target.value})

  onChangeUsername = e => this.setState({username: e.target.value})

  onChangePassword = e => this.setState({password: e.target.value})

  onChangeSearch = e => this.setState({search: e.target.value})

  onToggleShow = e => this.setState({showPasswords: e.target.checked})

  onAddPassword = e => {
    e.preventDefault()
    const {website, username, password} = this.state
    if (
      website.trim() === '' ||
      username.trim() === '' ||
      password.trim() === ''
    )
      return

    const colorClass = colors[Math.floor(Math.random() * colors.length)]
    const newItem = {
      id: uuidv4(),
      website: website.trim(),
      username: username.trim(),
      password: password.trim(),
      colorClass,
    }

    this.setState(prev => ({
      passwordsList: [...prev.passwordsList, newItem],
      website: '',
      username: '',
      password: '',
    }))
  }

  onDelete = id => {
    this.setState(prev => ({
      passwordsList: prev.passwordsList.filter(each => each.id !== id),
    }))
  }

  getFiltered = () => {
    const {passwordsList, search} = this.state
    const q = search.toLowerCase()
    return passwordsList.filter(item => item.website.toLowerCase().includes(q))
  }

  render() {
    const {website, username, password, search, showPasswords} = this.state
    const filtered = this.getFiltered()
    const hasAny = filtered.length > 0

    return (
      <div className="pm-bg">
        <div className="pm-container">
          <img
            className="app-logo"
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            alt="app logo"
          />

          <div className="top-card">
            <form className="form" onSubmit={this.onAddPassword}>
              <h1 className="form-title">Add New Password</h1>

              <div className="input-row">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                  alt="website"
                />
                <input
                  className="text-input"
                  type="text"
                  placeholder="Enter Website"
                  value={website}
                  onChange={this.onChangeWebsite}
                />
              </div>

              <div className="input-row">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="username"
                />
                <input
                  className="text-input"
                  type="text"
                  placeholder="Enter Username"
                  value={username}
                  onChange={this.onChangeUsername}
                />
              </div>

              <div className="input-row">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password"
                />
                <input
                  className="text-input"
                  type="password"
                  placeholder="Enter Password"
                  value={password}
                  onChange={this.onChangePassword}
                />
              </div>

              <button className="add-btn" type="submit">
                Add
              </button>
            </form>

            <img
              className="hero-img lg-only"
              src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
              alt="password manager"
            />
            <img
              className="hero-img sm-only"
              src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
              alt="password manager"
            />
          </div>

          <div className="bottom-card">
            <div className="list-header">
              <div className="count-wrap">
                <h2 className="your-pass">Your Passwords</h2>
                <p className="count-badge">{filtered.length}</p>
              </div>

              <div className="search-row">
                <img
                  className="icon"
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search"
                />
                <input
                  className="text-input"
                  type="search"
                  placeholder="Search"
                  value={search}
                  onChange={this.onChangeSearch}
                />
              </div>
            </div>

            <div className="show-row">
              <input
                id="show"
                type="checkbox"
                checked={showPasswords}
                onChange={this.onToggleShow}
              />
              <label htmlFor="show" className="show-label">
                Show Passwords
              </label>
            </div>

            {hasAny ? (
              <ul className="cards">
                {filtered.map(item => (
                  <PasswordItem
                    key={item.id}
                    item={item}
                    show={showPasswords}
                    onDelete={this.onDelete}
                  />
                ))}
              </ul>
            ) : (
              <div className="empty-wrap">
                <img
                  className="empty-img"
                  src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                  alt="no passwords"
                />
                <p className="empty-text">No Passwords</p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
}

export default PasswordManager
