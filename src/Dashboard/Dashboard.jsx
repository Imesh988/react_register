import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    // useAuth eka asse thiyen function 2k currentUser , logout me 2ka 
    const { currentUser , logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error('Failed to log out: ', error);
        }
    }
    return (
        <div className="dashbord-conatiner">
            <div className="user-info-card">
                <h2>User Information</h2>
                <div className="user-detils">
                    {/* strong  danne text eka bold krnn  */}
                    <p><strong>Name :</strong>{currentUser?.displayName || 'Not Found'}</p>
                    <p><strong>User Id :</strong>{currentUser?.uid || 'Not Found'}</p>
                    <p><strong>Email :</strong>{currentUser?.email || 'Not Found'}</p>

                    <div className="features-">
                        <h2>Available Features</h2>
                        <div className="feature-list">
                            <div className="feature-item">
                                <h3>Profile Management </h3>
                                <p>Upload your profile information</p>
                            </div>
                             <div className="feature-item">
                                <h3>Security System </h3>
                                <p>Manage Your Password and Security Settings </p>
                            </div>

                             <div className="feature-item">
                                <h3>Data Analytics</h3>
                                <p>View your usage statistics </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}