
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="login-page">
      <div className="login-card">

        <Link to="/" className="login-brand">
          KisanConnect
        </Link>

        <h1>Welcome Back</h1>
        <p className="login-subtitle">
          Sign in to continue your farming journey.
        </p>

        <form className="login-form">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="login-footer">
          New to KisanConnect? <Link to="/register">Create an account</Link>
        </p>

        <Link to="/" className="back-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default Login;
