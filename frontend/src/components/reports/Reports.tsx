import React, {useState, useEffect} from 'react'
import './Reports.css'
import {Strings} from '../../constants/strings'
import {ReactComponent as Rerun} from '../../assets/refresh.svg'
import {ReactComponent as Export} from '../../assets/export.svg'
import {ReactComponent as PDF} from '../../assets/pdf.svg'

import Sidebar from '../dashboard/Sidebar'
import PassFailChart from './PassFailChart'

interface ReportsScreenProps {
  onNavigate: (
    tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
  ) => void
  onLogout: () => void
}

const ReportsScreen: React.FC<ReportsScreenProps> = ({
  onNavigate,
  onLogout,
}) => {
  const [isLoading, setIsLoading] = useState(false)

  // Mock data for the dashboard
  const metrics = {
    totalTests: 1247,
    passRate: 94.2,
    avgLatency: 142,
    errorCount: 72,
  }

  const chartData = {
    passed: 1175,
    failed: 72,
    passPercentage: 94.2,
  }

  const endpointData = [
    {endpoint: '/auth/login', latency: 120},
    {endpoint: '/user/profile', latency: 95},
    {endpoint: '/products', latency: 180},
    {endpoint: '/orders', latency: 220},
    {endpoint: '/search', latency: 280},
  ]

  const failuresData = [
    {
      endpoint: '/api/auth/refresh',
      failures: 24,
      errorType: '401 Unauthorized',
    },
    {endpoint: '/api/data', failures: 18, errorType: '404 Not Found'},
    {
      endpoint: '/api/upload',
      failures: 15,
      errorType: '500 Server Error',
    },
    {
      endpoint: '/api/payment',
      failures: 10,
      errorType: 'Timeout',
    },
    {
      endpoint: '/api/webhook',
      failures: 5,
      errorType: 'Connection Error',
    },
  ]

  return (
    <div className="reports">
      <Sidebar
        onNavigate={onNavigate}
        onLogout={onLogout}
        activeTab="reports"
      />

      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div>
            <h1 className="title">{Strings.REPORTS.reports}</h1>
            <p className="subtext">{Strings.REPORTS.analyticsAndInsights}</p>
          </div>

          <div className="header-actions">
            <button className="action-btn rerun-btn">
              <Rerun />
              {Strings.REPORTS.rerunFailed}
            </button>
            <button className="action-btn export-btn">
              <Export />
              {Strings.REPORTS.exportCSV}
            </button>
            <button className="action-btn export-pdf-btn">
              <PDF />
              Export PDF
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card">
            <h3>Total Tests</h3>
            <div className="metric-value">
              {metrics.totalTests.toLocaleString()}
              <div className="metric-change positive">
                +12.3% from last week
              </div>
            </div>
          </div>

          <div className="metric-card">
            <h3>Pass Rate</h3>
            <div className="metric-value">
              {metrics.passRate}%
              <div className="metric-change positive">+2.1% from last week</div>
            </div>
          </div>

          <div className="metric-card">
            <h3>Avg Latency</h3>
            <div className="metric-value">
              {metrics.avgLatency}ms
              <div className="metric-change negative">-8ms from last week</div>
            </div>
          </div>

          <div className="metric-card">
            <h3>Error Count</h3>
            <div className="metric-value">
              {metrics.errorCount}
              <div className="metric-change positive">-15 from last week</div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          {/* <div className="chart-card">
            <h3>Pass vs Fail Distribution</h3>
            <div className="donut-chart">
              <div className="chart-center">
                <div className="center-text">{chartData.passPercentage}%</div>
                <div className="center-subtext">Pass Rate</div>
              </div>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color passed"></div>
                  <span>
                    Passed: {chartData.passed} ({chartData.passPercentage}%)
                  </span>
                </div>
                <div className="legend-item">
                  <div className="legend-color failed"></div>
                  <span>
                    Failed: {chartData.failed} ({100 - chartData.passPercentage}
                    %)
                  </span>
                </div>
              </div>
            </div>
          </div> */}
          <PassFailChart passed={1175} failed={72} />
          <div className="chart-card">
            <h3>Average Response Times by Endpoint</h3>
            <div className="bar-chart">
              <div className="chart-y-axis">
                <span>320ms</span>
                <span>240ms</span>
                <span>160ms</span>
                <span>80ms</span>
                <span>0ms</span>
              </div>
              <div className="chart-bars">
                {endpointData.map((item, index) => (
                  <div key={index} className="bar-container">
                    <div
                      className="bar"
                      style={{height: `${(item.latency / 320) * 100}%`}}
                    ></div>
                    <div className="bar-label">{item.endpoint}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Failures Table */}
        <div className="failures-section">
          <h3>{Strings.REPORTS.FailuresByEndpoint}</h3>
          <div className="failures-table">
            <div className="table-header">
              <div>Endpoint</div>
              <div>Failures</div>
              <div>Error Type</div>
              <div>Actions</div>
            </div>
            {failuresData.map((item, index) => (
              <div key={index} className="table-row">
                <div className="endpoint" data-label="Endpoint">{item.endpoint}</div>
                <div className="failures" data-label="Failures">
                  <span className="failure-badge">{item.failures}</span>
                </div>
                <div className="error-type" data-label="Error Type">{item.errorType}</div>
                <div className="actions" data-label="Actions">
                  <button className="view-details-btn">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportsScreen
