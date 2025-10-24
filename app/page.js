'use client';
import { useState } from 'react';
import './page.css';

export default function HomePage() {
    const [userType, setUserType] = useState(null);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (userType === 'admin' && username === 'admin@econova.in' && password === 'econova123') {
            alert('Admin Login Successful');
            window.location.href = '/complaints';
        } else if (userType === 'customer' && username.length > 0 && password.length > 0) {
            alert('Customer Login Successful');
            window.location.href = '/complaint-form';
        } else {
            alert('Invalid Credentials');
        }
    };

    return (
        <div className="login-container">
            <h1 className="login-title">EcoNova Complaint Log Login</h1>

            {!userType && (
                <div className="logo-selection">
                    <div onClick={() => setUserType('admin')} className="logo-card">
                        <img src="/admin-logo.png" alt="Admin" className="logo-img"/>
                        <p>Admin Login</p>
                    </div>
                    <div onClick={() => setUserType('customer')} className="logo-card">
                        <img src="/customer-logo.jpeg" alt="Customer" className="logo-img"/>
                        <p>Customer Login</p>
                    </div>
                </div>
            )}

            {userType && (
                <form onSubmit={handleSubmit} className="login-form">
                    <p className="user-label">Logging in as <strong>{userType.toUpperCase()}</strong></p>
                    <input
                        className="login-input"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        className="login-input"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="login-button">Login</button>
                    <button type="button" className="back-button" onClick={() => setUserType(null)}>⬅️ Back</button>
                </form>
            )}
        </div>
    );
}
