import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container py-5">
      <div className="p-5 mb-4 bg-light rounded-3 text-center">
        <h1 className="display-5 fw-bold">Welcome to MyApp</h1>
        <p className="fs-5 text-muted">
          A simple React project using React Router, Formik and Bootstrap.
        </p>
        <Link to="/register" className="btn btn-primary btn-lg me-2">
          Get Started
        </Link>
        <Link to="/about" className="btn btn-outline-secondary btn-lg">
          Learn More
        </Link>
      </div>

      <div className="row g-4">
        {["Fast", "Responsive", "Easy to use"].map((title) => (
          <div className="col-md-4" key={title}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
