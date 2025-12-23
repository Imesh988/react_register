import { useNavigate , Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import './AuthForm.css';

export default function Login() {
    // form state management 
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // get auth function and navigation
    const { login } = useAuth();
    const navigate = useNavigate();

    function handleChange(e) {
         setFormData({
            ...formData,
            [e.target.name]: e.target.value
         });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {

            setError('');
            setLoading(true);

            await login(formData.email, formData.password);
            navigate('/dashboard');

            
        } catch (error) {
            setError('Failed to log in: ' + error.message);
        }

       
        setLoading(true);
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Welcome</h2>

                {error && <div className="auth-error">{error}</div>}
               <form onSubmit={handleChange} className="auth-form">
                <label htmlFor="email">Email</label>
                <input 
                    type="email" 
                    id="email" 
                    name="email"    
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    placeholder="Enter the Email"
                />

                 <label htmlFor="password">Password</label>
                <input 
                    type="password" 
                    id="password" 
                    name="password" 
                    value={formData.password} 
                    onChange={handleChange} 
                    required 
                    placeholder="Enter the Password"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="auth-button"
                >
                    {loading ? 'Logging in...' : 'Log In'}
                </button>

               </form>

               <p className="auth-link">
                Don't have an account ? <Link to="/register">Register here</Link>
               </p>
            </div>
        </div>
    )
}