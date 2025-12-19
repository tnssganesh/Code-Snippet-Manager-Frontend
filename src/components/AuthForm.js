import React, { useState } from 'react';
import { useSnippetVault } from './SnippetVaultContext';
import './AuthForm.css';

const API_BASE_URL = 'https://code-snippet-manager-backend.onrender.com/api';
const MOCK_USER_ID = 'mock-user-id-12345';

//console.log('AuthForm loaded');

const AuthForm = ({ type }) => {
    const { setRoute, setToken, showMessage, setUser } = useSnippetVault();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const isRegister = type === 'register';

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const endpoint = isRegister ? 'register' : 'login';

        try {
            const res = await fetch(`${API_BASE_URL}/users/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(
                    isRegister
                        ? formData
                        : { email: formData.email, password: formData.password }
                )
            });

            const data = await res.json();

            if (!res.ok) {
                const errorMsg =
                    data.errors?.[0]?.msg || data.msg || `Failed to ${type}`;
                setError(errorMsg);
                showMessage(errorMsg, 'error');
                return;
            }

            localStorage.setItem('token', data.token);
            setToken(data.token);

            setUser({
                id: MOCK_USER_ID,
                name: isRegister ? formData.name : 'Authenticated User'
            });

            showMessage(
                `${isRegister ? 'Registration' : 'Login'} successful!`,
                'success'
            );

            setRoute({ page: 'dashboard' });
        } catch {
            setError('A network error occurred.');
            showMessage('A network error occurred.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <h2 className="auth-title">
                {isRegister ? 'Create Account' : 'Sign In to SnippetVault'}
            </h2>

            <form onSubmit={handleSubmit} className="auth-form">
                {isRegister && (
                    <div>
                        <label className="auth-label">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="auth-input"
                            placeholder="Your name"
                        />
                    </div>
                )}

                <div>
                    <label className="auth-label">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="auth-input"
                        placeholder="you@example.com"
                    />
                </div>

                <div>
                    <label className="auth-label">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={6}
                        className="auth-input"
                        placeholder="Minimum 6 characters"
                    />
                </div>

                {error && <p className="auth-error">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="auth-button"
                >
                    {loading ? 'Processing...' : isRegister ? 'Register' : 'Login'}
                </button>
            </form>

            <div className="auth-toggle-wrapper">
                <button
                    onClick={() =>
                        setRoute({ page: isRegister ? 'login' : 'register' })
                    }
                    className="auth-toggle"
                >
                    {isRegister
                        ? 'Already have an account? Login'
                        : "Don’t have an account? Register"}
                </button>
            </div>
        </div>
    );
};

export default AuthForm;
