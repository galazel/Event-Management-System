export default function Signup()
{
    return(
        <div className="container py-5">
      <div className="mx-auto" style={{ maxWidth: "400px" }}>
        <form className="bg-white p-4 border rounded shadow-sm">
          <h5 className="mb-4 text-xl text-center">Sign in to our platform</h5>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
             Full Name
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              placeholder="Name"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
             Email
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
            <label htmlFor="email" className="form-label">
             Contact
            </label>
            <input
              type="text"
              className="form-control"
              id="contact"
              placeholder="09686168340"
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
              placeholder="•••••••••••"
              required
            />
          </div>
          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="remember" />
            <label htmlFor="remember" className="form-check-label">
              I agree to the terms and conditions
            </label>
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">
            Sign up
          </button>
          <p className="text-center text-muted">
            Already Registered?{" "}
            <button>
                Signin here.
            </button>
          </p>
        </form>
      </div>
    </div>
    )
}