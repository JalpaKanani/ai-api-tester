import React from 'react'
import './Profile.css'
import {Strings} from '../../constants/strings'

const Profile: React.FC = () => {
  return (
    <div className="profile-container">
      <h1 className="title">{Strings.PROFILE.PersonalInfo}</h1>
      <p className="sub-title">{Strings.PROFILE.UpdateYourInfo}</p>
      <form className="form">
        <div className="form-group">
          <label htmlFor="fullName">{Strings.PROFILE.FullName}</label>
          <input type="text" id="fullName" defaultValue="John Doe" />
        </div>
        <div className="form-group">
          <label htmlFor="email">{Strings.PROFILE.Email}</label>
          <input type="email" id="email" defaultValue="john.doe@example.com" />
        </div>
        <div className="form-group">
          <label htmlFor="organization">{Strings.PROFILE.Organization}</label>
          <input type="text" id="organization" defaultValue="Acme Corp" />
        </div>
        <div className="form-group">
          <label htmlFor="currentPassword">
            {Strings.PROFILE.CurrentPassword}
          </label>
          <input type="password" id="currentPassword" defaultValue="********" />
        </div>
        <div className="form-group">
          <label htmlFor="newPassword">{Strings.PROFILE.NewPassword}</label>
          <input type="password" id="newPassword" defaultValue="********" />
        </div>
        <div className="form-group">
          <label htmlFor="confirmNewPassword">
            {Strings.PROFILE.ConfirmNewPassword}
          </label>
          <input
            type="password"
            id="confirmNewPassword"
            defaultValue="********"
          />
        </div>
        <button type="submit" className="save-changes-btn">
          Save Changes
        </button>
      </form>
    </div>
  )
}

export default Profile
