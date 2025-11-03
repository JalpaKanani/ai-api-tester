import React, {useState, useEffect} from 'react'
import TextareaAutosize from 'react-textarea-autosize'
import CsvUpload from '../CsvUpload'
import CurlImportModal from '../modals/CurlImportModal'
import {Strings} from '../../constants/strings'

interface ApiFormProps {
  onSendRequest: (data: {
    url: string
    method: string
    headers: string
    body: string
    numTestCases: number
    description: string
  }) => void
  onFileLoaded: (data: any[]) => void
  loading: boolean
  showAiPayloadGenerator?: boolean
  onApiDetailsChange: (details: {
    url: string
    method: string
    headers: string
    body: string
    numTestCases: number
    description: string
  }) => void
  onGenerateAiPayloads: () => void
}

const ApiForm: React.FC<ApiFormProps> = ({
  onSendRequest,
  onFileLoaded,
  loading,
  showAiPayloadGenerator = false,
  onApiDetailsChange,
  onGenerateAiPayloads,
}) => {
  const [url, setUrl] = useState('')
  const [method, setMethod] = useState('GET')
  const [headers, setHeaders] = useState('')
  const [body, setBody] = useState('')
  const [numTestCases, setNumTestCases] = useState(5)
  const [description, setDescription] = useState('')
  const [isCurlModalOpen, setIsCurlModalOpen] = useState(false)

  // Notify parent component of state changes
  useEffect(() => {
    onApiDetailsChange({url, method, headers, body, numTestCases, description})
  }, [
    url,
    method,
    headers,
    body,
    numTestCases,
    description,
    onApiDetailsChange,
  ])

  const parseCurlCommand = (curlCommand: string) => {
    if (curlCommand) {
      try {
        const urlRegex = /'([^']*)'/
        const urlMatch = curlCommand.match(urlRegex)
        if (urlMatch) {
          setUrl(urlMatch[1])
        }

        const methodRegex = /(?:-X|--request)\s+([A-Z]+)/
        const methodMatch = curlCommand.match(methodRegex)
        if (methodMatch) {
          setMethod(methodMatch[1])
        } else if (curlCommand.includes('--data-raw')) {
          setMethod('POST')
        }

        const headersRegex = /(?:-H|--header)\s+'([^']*)'/g
        const headersObject: {[key: string]: string} = {}
        let match
        while ((match = headersRegex.exec(curlCommand)) !== null) {
          const [key, value] = match[1].split(/:\s*/)
          headersObject[key] = value
        }
        setHeaders(JSON.stringify(headersObject, null, 2))

        const dataRawIndex = curlCommand.indexOf('--data-raw')
        if (dataRawIndex !== -1) {
          let bodyStr = curlCommand
            .substring(dataRawIndex + '--data-raw'.length)
            .trim()
          if (
            (bodyStr.startsWith("'") && bodyStr.endsWith("'")) ||
            (bodyStr.startsWith('"') && bodyStr.endsWith('"'))
          ) {
            bodyStr = bodyStr.substring(1, bodyStr.length - 1)
          }
          setBody(bodyStr)
        }
      } catch (error) {
        console.error('Failed to parse cURL command:', error)
        alert('Invalid cURL command.')
      }
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSendRequest({url, method, headers, body, numTestCases, description})
  }

  return (
    <div>
      <h2 className="heading">{Strings.APTEST.apiTestCase}</h2>
      <h2 className="sub-heading">{Strings.APTEST.configureYourApi}</h2>

      <form className="api-form" onSubmit={handleSubmit}>
        <h2
          style={{
            fontWeight: 400,
            fontSize: 16,
            borderBottom: 0,
            color: '#0A0A0A',
            margin: 0,
            padding: 0,
          }}
        >
          {Strings.APTEST.requestConfiguration}
        </h2>
        <label htmlFor="method">{Strings.APTEST.htmlMethod}</label>
        <select
          id="method"
          value={method}
          className="custom-select"
          onChange={e => setMethod(e.target.value)}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <label htmlFor="url">{Strings.APTEST.URL}</label>

        <input
          id="url"
          type="text"
          value={url}
          className="custom-select"
          onChange={e => setUrl(e.target.value)}
          placeholder="https://api.example.com/auth/login"
          required
        />

        <label htmlFor="headers">{Strings.APTEST.headerJson}</label>
        <TextareaAutosize
          id="headers"
          value={headers}
          className="custom-select"
          onChange={e => setHeaders(e.target.value)}
          placeholder='{ "Authorization": "Bearer YOUR_TOKEN" }'
          minRows={2}
        />

        <label htmlFor="body">{Strings.APTEST.requestBodyJson}</label>
        <TextareaAutosize
          id="body"
          value={body}
          className="custom-select"
          onChange={e => setBody(e.target.value)}
          placeholder='{\n  "key": "value"\n}'
          minRows={3}
        />

        <label htmlFor="numTestCases">{Strings.APTEST.numbersOfTestCase}</label>
        <input
          id="numTestCases"
          type="number"
          className="custom-select"
          value={numTestCases}
          onChange={e => setNumTestCases(parseInt(e.target.value, 10))}
          min="1"
          max="20"
        />

        <label htmlFor="description">{Strings.APTEST.aiContext}</label>
        <textarea
          id="description"
          className="custom-select"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe what this endpoint does and any specific scenarios you want to test..."
        />

        <div
          className="button-group"
          style={{display: 'flex', gap: '10px', alignItems: 'center'}}
        >
          <CsvUpload onFileLoaded={onFileLoaded} />
          <div className="curl-import">
            {/* <label>Import from cURL</label> */}
            <button type="button" onClick={() => setIsCurlModalOpen(true)}>
              {Strings.APTEST.importCurl}
            </button>
          </div>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? <div className="loader" /> : 'Generate Test Cases'}
        </button>
        {/* {showAiPayloadGenerator && (
          <button type="button" onClick={onGenerateAiPayloads} disabled={loading}>
            Generate AI Payloads
          </button>
        )} */}
      </form>
      <CurlImportModal
        isOpen={isCurlModalOpen}
        onClose={() => setIsCurlModalOpen(false)}
        onImport={parseCurlCommand}
      />
    </div>
  )
}

export default ApiForm
