import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'

class PasswordManager extends Component {
  state = {
    websiteInput: '',
    usernameInput: '',
    passwordInput: '',
    searchInput: '',
    passwordList: [],
    isPasswordVisible: false,
  }

  onWebsite = event => {
    this.setState({websiteInput: event.target.value})
  }

  onUsername = event => {
    this.setState({usernameInput: event.target.value})
  }

  onPassword = event => {
    this.setState({passwordInput: event.target.value})
  }

  onSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onToggleVisibility = () =>
    this.setState(prevState => ({
      isPasswordVisible: !prevState.isPasswordVisible,
    }))

  onAdd = event => {
    event.preventDefault()
    const {websiteInput, usernameInput, passwordInput} = this.state

    if (
      websiteInput.trim() !== '' &&
      usernameInput.trim() !== '' &&
      passwordInput.trim() !== ''
    ) {
      const temp = {
        id: uuidv4(),
        website: websiteInput,
        username: usernameInput,
        password: passwordInput,
      }
      this.setState(prevState => ({
        passwordList: [...prevState.passwordList, temp], // Fix: Updated key from passwordInput to passwordList
        websiteInput: '',
        usernameInput: '',
        passwordInput: '',
      }))
    }
  }

  onDelete = id => {
    const {passwordList} = this.state
    const newList = passwordList.filter(each => each.id !== id)
    this.setState({passwordList: newList})
  }

  render() {
    const {
      searchInput,
      passwordList,
      isPasswordVisible,
      websiteInput,
      usernameInput,
      passwordInput,
    } = this.state

    // Fix: Defining filteredList within render
    const filteredList = passwordList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return (
      <div className="app-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="app-logo"
        />
        <div className="add-password-container">
          <form className="password-form" onSubmit={this.onAdd}>
            <h1 className="add-password-heading">Add New Password</h1>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="input-icon"
              />
              <input
                type="text"
                value={websiteInput}
                onChange={this.onWebsite}
                placeholder="Enter Website"
                className="user-input"
              />
            </div>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="input-icon"
              />
              <input
                onChange={this.onUsername}
                value={usernameInput}
                type="text"
                placeholder="Enter Username"
                className="user-input"
              />
            </div>
            <div className="input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="input-icon"
              />
              <input
                onChange={this.onPassword}
                value={passwordInput}
                type="password"
                placeholder="Enter Password"
                className="user-input"
              />
            </div>
            <div className="btn-container">
              <button type="submit" className="add-btn">
                Add
              </button>
            </div>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="password-manager-img"
          />
        </div>
        <div className="passwords-display-container">
          <div className="passwords-header">
            <div className="count-container">
              <h1 className="your-password-text">Your Passwords</h1>
              <p className="passwords-count">{filteredList.length}</p>
            </div>
            <div className="search-input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                alt="search"
                className="search-icon"
              />
              <input
                onChange={this.onSearch}
                type="search"
                placeholder="Search"
                className="search-input"
              />
            </div>
          </div>
          <hr className="separator" />
          <div className="show-passwords-container">
            <input
              type="checkbox"
              id="showPassword"
              className="checkbox"
              onChange={this.onToggleVisibility}
            />
            <label htmlFor="showPassword" className="label">
              Show Passwords
            </label>
          </div>
          {filteredList.length === 0 ? (
            <div className="empty-view-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
                alt="no passwords"
                className="no-passwords-img"
              />
              <p className="no-passwords-text">No Passwords</p>
            </div>
          ) : (
            <ul className="passwords-list">
              {filteredList.map(each => (
                <li key={each.id} className="password-item">
                  <div className="initial-container">
                    {each.website[0].toUpperCase()}
                  </div>
                  <div className="details-container">
                    <p className="website">{each.website}</p>
                    <p className="username">{each.username}</p>
                    {isPasswordVisible ? (
                      <p className="password-text">{each.password}</p>
                    ) : (
                      <img
                        src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
                        alt="stars"
                        className="stars-img"
                      />
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => this.onDelete(each.id)}
                    className="del-btn"
                    data-testid="delete"
                  >
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
                      alt="delete"
                      className="del-icon"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default PasswordManager
