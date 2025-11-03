import React from 'react'
import {TabType} from '../types'

interface NavigationProps {
  activeTab: TabType
  onNavigate: (tab: TabType) => void
  onLogout: () => void
}

const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onNavigate,
  onLogout,
}) => {
  return (
    <nav className="app-nav">
      <button
        onClick={() => onNavigate('dashboard')}
        className={activeTab === 'dashboard' ? 'active' : ''}
      >
        Dashboard
      </button>
      <button
        onClick={() => onNavigate('tester')}
        className={activeTab === 'tester' ? 'active' : ''}
      >
        API Tester
      </button>
      <button
        onClick={() => onNavigate('suites')}
        className={activeTab === 'suites' ? 'active' : ''}
      >
        Test Suites
      </button>
      <button onClick={onLogout}>Logout</button>
    </nav>
  )
}

export default Navigation

