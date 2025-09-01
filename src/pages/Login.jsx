// import { useState } from "react";
// import axios from "axios";

// const Login = () => {
// 	const [email, setEmail] = useState("");
// 	const [password, setPassword] = useState("");

// 	const handleSubmit = async (e) => {
// 		e.preventDefault();
// 		try {
// 			const res = await axios.post("http://localhost:9002/api/auth/login", {
// 				email,
// 				password,
// 			});
// 			console.log(res.data);
// 			alert("Login successful!");
// 		} catch (err) {
// 			alert("Login failed!");
// 		}
// 	};

// 	return (
// 		<div className="d-flex justify-content-center align-items-center vh-100 bg-light">
// 			<div className="card shadow p-4" style={{ width: "350px" }}>
// 				<h3 className="text-center mb-4">Login</h3>
// 				<form onSubmit={handleSubmit}>
// 					<div className="mb-3">
// 						<label className="form-label">Email</label>
// 						<input
// 							type="email"
// 							className="form-control"
// 							value={email}
// 							onChange={(e) => setEmail(e.target.value)}
// 							placeholder="Enter your email"
// 							required
// 						/>
// 					</div>

// 					<div className="mb-3">
// 						<label className="form-label">Password</label>
// 						<input
// 							type="password"
// 							className="form-control"
// 							value={password}
// 							onChange={(e) => setPassword(e.target.value)}
// 							placeholder="Enter your password"
// 							required
// 						/>
// 					</div>

// 					<button type="submit" className="btn btn-primary w-100">
// 						Login
// 					</button>
// 				</form>
// 			</div>
// 		</div>
// 	);
// }

// export default Login;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api";

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api"; // Assuming you have an API helper setup

// export default function Login() {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState(null); // Added state for error messages
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//     setError(null); // Clear error when user starts typing
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/auth/login", form);
      
//       // Assuming response contains user data like role
//       if (res.status === 200 && res.data.role) {
//         localStorage.setItem("username", form.username);
//         localStorage.setItem("role", res.data.role);
//         navigate("/");
//       } else {
//         setError("Login failed. Please check your credentials.");
//       }
//     } catch (err) {
//       setError("Login failed. Please try again later.");
//       console.error(err); // Log error for debugging
//     }
//   };

//   return (
//     <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
//       <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
//         <div className="text-center mb-4">
//           <img
//             src="/logo.gif"
//             alt="Logo"
//             style={{ width: "50px", height: "50px", objectFit: "contain" }}
//           />
//           <h3 className="mt-2 text-primary">Lodge Manager Login</h3>
//         </div>

//         {error && (
//           <div className="alert alert-danger" role="alert">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Username</label>
//             <input
//               type="text"
//               name="username"
//               value={form.username}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Enter username"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Enter password"
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Sign In
//           </button>
//         </form>

//         <p className="text-center mt-3">
//           Don't have an account?{" "}
//           <a href="/register" className="text-decoration-none">
//             Register
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api"; // Assuming you have an API helper setup

// // import { useState } from "react";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";
// // import "bootstrap/dist/css/bootstrap.min.css";

// export default function Login() {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await api.post(
//         "http://localhost:9002/auth/login",  form,
//         { validateStatus: () => true }
//       );

//       if (response.status === 200) {
//         const roleMatch = response.data.match(/as (MANAGER|RECEPTION)/);
//         if (!roleMatch) {
//           alert("Login successful, but role not allowed.");
//           return;
//         }
//         const role = roleMatch[1];
//         localStorage.setItem("username", form.username);
//         localStorage.setItem("role", role);
//         navigate("/");
//       } else if (response.status === 403) {
//         alert("Access denied: " + response.data);
//       } else {
//         alert("Login failed: " + response.data);
//       }
//     } catch (err) {
//       alert("Error connecting to server.");
//     }
//   };

//   return (
//     <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
//       <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
//         <h3 className="text-center mb-4 text-primary">Login</h3>
//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label className="form-label">Username</label>
//             <input
//               name="username"
//               value={form.username}
//               onChange={handleChange}
//               type="text"
//               className="form-control"
//               placeholder="Enter username"
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               type="password"
//               className="form-control"
//               placeholder="Enter password"
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-primary w-100">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// src/components/Login.jsx
// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");


//    // const handleLogin = async (e) => {
//    // e.preventDefault();
//     try {
//       const response = await api.post(
//         "http://localhost:9002/auth/login",  form,
//         { validateStatus: () => true }
//       );


//     try {
//       const response = await axios.post(
//         "http://localhost:9002/api/auth/login",
//         form,
//         { validateStatus: () => true }
//       );

//       if (response.status === 200) {
//         const roleMatch = response.data.match(/as (MANAGER|RECEPTION)/);
//         if (!roleMatch) {
//           setError("Login successful, but role not allowed.");
//           return;
//         }

//         const role = roleMatch[1];
//         localStorage.setItem("username", form.username);
//         localStorage.setItem("role", role);
//         navigate("/");
//       } else if (response.status === 403) {
//         setError("Access denied: " + response.data);
//       } else {
//         setError("Login failed: " + response.data);
//       }
//     } catch (err) {
//       setError("Error connecting to server.");
//     }
//   };

//   return (
//     <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
//       <div className="card shadow-sm p-4" style={{ minWidth: "350px" }}>
//         <h2 className="text-center mb-4">Login</h2>

//         {error && <div className="alert alert-danger">{error}</div>}

//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label htmlFor="username" className="form-label">
//               Username
//             </label>
//             <input
//               id="username"
//               name="username"
//               type="text"
//               className="form-control"
//               placeholder="Enter username"
//               value={form.username}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label htmlFor="password" className="form-label">
//               Password
//             </label>
//             <input
//               id="password"
//               name="password"
//               type="password"
//               className="form-control"
//               placeholder="Enter password"
//               value={form.password}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function Login() {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("http://localhost:9002/api/auth/login", form, {
//         validateStatus: () => true, // prevent axios from auto-throwing 403
//       });

//       if (response.status === 200) {
//         const roleMatch = response.data.match(/as (MANAGER|RECEPTION)/);
//         if (!roleMatch) {
//           alert("Login successful, but role not allowed.");
//           return;
//         }

//         const role = roleMatch[1];
//         localStorage.setItem("username", form.username);
//         localStorage.setItem("role", role);
//         navigate("/");
//       } else if (response.status === 403) {
//         alert("Access denied: " + response.data);
//       } else {
//         alert("Login failed: " + response.data);
//       }
//     } catch (err) {
//       alert("Error connecting to server.");
//     }
//   };

//   return (
//     <div className="container vh-100 d-flex justify-content-center align-items-center bg-light">
//       <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
//         <div className="text-center mb-4">
//           <img
//             src="/logo.gif"
//             alt="Logo"
//             style={{ width: "50px", height: "50px" }}
//             className="mb-2"
//           />
//           <h2 className="fw-bold text-primary">Login</h2>
//         </div>

//         <form onSubmit={handleLogin}>
//           <div className="mb-3">
//             <label className="form-label">Username</label>
//             <input
//               name="username"
//               value={form.username}
//               onChange={handleChange}
//               type="text"
//               className="form-control"
//               placeholder="Enter username"
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               name="password"
//               type="password"
//               value={form.password}
//               onChange={handleChange}
//               className="form-control"
//               placeholder="Enter password"
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Login
//           </button>
//         </form>

//         <div className="text-center mt-3">
//           <small>
//             Don't have an account?{" "}
//             <a href="/register" className="text-decoration-none text-primary">
//               Register
//             </a>
//           </small>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:9002/api/auth/login", form, {
        validateStatus: () => true, // prevent axios from auto-throwing 403
      });

      if (response.status === 200) {
        const roleMatch = response.data.match(/as (MANAGER|RECEPTION)/);
        if (!roleMatch) {
          alert("Login successful, but role not allowed.");
          return;
        }

        const role = roleMatch[1];
        localStorage.setItem("username", form.username);
        localStorage.setItem("role", role);

        // ✅ Redirect to dashboard after login
        navigate("/");
      } else if (response.status === 403) {
        alert("Access denied: " + response.data);
      } else {
        alert("Login failed: " + response.data);
      }
    } catch (err) {
      alert("Error connecting to server.");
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
          <h2 className="fw-bold text-primary">Login</h2>
        </div>

        <form onSubmit={handleLogin}>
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

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            Don't have an account?{" "}
            <a href="/register" className="text-decoration-none text-primary">
              Register
            </a>
          </small>
        </div>
      </div>
    </div>
  );
}
