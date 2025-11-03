// import React, { useState } from 'react';
// import { unparse } from 'papaparse';
// import ApiForm from './ApiForm';
// import TestCasesList from './TestCasesList';
// import ResultsDisplay from './ResultsDisplay';
// import Sidebar from './dashboard/Sidebar';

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
//   const [response, setResponse] = useState<any>(null)
//   const [loading, setLoading] = useState(false)
//   const [testCases, setTestCases] = useState<any[]>([])
//   const [securityAnalysis, setSecurityAnalysis] = useState<string | null>(null)
//   const [recommendations, setRecommendations] = useState<string | null>(null)
//   const [logs, setLogs] = useState<any[]>([])
//   const [report, setReport] = useState<any>(null)
//   const [runningTests, setRunningTests] = useState(false)
//   const [headers, setHeaders] = useState<string>('')

//   const [apiDetails, setApiDetails] = useState({
//     url: '',
//     method: 'GET',
//     headers: '',
//     body: '',
//     numTestCases: 5,
//     description: '',
//   })

//   const handleSendRequest = async (data: {
//     url: string
//     method: string
//     headers: string
//     body: string
//     numTestCases: number
//     description: string
//   }) => {
//     setLoading(true)
//     setLogs(() => [{message: 'Generating test cases...', type: 'info'}])
//     try {
//       const res = await fetch('http://localhost:3001/api/generate-tests', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(data),
//       })
//       const responseData = await res.json()

//       if (!res.ok || responseData.error) {
//         throw new Error(
//           responseData.error ||
//             'Failed to generate test cases from the server.',
//         )
//       }

//       if (!responseData.testCases || !Array.isArray(responseData.testCases)) {
//         throw new Error('Received an invalid format for test cases.')
//       }

//       setTestCases(
//         responseData.testCases.map((tc: any) => ({
//           ...tc,
//           headers: data.headers,
//         })),
//       )
//       setHeaders(data.headers)
//       setSecurityAnalysis(responseData.securityAnalysis || null)
//       setRecommendations(responseData.recommendations || null)
//       setLogs(currentLogs => [
//         ...currentLogs,
//         {message: 'Test cases generated successfully!', type: 'success'},
//       ])
//     } catch (error: any) {
//       setTestCases([]) // Clear old test cases on error
//       setLogs(currentLogs => [
//         ...currentLogs,
//         {message: error.message, type: 'error'},
//       ])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleAiPayloadGeneration = async () => {
//     setLoading(true)
//     setLogs(currentLogs => [
//       ...currentLogs,
//       {message: 'Generating AI payloads...', type: 'info'},
//     ])
//     try {
//       const res = await fetch('http://localhost:5001/generate-payloads', {
//         method: 'POST',
//         headers: {'Content-Type': 'application/json'},
//         body: JSON.stringify({
//           url: apiDetails.url,
//           method: apiDetails.method,
//           headers: apiDetails.headers,
//           body: apiDetails.body,
//           numTestCases: apiDetails.numTestCases,
//           description: apiDetails.description,
//         }),
//       })
//       const data = await res.json()
//       if (data.error) {
//         throw new Error(data.error)
//       }
//       setTestCases(
//         data.payloads.map((payload: any) => ({
//           ...apiDetails,
//           body: JSON.stringify(payload, null, 2),
//           name: `AI Generated Payload ${Date.now()}`,
//         })),
//       )
//       setLogs(currentLogs => [
//         ...currentLogs,
//         {message: 'AI payloads generated successfully!', type: 'success'},
//       ])
//     } catch (error: any) {
//       setLogs(currentLogs => [
//         ...currentLogs,
//         {message: error.message, type: 'error'},
//       ])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleRunTests = async () => {
//     setRunningTests(true)
//     setLogs(currentLogs => [
//       ...currentLogs,
//       {message: 'Running tests...', type: 'info'},
//     ])
//     try {
//       const testCasesWithHeaders = testCases.map((tc: any) => ({
//         ...tc,
//         body: JSON.stringify(tc.body),
//         headers,
//       }))
//       console.log('Test cases sent to backend:', testCasesWithHeaders)
//       const res = await fetch('http://localhost:3001/run-tests', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({testCases: testCasesWithHeaders}),
//       })
//       const results = await res.json()
//       setResponse(results)
//       const passed = results.filter((r: any) => r.passed).length
//       const failed = results.length - passed
//       const averageResponseTime =
//         results.reduce((acc: number, r: any) => acc + r.responseTime, 0) /
//         results.length
//       setReport({
//         totalTests: results.length,
//         passed,
//         failed,
//         averageResponseTime,
//       })
//       setLogs(currentLogs => [
//         ...currentLogs,
//         {message: 'Tests completed!', type: 'success'},
//       ])
//     } catch (error) {
//       setLogs(currentLogs => [
//         ...currentLogs,
//         {message: 'Failed to run tests.', type: 'error'},
//       ])
//     } finally {
//       setRunningTests(false)
//     }
//   }

//   const handleDownloadReport = () => {
//     if (response) {
//       const dataStr =
//         'data:text/json;charset=utf-8,' +
//         encodeURIComponent(JSON.stringify(response, null, 2))
//       const downloadAnchorNode = document.createElement('a')
//       downloadAnchorNode.setAttribute('href', dataStr)
//       downloadAnchorNode.setAttribute('download', 'test_report.json')
//       document.body.appendChild(downloadAnchorNode)
//       downloadAnchorNode.click()
//       downloadAnchorNode.remove()
//     }
//   }

//   const handleDownloadHtmlReport = async () => {
//     if (response && report) {
//       const res = await fetch('http://localhost:3001/generate-report', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({testCases: response, report}),
//       })
//       const html = await res.text()
//       const blob = new Blob([html], {type: 'text/html'})
//       const url = URL.createObjectURL(blob)
//       const a = document.createElement('a')
//       a.href = url
//       a.download = 'test_report.html'
//       document.body.appendChild(a)
//       a.click()
//       document.body.removeChild(a)
//       URL.revokeObjectURL(url)
//     }
//   }

//   const handleDownloadTestCases = () => {
//     const csvData = testCases.map(tc => ({
//       Description: tc.description,
//       Method: tc.method,
//       URL: tc.url,
//       Body: typeof tc.body === 'string' ? tc.body : JSON.stringify(tc.body),
//       'Expected Status': tc.expectedStatus,
//       Instruction: tc.instruction,
//       Headers:
//         typeof tc.headers === 'string'
//           ? tc.headers
//           : JSON.stringify(tc.headers),
//     }))

//     const csv = unparse(csvData, {
//       header: true,
//     })

//     const blob = new Blob([csv], {type: 'text/csv;charset=utf-8;'})
//     const link = document.createElement('a')
//     const url = URL.createObjectURL(blob)
//     link.setAttribute('href', url)
//     link.setAttribute('download', 'test-cases.csv')
//     link.style.visibility = 'hidden'
//     document.body.appendChild(link)
//     link.click()
//     document.body.removeChild(link)
//   }

//   return (
//     <div className="App">
//       <Sidebar onNavigate={onNavigate} onLogout={onLogout} activeTab="tester" />

//       <header>
//         <h1>AI-Powered API Tester</h1>
//       </header>
//       <main>
//         <div className="left-column">
//           <div className="card">
//             <ApiForm
//               onSendRequest={handleSendRequest}
//               onFileLoaded={setTestCases}
//               loading={loading}
//               onApiDetailsChange={setApiDetails}
//               showAiPayloadGenerator={true}
//               onGenerateAiPayloads={handleAiPayloadGeneration}
//             />
//           </div>
//         </div>
//         <div className="right-column">
//           <div className="card">
//             {loading ? (
//               <div className="loader-container">
//                 <div className="loader"></div>
//               </div>
//             ) : (
//               <TestCasesList
//                 testCases={testCases}
//                 onRunTests={handleRunTests}
//                 runningTests={runningTests}
//                 onDownloadTestCases={handleDownloadTestCases}
//               />
//             )}
//           </div>
//           <ResultsDisplay
//             response={response}
//             report={report}
//             logs={logs}
//             handleDownloadReport={handleDownloadReport}
//             handleDownloadHtmlReport={handleDownloadHtmlReport}
//           />
//           {securityAnalysis && (
//             <div className="card">
//               <h2>Security Analysis</h2>
//               <p>{securityAnalysis}</p>
//             </div>
//           )}
//           {recommendations && (
//             <div className="card">
//               <h2>Recommendations</h2>
//               <p>{recommendations}</p>
//             </div>
//           )}
//         </div>
//       </main>
//     </div>
//   )
// }

// export default ApiTesterScreen

import React, {useState} from 'react'
import {unparse} from 'papaparse'
import ApiForm from './apiTester/ApiForm'
import TestCasesList from './apiTester/TestCasesList'
import ResultsDisplay from './apiTester/ResultsDisplay'
import Sidebar from './dashboard/Sidebar'

interface ApiTesterScreenProps {
  onNavigate: (
    tab: 'dashboard' | 'tester' | 'suites' | 'reports' | 'settings',
  ) => void
  onLogout: () => void
}

const ApiTester: React.FC<ApiTesterScreenProps> = ({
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

  // --- Handlers ---
  const addLog = (message: string, type: 'info' | 'success' | 'error') => {
    setLogs(current => [...current, {message, type}])
  }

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
    <div className="App" style={{display: 'flex'}}>

      <div
        className="main-content"
        style={{flex: 1, padding: '1rem', display: 'flex', gap: '1rem'}}
      >
        <div className="left-column" style={{flex: 1}}>
          <div className="card">
            <ApiForm
              onSendRequest={handleSendRequest}
              onFileLoaded={setTestCases}
              loading={loading}
              onApiDetailsChange={setApiDetails}
              showAiPayloadGenerator
              onGenerateAiPayloads={handleAiPayloadGeneration}
            />
          </div>
        </div>

        <div className="right-column" style={{flex: 1}}>
          <div className="card">
            {loading ? (
              <div className="loader-container">
                <div className="loader"></div>
              </div>
            ) : (
              <TestCasesList
                testCases={testCases}
                onRunTests={handleRunTests}
                runningTests={runningTests}
                onDownloadTestCases={handleDownloadTestCases}
              />
            )}
          </div>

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
  )
}

export default ApiTester
