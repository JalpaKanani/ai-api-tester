

import React from 'react'
import './WelcomeModal.css'
import {ReactComponent as File} from '../../assets/file.svg'
import {ReactComponent as Curl} from '../../assets/curl.svg'
import {ReactComponent as Manual} from '../../assets/manual.svg'
import {ReactComponent as Container} from '../../assets/container.svg'
import {Strings} from '../../constants/strings'

interface WelcomeModalProps {
  onClose: () => void
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({onClose}) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <div className="modal-header">
          <div className="modal-logo">
            <Container color={'#00E676'} />
          </div>

          <h2 className="modal-title">
            👋 {Strings.WELCOME.welcomeTo}
            {Strings.WELCOME.testl} <span>∞</span>p
          </h2>
          <p className="modal-subtitle">
            {Strings.WELCOME.YourCopilotForAllTests}
          </p>
        </div>
        <div className="modal-options">
          <div className="option-card">
            <div className="option-icon">
              <Curl height={82} width={70} />
            </div>
            <h3 className="option-title">{Strings.WELCOME.ImportFromCurl}</h3>
            <p className="option-description">{Strings.WELCOME.PastCurl}</p>
          </div>
          <div className="option-card">
            <div className="option-icon">
              <Manual height={82} width={70} />
            </div>
            <h3 className="option-title">{Strings.WELCOME.CreateManualTest}</h3>
            <p className="option-description">
              {Strings.WELCOME.BuildYourTestCase}
            </p>
          </div>
          <div className="option-card">
            <div className="option-icon">
              <File height={82} width={70} />
            </div>
            <h3 className="option-title">
              {Strings.WELCOME.ExploreSampleProject}
            </h3>
            <p className="option-description">
              {Strings.WELCOME.GetStartedQuickly}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WelcomeModal
