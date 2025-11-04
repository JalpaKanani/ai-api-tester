import React from 'react'

interface TestCase {
  description: string
  method: string
  url: string
  body: any
  expectedStatus: number
  instruction?: string
}

interface TestCasesListProps {
  testCases: TestCase[]
  onRunTests: () => void
  runningTests: boolean
  onDownloadTestCases: () => void
}

const TestCasesList: React.FC<TestCasesListProps> = ({
  testCases,
  onRunTests,
  runningTests,
  onDownloadTestCases,
}) => {
  return (
    <div className="test-cases-widget">
      <div className="test-cases-widget-header">
        <h2>Generated Test Cases</h2>
        {testCases.length > 0 && (
          <span className="test-cases-count">{testCases.length} cases</span>
        )}
      </div>

      <div className="button-group">
        <button
          onClick={onRunTests}
          disabled={runningTests || testCases.length === 0}
        >
          {runningTests ? <div className="loader" /> : 'Run All Tests'}
        </button>
        <button onClick={onDownloadTestCases} disabled={testCases.length === 0}>
          Download Testcases
        </button>
      </div>

      {testCases.length > 0 && (
        <div className="test-cases-list">
          {testCases.map((testCase, index) => (
            <div key={index} className="test-case-item-card">
              <div className="test-case-item-header">
                <span className="test-case-method">{testCase.method}</span>
                <span className="test-case-index">#{index + 1}</span>
              </div>
              <div className="test-case-description">
                {testCase.description}
              </div>
              <div className="test-case-url">{testCase.url}</div>
              {testCase.expectedStatus && (
                <div className="test-case-status">
                  Expected: {testCase.expectedStatus}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {testCases.length === 0 && (
        <div className="test-cases-empty">
          <p>
            No test cases generated yet. Fill in the form and click "Generate
            Test Cases" to get started.
          </p>
        </div>
      )}
    </div>
  )
}

export default TestCasesList
