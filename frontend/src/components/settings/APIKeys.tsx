import React from 'react'
import './APIKeys.css'
import {Strings} from '../../constants/strings'
import {ReactComponent as Add} from '../../assets/add.svg'
import {ReactComponent as Delete} from '../../assets/delete.svg'
import {ReactComponent as Copy} from '../../assets/copy.svg'

const APIKeys: React.FC = () => {
  const apiKeys = [
    {
      name: 'Production API Key',
      key: 'sk_live_****************1234',
      created: 'Oct 1, 2025',
      lastUsed: '2 minutes ago',
    },
    {
      name: 'Development API Key',
      key: 'sk_test_****************5678',
      created: 'Sep 15, 2025',
      lastUsed: '3 days ago',
    },
  ]

  return (
    <div className="api-keys-container">
      <div className="api-keys-header">
        <div>
          <h1
            style={{
              fontSize: 16,
              marginBottom: 3,
              fontWeight: 500,
              color: '#0A0A0A',
            }}
          >
            {Strings.APIKEYS.APIKeys}
          </h1>
          <p
            style={{
              color: '#717182',
              fontSize: 16,
              fontWeight: 400,
              marginTop: 0,
            }}
          >
            {Strings.APIKEYS.ManageYourApi}
          </p>
        </div>
        <button className="create-key-btn">
          <Add />
          {Strings.APIKEYS.CreateNewKey}
        </button>
      </div>

      <div className="api-keys-list">
        {apiKeys.map((apiKey, index) => (
          <div className="api-key-item" key={index}>
            <div className="api-key-details">
              <h3>{apiKey.name}</h3>

              <p className="key-string">{apiKey.key}</p>
              <div className="key-meta">
                <span>
                  {Strings.APIKEYS.Created} {apiKey.created}
                </span>
                <span>
                  {Strings.APIKEYS.LastUsed} {apiKey.lastUsed}
                </span>
              </div>
            </div>
            <div className="api-key-actions">
              <button>
                <Copy />
              </button>
              <button>
                <Delete />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default APIKeys
