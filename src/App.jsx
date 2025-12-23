
import './App.css'
import { AuthProvider, useAuth } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './Layout/Navigation';
import Login from './Auth/Login';
import Register from './Auth/Register';
import Dashboard from './Dashboard/Dashboard';


// pratected router component  (routers tika validate kr gann )
function ProttectedRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

// public router component -  redirect  if ogged in
function PublicRoute({ children }) {
  const { currentUser } = useAuth();
  return !currentUser ? children : <Navigate to="/dashboard" />;
}
 
function Home() {
  const { currentUser } = useAuth();

  return (
   <div className="home-container">
    <div className="hero-section">
      <h1>welcome to registration</h1>
      <p>Modern registration and authentication system </p>
      {!currentUser && (
        <div className="hero-button">
          <a href="register" className='btn btn-primary'>get Started</a>
          <a href="/login" className='btn btn-secoundary'>Sign In</a>
        </div>
      )}
    </div>
   </div>
  )
 }

function App() {

  return (
   <Router>
    <AuthProvider>
      {/* App routes go here  */}
      <div className="app">
        <Navigation />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={
            <PublicRoute>
              <Login />
              </PublicRoute>
            } />
             <Route path='/register' element={
            <PublicRoute>
              <Register />
              </PublicRoute>
            } />
             <Route path='/dashboard' element={
            <PublicRoute>
              <Dashboard />
              </PublicRoute>
            } />

            <Route path='*' element={<Navigate to='/' />} />

        </Routes>
      </div>
    </AuthProvider>
   </Router>
  )
}

export default App
