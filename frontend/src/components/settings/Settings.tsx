import React, {useState} from 'react'
import './Settings.css'
import Profile from './Profile'
import Preferences from './Preferences'
import APIKeys from './APIKeys'
import Billing from './Billing'
import Sidebar from '../dashboard/Sidebar'
import {TabType} from '../../types'
import {ReactComponent as ProfileIcon} from '../../assets/profile.svg'
import {ReactComponent as Notification} from '../../assets/notification.svg'
import {ReactComponent as Key} from '../../assets/key.svg'

import {ReactComponent as Bill} from '../../assets/bill.svg'
import {Strings} from '../../constants/strings'

interface SettingsScreenProps {
  onNavigate: (tab: TabType) => void
  onLogout: () => void
}

const Settings: React.FC<SettingsScreenProps> = ({onNavigate, onLogout}) => {
  const [activeTab, setActiveTab] = useState('profile')

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <Profile />
      case 'preferences':
        return <Preferences />
      case 'apiKeys':
        return <APIKeys />
      case 'billing':
        return <Billing />
      default:
        return <Profile />
    }
  }

  return (
    <div className="settings">
      <Sidebar
        onNavigate={onNavigate}
        onLogout={onLogout}
        activeTab="settings"
      />
      <div className="settings-container">
        <h1
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: '#111827',
            margin: '0 0 8px 0',
          }}
        >
          {Strings.SETTINGS.Settings}
        </h1>
        <p className="subtext">{Strings.SETTINGS.ManageAccount}</p>
        <div className="settings-nav">
          <button
            className={activeTab === 'profile' ? 'active' : ''}
            onClick={() => setActiveTab('profile')}
          >
            <ProfileIcon />
            {Strings.SETTINGS.Profile}
          </button>
          <button
            className={activeTab === 'preferences' ? 'active' : ''}
            onClick={() => setActiveTab('preferences')}
          >
            <Notification />
            {Strings.SETTINGS.Preferences}
          </button>
          <button
            className={activeTab === 'apiKeys' ? 'active' : ''}
            onClick={() => setActiveTab('apiKeys')}
          >
            <Key />
            {Strings.SETTINGS.ApiKeys}
          </button>
          <button
            className={activeTab === 'billing' ? 'active' : ''}
            onClick={() => setActiveTab('billing')}
          >
            <Bill />
            {Strings.SETTINGS.Billing}
          </button>
        </div>
        <div className="settings-content">{renderContent()}</div>
      </div>
    </div>
  )
}

export default Settings
