// import React, {useState, useEffect} from 'react'
// import './Dashboard.css'
// import Sidebar from '../dashboard/Sidebar'
// import MetricCard from '../dashboard/MetricCard'
// import {TabType} from '../../types/index'
// import {Strings} from '../../constants/strings'
// import {ReactComponent as Add} from '../../assets/add.svg'
// import {ReactComponent as ApiTester} from '../../assets/apiTester.svg'
// import {ReactComponent as Play} from '../../assets/play.svg'
// import {ReactComponent as Timer} from '../../assets/timer.svg'
// import {ReactComponent as Right} from '../../assets/right.svg'
// import {ReactComponent as Fail} from '../../assets/fail.svg'

// interface ApiTesterScreenProps {
//   onNavigate: (
//     tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
//   ) => void
//   onLogout: () => void
// }

// const ApiTesterScreen: React.FC<ApiTesterScreenProps> = ({
//   onNavigate,
//   onLogout,
// }) => {
//   const [isLoading, setIsLoading] = useState(true)
//   const [metrics, setMetrics] = useState({
//     totalSuites: 0,
//     testsRunToday: 0,
//     lastRunStatus: 0,
//     avgResponseTime: 0,
//   })

//   const [recentTestSuites] = useState([
//     {
//       name: 'User Authentication API',
//       testCases: 24,
//       lastRun: '2 minutes ago',
//       passRate: 100,
//       status: 'passed',
//     },
//     {
//       name: 'Payment Gateway Integration',
//       testCases: 18,
//       lastRun: '15 minutes ago',
//       passRate: 83.3,
//       status: 'failed',
//     },
//     {
//       name: 'Product Catalog API',
//       testCases: 32,
//       lastRun: '1 hour ago',
//       passRate: 96.8,
//       status: 'passed',
//     },
//     {
//       name: 'Search & Filter Endpoints',
//       testCases: 15,
//       lastRun: '3 hours ago',
//       passRate: 100,
//       status: 'passed',
//     },
//   ])

//   // Simulate loading data
//   useEffect(() => {
//     const loadDashboardData = async () => {
//       setIsLoading(true)
//       // Simulate API call
//       setTimeout(() => {
//         setMetrics({
//           totalSuites: 12,
//           testsRunToday: 1247,
//           lastRunStatus: 98.2,
//           avgResponseTime: 142,
//         })
//         setIsLoading(false)
//       }, 1000)
//     }

//     loadDashboardData()
//   }, [])

//   return (
//     <div className="dashboard">
//       <Sidebar onNavigate={onNavigate} onLogout={onLogout} activeTab="tester" />

//       {/* Main Content */}
//       <div className="main-content">
//         <div className="dashboard-header">
//           <div>
//             <h1 className="dashboard-title">{Strings.DASHBOARD.dashboard}</h1>
//             <p className="dashboard-subtitle">
//               {Strings.DASHBOARD.monitorYourAPI}
//             </p>
//           </div>
//           <button className="new-test-btn">
//             <Add />
//             {Strings.DASHBOARD.newTest}
//           </button>
//         </div>

//         {/* Metrics Cards */}
//         <div className="metrics-grid">
//           <MetricCard
//             title="Total Suites"
//             value={metrics.totalSuites}
//             color="blue"
//             isLoading={isLoading}
//             icon={<ApiTester color={'#2B7FFF'} />}
//           />
//           <MetricCard
//             title="Tests Run Today"
//             value={metrics.testsRunToday.toLocaleString()}
//             color="green"
//             isLoading={isLoading}
//             icon={<Play />}
//           />
//           <MetricCard
//             title="Last Run Status"
//             value={`${metrics.lastRunStatus}%`}
//             color="green"
//             isLoading={isLoading}
//             icon={<Right />}
//           />
//           <MetricCard
//             title="Avg Response Time"
//             value={`${metrics.avgResponseTime}ms`}
//             color="purple"
//             isLoading={isLoading}
//             icon={<Timer />}
//           />
//         </div>

//         {/* Recent Test Suites */}
//         <div className="recent-suites">
//           <div className="recent-suites-header">
//             <h2 className="recent-suites-title">
//               {Strings.DASHBOARD.RecentTestSuites}
//             </h2>
//             <button className="view-all-btn">View All</button>
//           </div>

//           <div className="test-suites-list">
//             {recentTestSuites.map((suite, index) => (
//               <div key={index} className="test-suite-item">
//                 <div className="suite-info">
//                   <h3 className="suite-name">{suite.name}</h3>
//                   <p className="suite-details">
//                     {suite.testCases} test cases • Last run {suite.lastRun}
//                   </p>
//                 </div>

//                 <div className="suite-stats">
//                   <div className="pass-rate-container">
//                     <span className="pass-rate-title">Pass Rate</span>{' '}
//                     {/* title above */}
//                     <span className="pass-rate">{suite.passRate}%</span>
//                   </div>
//                   {/* <span className="pass-rate">{suite.passRate}%</span> */}
//                   <span className={`status-badge ${suite.status}`}>
//                     {suite.status === 'passed' ? <Right /> : <Fail />}
//                     {suite.status}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ApiTesterScreen
import React, {useState} from 'react'
import {unparse} from 'papaparse'
import ApiForm from './ApiForm'
import TestCasesList from './TestCasesList'
import ResultsDisplay from './ResultsDisplay'
import Sidebar from '../dashboard/Sidebar'
import './ApiTester.css'
import { Strings } from '../../constants/strings'
interface ApiTesterScreenProps {
  onNavigate: (
    tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
  ) => void
  onLogout: () => void
}

const ApiTesterScreen: React.FC<ApiTesterScreenProps> = ({
  onNavigate,
  onLogout,
}) => {
  // --- State ---
  const [response, setResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [testCases, setTestCases] = useState<any[]>([])
  const [securityAnalysis, setSecurityAnalysis] = useState<string | null>(null)
  const [recommendations, setRecommendations] = useState<string | null>(null)
  const [logs, setLogs] = useState<any[]>([])
  const [report, setReport] = useState<any>(null)
  const [runningTests, setRunningTests] = useState(false)
  const [headers, setHeaders] = useState<string>('')

  const [apiDetails, setApiDetails] = useState({
    url: '',
    method: 'GET',
    headers: '',
    body: '',
    numTestCases: 5,
    description: '',
  })

  // --- Helpers ---
  const addLog = (message: string, type: 'info' | 'success' | 'error') => {
    setLogs(current => [...current, {message, type}])
  }

  // --- Handlers ---
  const handleSendRequest = async (data: typeof apiDetails) => {
    setLoading(true)
    setLogs([{message: 'Generating test cases...', type: 'info'}])
    try {
      const res = await fetch('http://localhost:3001/api/generate-tests', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
      })
      const responseData = await res.json()

      if (!res.ok || responseData.error) {
        throw new Error(responseData.error || 'Failed to generate test cases.')
      }

      if (!Array.isArray(responseData.testCases)) {
        throw new Error('Invalid test cases format received.')
      }

      setTestCases(
        responseData.testCases.map((tc: any) => ({
          ...tc,
          headers: data.headers,
        })),
      )
      setHeaders(data.headers)
      setSecurityAnalysis(responseData.securityAnalysis || null)
      setRecommendations(responseData.recommendations || null)
      addLog('Test cases generated successfully!', 'success')
    } catch (err: any) {
      setTestCases([])
      addLog(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleAiPayloadGeneration = async () => {
    setLoading(true)
    addLog('Generating AI payloads...', 'info')
    try {
      const res = await fetch('http://localhost:5001/generate-payloads', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(apiDetails),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)

      setTestCases(
        data.payloads.map((payload: any) => ({
          ...apiDetails,
          body: JSON.stringify(payload, null, 2),
          name: `AI Generated Payload ${Date.now()}`,
        })),
      )
      addLog('AI payloads generated successfully!', 'success')
    } catch (err: any) {
      addLog(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleRunTests = async () => {
    setRunningTests(true)
    addLog('Running tests...', 'info')
    try {
      const testCasesWithHeaders = testCases.map(tc => ({
        ...tc,
        body: typeof tc.body === 'string' ? tc.body : JSON.stringify(tc.body),
        headers,
      }))

      const res = await fetch('http://localhost:3001/run-tests', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({testCases: testCasesWithHeaders}),
      })
      const results = await res.json()
      setResponse(results)

      const passed = results.filter((r: any) => r.passed).length
      const failed = results.length - passed
      const averageResponseTime =
        results.reduce((acc: number, r: any) => acc + r.responseTime, 0) /
        results.length

      setReport({
        totalTests: results.length,
        passed,
        failed,
        averageResponseTime,
      })
      addLog('Tests completed!', 'success')
    } catch {
      addLog('Failed to run tests.', 'error')
    } finally {
      setRunningTests(false)
    }
  }

  const handleDownloadReport = () => {
    if (!response) return
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(response, null, 2))
    const a = document.createElement('a')
    a.href = dataStr
    a.download = 'test_report.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const handleDownloadHtmlReport = async () => {
    if (!response || !report) return
    const res = await fetch('http://localhost:3001/generate-report', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({testCases: response, report}),
    })
    const html = await res.text()
    const blob = new Blob([html], {type: 'text/html'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'test_report.html'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleDownloadTestCases = () => {
    const csvData = testCases.map(tc => ({
      Description: tc.description,
      Method: tc.method,
      URL: tc.url,
      Body: typeof tc.body === 'string' ? tc.body : JSON.stringify(tc.body),
      'Expected Status': tc.expectedStatus,
      Instruction: tc.instruction,
      Headers:
        typeof tc.headers === 'string'
          ? tc.headers
          : JSON.stringify(tc.headers),
    }))
    const csv = unparse(csvData, {header: true})
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'test-cases.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  // --- Layout ---
  return (
    <div className="apiTester">
      {/* Sidebar */}
      <Sidebar onNavigate={onNavigate} onLogout={onLogout} activeTab="tester" />

      {/* Main Content */}
      <div
      // className="main-content"
      // style={{
      //   flex: 1,
      //   padding: '24px',
      //   display: 'flex',
      //   flexDirection: 'column',
      //   gap: '24px',
      //   overflowY: 'auto',
      // }}
      >
        <div
          // className="columns"
          style={{display: 'flex', gap: '24px', flex: 1,background:'white'}}
        >
          {/* Left Column */}

          <div className="left-half">
            <ApiForm
              onSendRequest={handleSendRequest}
              onFileLoaded={setTestCases}
              loading={loading}
              onApiDetailsChange={setApiDetails}
              showAiPayloadGenerator
              onGenerateAiPayloads={handleAiPayloadGeneration}
            />
          </div>

          <div
            className="right-half"
           
          >
            <TestCasesList
              testCases={testCases}
              onRunTests={handleRunTests}
              runningTests={runningTests}
              onDownloadTestCases={handleDownloadTestCases}
            />

            <ResultsDisplay
              response={response}
              report={report}
              logs={logs}
              handleDownloadReport={handleDownloadReport}
              handleDownloadHtmlReport={handleDownloadHtmlReport}
            />

            {securityAnalysis && (
              <div className="card">
                <h2>Security Analysis</h2>
                <p>{securityAnalysis}</p>
              </div>
            )}

            {recommendations && (
              <div className="card">
                <h2>Recommendations</h2>
                <p>{recommendations}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ApiTesterScreen
