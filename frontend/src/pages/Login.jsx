
import "../styles/Login.css";

function Login() {
  return (
    <div className="login-page">

      {/* Sol tanıtım alanı */}
      <div className="login-left">
        <div className="brand">
          <div className="brand-icon">P</div>
          <span>PeopleFlow</span>
        </div>

        <div className="login-intro">
          <h1>People are the heart of every business.</h1>

          <p>
            Manage your workforce, empower your people
            and build a better workplace with PeopleFlow.
          </p>
        </div>

        <div className="login-footer">
          © 2026 PeopleFlow. All rights reserved.
        </div>
      </div>

      {/* Sağ giriş alanı */}
      <div className="login-right">
        <div className="login-form-container">

          <div className="login-heading">
            <h2>Welcome Back</h2>
            <p>Please enter your account details to sign in.</p>
          </div>

          <form className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
              />
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="forgot-password">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="login-button">
              Sign In
            </button>
          </form>

          <p className="login-security">
            Secure access to your PeopleFlow account.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;
