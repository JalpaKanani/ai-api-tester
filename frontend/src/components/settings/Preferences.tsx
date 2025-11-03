import React, {useState} from 'react'
import './Preferences.css'
import {Strings} from '../../constants/strings'
import Settings from './Settings'

const Preferences: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [completionEmails, setCompletionEmails] = useState(true)
  const [failureAlerts, setFailureAlerts] = useState(true)
  const [weeklySummary, setWeeklySummary] = useState(false)

  return (
    <div className="preferences-container">
      <div className="preference-section">
        <h1 style={{fontSize: 16, fontWeight: 500, color: '#0A0A0A'}}>
          {Strings.PREFERENCE.Appearance}
        </h1>
        <p style={{color: '#717182', marginTop: 0}}>
          {Strings.PREFERENCE.CustomizeHow}
        </p>
        <div className="preference-item">
          <div>
            <h3 style={{fontSize: 14, fontWeight: 500}}>
              {Strings.PREFERENCE.DarkMode}
            </h3>
            <p style={{color: '#717182', fontWeight: 400, marginTop: 4}}>
              {Strings.PREFERENCE.SwitchBetween}
            </p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>

      <div className="preference-section">
        <h1 style={{fontSize: 16, fontWeight: 500, color: '#0A0A0A'}}>
          {Strings.PREFERENCE.Notifications}
        </h1>
        <p style={{color: '#717182', fontWeight: 400, marginTop: 0}}>
          {Strings.PREFERENCE.ChooseWhat}
        </p>
        <div className="preference-item">
          <div>
            <h3>{Strings.PREFERENCE.TestCompletion}</h3>
            <p>{Strings.PREFERENCE.GetNotification}</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={completionEmails}
              onChange={() => setCompletionEmails(!completionEmails)}
            />
            <span className="slider round"></span>
          </label>
        </div>
        <div className="preference-item">
          <div>
            <h3>{Strings.PREFERENCE.FailureAlerts}</h3>
            <p>{Strings.PREFERENCE.ReceiveAlerts}</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={failureAlerts}
              onChange={() => setFailureAlerts(!failureAlerts)}
            />
            <span className="slider round"></span>
          </label>
        </div>
        <div className="preference-item">
          <div>
            <h3>{Strings.PREFERENCE.WeeklySummary}</h3>
            <p>{Strings.PREFERENCE.GetAWeekly}</p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={weeklySummary}
              onChange={() => setWeeklySummary(!weeklySummary)}
            />
            <span className="slider round"></span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default Preferences
