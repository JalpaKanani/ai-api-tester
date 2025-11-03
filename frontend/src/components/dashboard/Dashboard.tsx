import React, {useState, useEffect} from 'react'
import './Dashboard.css'
import Sidebar from './Sidebar'
import MetricCard from './MetricCard'
import {TabType} from '../../types/index'
import {Strings} from '../../constants/strings'
import {ReactComponent as Add} from '../../assets/add.svg'
import {ReactComponent as ApiTester} from '../../assets/apiTester.svg'
import {ReactComponent as Play} from '../../assets/play.svg'
import {ReactComponent as Timer} from '../../assets/timer.svg'
import {ReactComponent as Right} from '../../assets/right.svg'
import {ReactComponent as Fail} from '../../assets/fail.svg'

interface DashboardProps {
  onNavigate: (
    tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
  ) => void
  onLogout: () => void
}

const Dashboard: React.FC<DashboardProps> = ({onNavigate, onLogout}) => {
  const [isLoading, setIsLoading] = useState(true)
  const [metrics, setMetrics] = useState({
    totalSuites: 0,
    testsRunToday: 0,
    lastRunStatus: 0,
    avgResponseTime: 0,
  })

  const [recentTestSuites] = useState([
    {
      name: 'User Authentication API',
      testCases: 24,
      lastRun: '2 minutes ago',
      passRate: 100,
      status: 'passed',
    },
    {
      name: 'Payment Gateway Integration',
      testCases: 18,
      lastRun: '15 minutes ago',
      passRate: 83.3,
      status: 'failed',
    },
    {
      name: 'Product Catalog API',
      testCases: 32,
      lastRun: '1 hour ago',
      passRate: 96.8,
      status: 'passed',
    },
    {
      name: 'Search & Filter Endpoints',
      testCases: 15,
      lastRun: '3 hours ago',
      passRate: 100,
      status: 'passed',
    },
  ])

  // Simulate loading data
  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true)
      // Simulate API call
      setTimeout(() => {
        setMetrics({
          totalSuites: 12,
          testsRunToday: 1247,
          lastRunStatus: 98.2,
          avgResponseTime: 142,
        })
        setIsLoading(false)
      }, 1000)
    }

    loadDashboardData()
  }, [])

  return (
    <div className="dashboard">
      <Sidebar
        onNavigate={onNavigate}
        onLogout={onLogout}
        activeTab="dashboard"
      />

      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">{Strings.DASHBOARD.dashboard}</h1>
            <p className="dashboard-subtitle">
              {Strings.DASHBOARD.monitorYourAPI}
            </p>
          </div>
          <button className="new-test-btn">
            <Add />
            {Strings.DASHBOARD.newTest}
          </button>
        </div>

        {/* Metrics Cards */}
        <div className="metrics-grid">
          <MetricCard
            title="Total Suites"
            value={metrics.totalSuites}
            color="blue"
            isLoading={isLoading}
            icon={<ApiTester color={'#2B7FFF'} />}
          />
          <MetricCard
            title="Tests Run Today"
            value={metrics.testsRunToday.toLocaleString()}
            color="green"
            isLoading={isLoading}
            icon={<Play />}
          />
          <MetricCard
            title="Last Run Status"
            value={`${metrics.lastRunStatus}%`}
            color="green"
            isLoading={isLoading}
            icon={<Right />}
          />
          <MetricCard
            title="Avg Response Time"
            value={`${metrics.avgResponseTime}ms`}
            color="purple"
            isLoading={isLoading}
            icon={<Timer />}
          />
        </div>

        {/* Recent Test Suites */}
        <div className="recent-suites">
          <div className="recent-suites-header">
            <h2 className="recent-suites-title">
              {Strings.DASHBOARD.RecentTestSuites}
            </h2>
            <button className="view-all-btn">View All</button>
          </div>

          <div className="test-suites-list">
            {recentTestSuites.map((suite, index) => (
              <div key={index} className="test-suite-item">
                <div className="suite-info">
                  <h3 className="suite-name">{suite.name}</h3>
                  <p className="suite-details">
                    {suite.testCases} test cases • Last run {suite.lastRun}
                  </p>
                </div>

                <div className="suite-stats">
                  <div className="pass-rate-container">
                    <span className="pass-rate-title">Pass Rate</span>{' '}
                    {/* title above */}
                    <span className="pass-rate">{suite.passRate}%</span>
                  </div>
                  {/* <span className="pass-rate">{suite.passRate}%</span> */}
                  <span className={`status-badge ${suite.status}`}>
                    {suite.status === 'passed' ? <Right /> : <Fail />}
                    {suite.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
