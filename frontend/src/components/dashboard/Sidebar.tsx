import React from 'react'
import {TabType} from '../../types/index'
import {ReactComponent as Home} from '../../assets/home.svg'
import {ReactComponent as ApiTester} from '../../assets/apiTester.svg'
import {ReactComponent as TestSuite} from '../../assets/TestSuite.svg'
import {ReactComponent as Logout} from '../../assets/logout.svg'
import {ReactComponent as Smily} from '../../assets/smily.svg'
import {ReactComponent as Reports} from '../../assets/Report.svg'
import {ReactComponent as Setting} from '../../assets/Setting.svg'

import {ReactComponent as Infinity} from '../../assets/infinity.svg'

import {Strings} from '../../constants/strings'

interface SidebarProps {
  onNavigate: (tab: TabType) => void
  onLogout: () => void
  activeTab: TabType
}

const Sidebar: React.FC<SidebarProps> = ({onNavigate, onLogout, activeTab}) => {
  const navItems: Array<{id: TabType; label: string; icon: string}> = [
    {id: 'dashboard', label: Strings.DASHBOARD.dashboard, icon: 'home'},
    {id: 'tester', label: Strings.DASHBOARD.apiTester, icon: 'lightning'},
    {id: 'suites', label: Strings.DASHBOARD.testSuites, icon: 'documents'},
    {id: 'reports', label: Strings.DASHBOARD.reports, icon: 'reports'},
    {id: 'settings', label: Strings.DASHBOARD.settings, icon: 'settings'},
  ]

  const getIcon = (iconName: string) => {
    const icons = {
      home: <Home />,
      lightning: <ApiTester />,
      documents: <TestSuite />,
      reports: <Reports />,
      settings: <Setting />,
    }
    return icons[iconName as keyof typeof icons] || icons.home
  }
console.log('====================================');
console.log(activeTab, 'activeTab')
console.log('====================================');
  return (
    <div className="sidebar">
      <div className="logo">
        <Smily />
        <h1 className="logo-text">
          {Strings.WELCOME.testl}
          <Infinity width={15} height={15} />p
        </h1>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {getIcon(item.icon)}
            {item.label}
          </button>
        ))}
      </nav>

      <button className="logout-btn" onClick={onLogout}>
        <Logout />
        {Strings.LOGOUT.logout}
      </button>
    </div>
  )
}

export default Sidebar
