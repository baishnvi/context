import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import UserContextProvider from './context/UserContextProvider'

function App() {
  return (
    <UserContextProvider>
      <div className="container">
        <h1>React with context</h1>

        <div className="card">
          <Login />
        </div>

        <div className="card">
          <Profile />
        </div>
      </div>
    </UserContextProvider>
  )
}

export default App