import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate , Link } from "react-router-dom";
import './AuthForm.css';

export default function Register() {
    // form state management
    const [formData, setFormData] = useState({
        displayName: '',    
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // get auth function and navigation 
    const { signup } = useAuth();
    const navigate = useNavigate();

    function handleChange(e) {
       setFormData({
        ...formData,
        [e.target.name]: e.target.value
       });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        // basic form validation
        if (formData.password !== formData.confirmPassword) {
            return setError('Password do not match');

        }

        if(formData.password.length < 6) {
            return setError('Password should be at least 6 characters long');
        }

        try {
            setError('');
            setLoading(true);


            // create a new user 
            await signup(formData.email, formData.password, formData.displayName);

            navigate('/Dashboard');
            

        } catch (error) {
            setError('Failed to create an account'+ error.message);
        }
        setLoading(false);
    }

    return (    
        <div className="auth-container">
            <div className="auth-card">
                <h2>Create Account</h2>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                   <label htmlFor="displayName">Full Name</label>
                   <input type="text"
                   id="displayName"
                   name="displayName"
                   value={formData.displayName}
                   onChange={handleChange}
                   required
                   placeholder="Enter your full name" />

                   <div className="form-gro">
                    <label htmlFor="displayName">Email</label>
                   <input type="text"
                   id="email"
                   name="email"
                   value={formData.email}
                   onChange={handleChange}
                   required
                   placeholder="Enter your email" />
                   </div>

                   <div className="form-gro">
                    <label htmlFor="displayName">Password</label>
                   <input type="password"
                   id="password"
                   name="password"
                   value={formData.password}
                   onChange={handleChange}
                   required
                   placeholder="Enter your password" />
                   </div>

                   <div className="form-gro">
                    <label htmlFor="displayName">Confirm password</label>
                   <input type="text"
                   id="confirmPassword"
                   name="confirmPassword"
                   value={formData.confirmPassword}
                   onChange={handleChange}
                   required
                   placeholder="Enter your confirm password " />
                   </div>

                   <button
                    className="auth-button"
                    type="submit"
                    disabled={loading}
                   >
                    {loading ? 'Creating Account...' : 'Sign Up'}

                   </button>
                </form>
                <p className="auth-link">
                    Already have an account ? <Link to="/Login">Log In</Link>
                </p>
            </div>
        </div>
    )

    
}