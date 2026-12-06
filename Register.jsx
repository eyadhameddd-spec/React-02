import { useFormik } from "formik";
import { Link } from "react-router-dom";

const validate = (values) => {
  const errors = {};

  if (!values.name) {
    errors.name = "Name is required";
  } else if (values.name.length < 3) {
    errors.name = "Name must be at least 3 characters";
  }

  if (!values.email) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Invalid email";
  }

  if (!values.phone) {
    errors.phone = "Phone is required";
  } else if (!/^[0-9]{10,15}$/.test(values.phone)) {
    errors.phone = "Phone must be 10-15 digits";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Confirm your password";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords must match";
  }

  return errors;
};

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "password", label: "Password", type: "password" },
  { name: "confirmPassword", label: "Confirm Password", type: "password" },
];

export default function Register() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
    validate,
    onSubmit: (values) => {
      console.log("Register values:", values);
      alert("Registered successfully (check console)");
    },
  });

  const invalid = (name) => formik.touched[name] && formik.errors[name];

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="text-center mb-4">Register</h2>
              <form onSubmit={formik.handleSubmit} noValidate>
                {fields.map(({ name, label, type }) => (
                  <div className="mb-3" key={name}>
                    <label htmlFor={name} className="form-label">
                      {label}
                    </label>
                    <input
                      id={name}
                      name={name}
                      type={type}
                      className={`form-control ${invalid(name) ? "is-invalid" : ""}`}
                      {...formik.getFieldProps(name)}
                    />
                    {invalid(name) && (
                      <div className="invalid-feedback">{formik.errors[name]}</div>
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  className="btn btn-success w-100"
                  disabled={!formik.isValid || !formik.dirty}
                >
                  Register
                </button>
              </form>
              <p className="text-center mt-3 mb-0">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
