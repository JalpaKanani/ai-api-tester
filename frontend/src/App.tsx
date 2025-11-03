import React, {useState} from 'react'
import './App.css'
import Auth from './components/auth/Auth'
import TestSuitesPage from './components/test-suites/TestSuitesPage'
import Home from './components/home/Home'
import WelcomeModal from './components/modals/WelcomeModal'
import Dashboard from './components/dashboard'
import {log} from 'console'
import ApiTesterScreen from './components/apiTester'
import Sidebar from './components/dashboard/Sidebar'
import ReportsScreen from './components/reports'
import { Settings } from './components/settings'

function App(): React.ReactElement {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token'),
  )
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'tester' | 'suites' | 'reports' | 'settings'
  >('dashboard')

  const handleLogin = (newToken: string) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  const handleNavigate = (
    tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
  ) => {
    console.log('====================================')
    console.log(tab, 'TAV')
    console.log('====================================')
    setActiveTab(tab)
  }

  const isActive = (tab: string) => activeTab === tab
  return (
    <div className="App">
      {token == null ? (
        <>
          {activeTab === 'dashboard' && (
            <Dashboard
              onNavigate={handleNavigate as any}
              onLogout={handleLogout}
            />
          )}
          {activeTab === 'tester' && (
            <ApiTesterScreen
              onNavigate={handleNavigate as any}
              onLogout={handleLogout}
            />
            // <>
            //   <nav className="app-nav">
            //     <button
            //       onClick={() => setActiveTab('dashboard')}
            //       className={isActive('dashboard') ? 'active' : ''}
            //     >
            //       Dashboard
            //     </button>
            //     <button
            //       onClick={() => setActiveTab('tester')}
            //       className={isActive('tester') ? 'active' : ''}
            //     >
            //       API Tester
            //     </button>
            //     <button
            //       onClick={() => setActiveTab('suites')}
            //       className={isActive('suites') ? 'active' : ''}
            //     >
            //       Test Suites
            //     </button>
            //     <button onClick={handleLogout}>Logout</button>
            //   </nav>
            //   <main>
            //     <ApiTester />
            //   </main>
            // </>
          )}
          {/* {activeTab === 'suites' && (
            <TestSuitesPage
              onNavigate={handleNavigate as any}
              onLogout={handleLogout}
            />
           
          )} */}
          {activeTab === 'suites' && (
            <TestSuitesPage
              onNavigate={handleNavigate as any}
              onLogout={handleLogout}
            />
          )}
          {activeTab === 'reports' && (
            <ReportsScreen
              onNavigate={handleNavigate as any}
              onLogout={handleLogout}
            />
          )}
          {activeTab === 'settings' && (
            <Settings
              onNavigate={handleNavigate as any}
              onLogout={handleLogout}
            />
          )}
        </>
      ) : (
        <Auth onLogin={handleLogin} />
        // <Home title={''} />
        // <WelcomeModal
        //   onClose={function (): void {
        //     throw new Error('Function not implemented.')
        //   }}
        // />
        // <Dashboard onNavigate={handleNavigate} onLogout={handleLogout} />
      )}
    </div>
    // <div className="App" style={{display: 'flex'}}>
    //   {/* Sidebar always visible */}
    //   <Sidebar
    //     activeTab={activeTab}
    //     onNavigate={handleNavigate}
    //     onLogout={handleLogout}
    //   />

    //   {/* Main content */}
    //   <div className="main-content" style={{flex: 1, padding: '20px'}}>
    //     {activeTab === 'dashboard' && <Dashboard />}
    //     {activeTab === 'tester' && <ApiTesterScreen />}
    //     {activeTab === 'suites' && <TestSuitesPage />}
    //     {activeTab === 'reports' && <div>Reports Page</div>}
    //     {activeTab === 'settings' && <div>Settings Page</div>}
    //   </div>
    // </div>
  )
}

export default App
