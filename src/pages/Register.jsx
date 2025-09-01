// import { useState } from "react";
// import axios from "axios";

// const Register = () => {
//     const [formData, setFormData] = useState({
//         firstname: "",
//         lastname: "",
//         email: "",
//         password: "",
//     });
//     const [message, setMessage] = useState("");

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.post("http://localhost:9002/api/auth/register", formData);
//             setMessage("Registration successful! You can now log in.");
//             setFormData({ firstname: "", lastname: "", email: "", password: "" });
//         } catch (err) {
//             setMessage("Registration failed. Please try again.");
//         }
//     };

//     return (
//         <div className="container mt-5">
//             <div className="row justify-content-center">
//                 <div className="col-md-6">
//                     <div className="card shadow-sm">
//                         <div className="card-header bg-primary text-white text-center">
//                             <h4>Register</h4>
//                         </div>
//                         <div className="card-body">
//                             {message && <div className="alert alert-info">{message}</div>}
//                             <form onSubmit={handleSubmit}>
//                                 <div className="mb-3">
//                                     <label className="form-label">First Name</label>
//                                     <input
//                                         type="text"
//                                         name="firstname"
//                                         className="form-control"
//                                         value={formData.firstname}
//                                         onChange={handleChange}
//                                         placeholder="Enter first name"
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3">
//                                     <label className="form-label">Last Name</label>
//                                     <input
//                                         type="text"
//                                         name="lastname"
//                                         className="form-control"
//                                         value={formData.lastname}
//                                         onChange={handleChange}
//                                         placeholder="Enter last name"
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3">
//                                     <label className="form-label">Email address</label>
//                                     <input
//                                         type="email"
//                                         name="email"
//                                         className="form-control"
//                                         value={formData.email}
//                                         onChange={handleChange}
//                                         placeholder="Enter email"
//                                         required
//                                     />
//                                 </div>
//                                 <div className="mb-3">
//                                     <label className="form-label">Password</label>
//                                     <input
//                                         type="password"
//                                         name="password"
//                                         className="form-control"
//                                         value={formData.password}
//                                         onChange={handleChange}
//                                         placeholder="Enter password"
//                                         required
//                                     />
//                                 </div>
//                                 <button type="submit" className="btn btn-primary w-100">
//                                     Register
//                                 </button>
//                             </form>
//                         </div>
//                     </div>
//                     <p className="text-center mt-3">
//                         Already have an account? <a href="/login">Login here</a>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Register;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "RECEPTION",
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      alert("Registration successful. Please login.");
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center bg-light">
      <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="text-center mb-4">
          <img
            src="/logo.gif"
            alt="Logo"
            style={{ width: "50px", height: "50px" }}
            className="mb-2"
          />
          <h2 className="fw-bold text-primary">Register Account</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              type="text"
              className="form-control"
              placeholder="Enter username"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter password"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="form-select"
            >
              <option value="MANAGER">Manager</option>
              <option value="RECEPTION">Reception</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            Already registered?{" "}
            <a href="/login" className="text-decoration-none text-primary">
              Login
            </a>
          </small>
        </div>
      </div>
    </div>
  );
}
