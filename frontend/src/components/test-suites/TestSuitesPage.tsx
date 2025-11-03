import React, {useState} from 'react'
import TestSuites from './TestSuites'
import TestSuiteBuilder from './TestSuiteBuilder'
import ResultsDisplay from '../apiTester/ResultsDisplay'
import Loader from '../Loader'
import Sidebar from '../dashboard/Sidebar'
import './TestSuiteCard'
import './TestSuiteCard.css'
import {Strings} from '../../constants/strings'
import {ReactComponent as Add} from '../../assets/add.svg'
import {ReactComponent as Download} from '../../assets/download.svg'
import {ReactComponent as PlayFill} from '../../assets/play_fill.svg'
import {ReactComponent as Delete} from '../../assets/delete.svg'
import {ReactComponent as Edit} from '../../assets/edit.svg'

interface TestSuitesPageProps {
  onNavigate: (
    tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
  ) => void
  onLogout: () => void
}

const TestSuitesPage: React.FC<TestSuitesPageProps> = ({
  onNavigate,
  onLogout,
}) => {
  // const TestSuitesPage: React.FC = () => {
  const [editingSuite, setEditingSuite] = useState<any | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [response, setResponse] = useState<any[] | null>(null)
  const [report, setReport] = useState<any | null>(null)
  const [logs, setLogs] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSuiteSaved = () => {
    setEditingSuite(null)
    setRefreshKey(oldKey => oldKey + 1)
  }

  const handleRunTests = (results: any[]) => {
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
    setLogs(currentLogs => [
      ...currentLogs,
      {message: 'Test suite completed!', type: 'success'},
    ])
  }

  const handleDownloadReport = () => {
    if (response) {
      const dataStr =
        'data:text/json;charset=utf-8,' +
        encodeURIComponent(JSON.stringify(response, null, 2))
      const downloadAnchorNode = document.createElement('a')
      downloadAnchorNode.setAttribute('href', dataStr)
      downloadAnchorNode.setAttribute('download', 'test_report.json')
      document.body.appendChild(downloadAnchorNode)
      downloadAnchorNode.click()
      downloadAnchorNode.remove()
    }
  }

  const handleDownloadHtmlReport = async () => {
    if (response && report) {
      const res = await fetch('http://localhost:3001/generate-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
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
  }
  const suitesMock = [
    {
      name: 'User Authentication API',
      tests: 24,
      lastRun: '2 minutes ago',
      modified: 'Today at 2:30 PM',
      status: 'passed',
    },
    {
      name: 'Payment Gateway Integration',
      tests: 18,
      lastRun: '15 minutes ago',
      modified: 'Today at 1:45 PM',
      status: 'failed',
    },
    {
      name: 'Product Catalog API',
      tests: 32,
      lastRun: '1 hour ago',
      modified: 'Yesterday at 4:20 PM',
      status: 'passed',
    },
    {
      name: 'Search & Filter Endpoints',
      tests: 15,
      lastRun: '3 hours ago',
      modified: 'Yesterday at 11:30 AM',
      status: 'passed',
    },
    {
      name: 'User Profile Management',
      tests: 20,
      lastRun: '5 hours ago',
      modified: 'Oct 5, 2025',
      status: 'passed',
    },
    {
      name: 'Notification Service',
      tests: 12,
      lastRun: '1 day ago',
      modified: 'Oct 4, 2025',
      status: 'passed',
    },
  ]
  // return (
  //   <div className="test-suite">
  //     <Sidebar onNavigate={onNavigate} onLogout={onLogout} activeTab="suites" />

  //     {isLoading && <Loader />}
  //     <div className="left-column">
  //       <div className="card">
  //         <TestSuites
  //           onRunTests={handleRunTests}
  //           onEditSuite={setEditingSuite}
  //           refreshKey={refreshKey}
  //           setIsLoading={setIsLoading}
  //         />
  //       </div>
  //       <div className="card">
  //         <TestSuiteBuilder
  //           suiteToEdit={editingSuite}
  //           onSuiteSaved={handleSuiteSaved}
  //         />
  //       </div>
  //     </div>
  //     <div className="right-column">
  //       <ResultsDisplay
  //         response={response}
  //         report={report}
  //         logs={logs}
  //         handleDownloadReport={handleDownloadReport}
  //         handleDownloadHtmlReport={handleDownloadHtmlReport}
  //       />
  //     </div>
  //   </div>
  // )
  return (
    // <div className="test-suite-page">
    //   <Sidebar onNavigate={onNavigate} onLogout={onLogout} activeTab="suites" />

    //   <div className="main-content">
    //     {isLoading && <Loader />}

    //     <div className="header">
    //       <h2>Test Suites</h2>
    //       <div className="header-actions">
    //         <button className="import-btn">📤 Import Suite</button>
    //         <button className="create-btn">＋ Create New Suite</button>
    //       </div>
    //     </div>

    //     <p className="subtext">Organize and manage your API test collections</p>

    //     <div className="suite-grid">
    //       <TestSuites
    //         onRunTests={handleRunTests}
    //         onEditSuite={setEditingSuite}
    //         refreshKey={refreshKey}
    //         setIsLoading={setIsLoading}
    //       />
    //     </div>
    //   </div>
    // </div>
    <div className="test-suite-page">
      <Sidebar onNavigate={onNavigate} onLogout={onLogout} activeTab="suites" />

      <div className="main-content">
        {isLoading && <Loader />}

        {/* Header */}
        <div className="header">
          <div>
            <h1 className="test-suite-title">{Strings.TESTSUITE.testSuite}</h1>
            <p className="test-suite-subtitle">
              {Strings.TESTSUITE.OrganizeAndManage}
            </p>
          </div>

          <div className="header-actions">
            <button className="import-btn">
              <Download />
              {Strings.TESTSUITE.importSuite}
            </button>
            {/* <button className="create-btn">
              ＋ {Strings.TESTSUITE.createNewSuite}
            </button> */}
            <button className="new-test-btn">
              <Add />
              {Strings.TESTSUITE.createNewSuite}
            </button>
          </div>
        </div>

        {/* Grid of Test Suites */}

        <div className="suite-grid">
          {suitesMock.map((suite, i) => (
            <div key={i} className="suite-card">
              <div className="suite-card-header">
                <h3 className="suite-title">{suite.name}</h3>
                <span className={`status-badge ${suite.status}`}>
                  {suite.status}
                </span>
              </div>

              <div className="suite-meta">
                <div className="meta-left">
                  <p>
                    {suite.tests} test
                    <br />
                    cases
                  </p>
                </div>
              </div>
              <div
                style={{
                  width: '100%',
                  fontSize: 14,

                  fontWeight: 400,
                  color: '#717182',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <span>{Strings.TESTSUITE.lastRun}</span>
                  <span>{suite.lastRun}</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                    marginTop: 14,
                  }}
                >
                  <span>{Strings.TESTSUITE.lastModified}</span>
                  <span>{suite.modified}</span>
                </div>
              </div>
              <hr />

              <div className="actions">
                <button className="run-btn">
                  <PlayFill />
                  Run
                </button>
                <button className="edit-btn">
                  <Edit />
                  Edit
                </button>
                <button className="delete-btn">
                  <Delete />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TestSuitesPage
