import React, {useState} from 'react'
import Login from './Login'
import Register from './Register'
import './Auth.css'
import {Strings} from '../../constants/strings'
import {ReactComponent as Container} from '../../assets/container.svg'
import {ReactComponent as Smily} from '../../assets/smily.svg'
import {ReactComponent as Infinity} from '../../assets/infinity.svg'

interface AuthProps {
  onLogin: (token: string) => void
}

const Auth: React.FC<AuthProps> = ({onLogin}) => {
  const [showLogin, setShowLogin] = useState(true)

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="left-content">
          {/* <div className="logo">🤖</div> */}
          {/* <div className="App">
            <img src={container} alt="" />
          </div> */}
          <Container width={50} height={50} color={'white'} />
          <h1>
            {Strings.WELCOME.testl} <span>∞</span>p
          </h1>
          <p>{Strings.WELCOME.infinity}</p>
          <small>{Strings.WELCOME.aiPower}</small>
        </div>
      </div>
      {/* <div className="auth-card card">
        {showLogin ? (
          <Login onLogin={onLogin} />
        ) : (
          <Register onRegister={() => setShowLogin(true)} />
        )}
        <button
          className="auth-toggle-button"
          onClick={() => setShowLogin(!showLogin)}
        >
          {showLogin
            ? 'Need an account? Register'
            : 'Already have an account? Login'}
        </button>
      </div> */}
      {/* <div className="auth-card card">
        {showLogin ? (
          <Login onLogin={onLogin} />
        ) : (
          <Register onRegister={() => setShowLogin(true)} />
        )}

        <button
          className="auth-toggle-button"
          onClick={() => setShowLogin(!showLogin)}
        >
          {showLogin
            ? 'Need an account? Register'
            : 'Already have an account? Login'}
        </button>
      </div> */}
      <div className="auth-card">
        <div className="auth-header">
          <div className="logo-container">
            <Smily width={50} height={50} />
            <h1 className="logo-text">
              {Strings.WELCOME.testl}
              {/* <span className="infinity"> */}
                <Infinity width={15} height={15} />
              {/* </span> */}
              p
            </h1>
          </div>

          <p>{Strings.WELCOME.welcomeBack}</p>

          <div className="toggle-tabs">
            <button
              className={showLogin ? 'active' : ''}
              onClick={() => setShowLogin(true)}
            >
              {Strings.LOGIN.login}
            </button>
            <button
              className={!showLogin ? 'active' : ''}
              onClick={() => setShowLogin(false)}
            >
              {Strings.REGISTER.register}
            </button>
          </div>
        </div>

        {showLogin ? (
          <Login onLogin={onLogin} />
        ) : (
          <Register onRegister={() => setShowLogin(true)} />
        )}
      </div>
    </div>
  )
}

export default Auth
