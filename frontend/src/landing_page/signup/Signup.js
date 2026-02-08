import React, { useEffect, useState } from 'react'

function Signup() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSignup = (e) => {
        e.preventDefault();
        // Here you would typically send data to the backend
        // For now, we simulate success and redirect to the dashboard
        window.location.href = "http://localhost:3001";
    };

    useEffect(() => {
        // ... (existing validation logic if needed, but we'll use handleSignup)
    }, []);

    return (  
        <div className="row mt-5">
            <div className="col-6 offset-3">
                <h1 className="mb-4">Sign Up on Zerodha</h1>
                <form onSubmit={handleSignup} className="needs-validation" noValidate>
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input
                            name="username"
                            id="username"
                            type="text"
                            className="form-control"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            name="email"
                            id="email"
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            name="password"
                            id="password"
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-success">Sign Up</button>
                </form>
            </div>
        </div>
    );
}

export default Signup;