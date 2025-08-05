
export default function Signin() 
{
  return (
    <div className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "400px" }}>
        <form className="bg-white p-4 border rounded shadow-sm">
          <h5 className="mb-4 text-xl text-center">Sign in to our platform</h5>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Your email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="name@company.com"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Your password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="••••••••"
              required
            />
          </div>
          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="remember" />
            <label htmlFor="remember" className="form-check-label">
              Remember me
            </label>
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">
            Login to your account
          </button>
          <p className="text-center text-muted">
            Not registered?{" "}
            <button
              type="button"
              onClick={openModal}
              className="btn btn-link p-0"
            >
              Create account
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
