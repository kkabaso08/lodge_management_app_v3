// const Dashboard = () => {
//     const [guests, setGuests] = useState([]);
//     const [search, setSearch] = useState("");
//     const role = localStorage.getItem("role");

//     const fetchGuests = async () => {
//         try {
//             const res = await api.get("/guests");
//             setGuests(res.data);
//         } catch {
//             alert("Failed to fetch guests");
//         }
//     };

//     useEffect(() => {
//         fetchGuests();
//     }, []);

//     const deleteGuest = async (id) => {
//         if (window.confirm("Are you sure you want to delete this guest?")) {
//             try {
//                 await api.delete(`/guests/${id}`);
//                 fetchGuests();
//             } catch {
//                 alert("Failed to delete guest");
//             }
//         }
//     };

//     const exportToPDF = () => {
//         const doc = new jsPDF();
//         doc.text("Guest Report", 14, 16);
//         const tableData = guests.map((g) => [
//             `${g.firstName} ${g.lastName}`,
//             g.email,
//             g.phone,
//             g.checkInTime || "N/A",
//             g.checkOutTime || "Pending",
//             g.paymentType || "-",
//             g.paymentAmount || "-",
//             g.lateCheckoutFee || "-",
//         ]);
//         doc.autoTable({
//             startY: 20,
//             head: [
//                 [
//                     "Name",
//                     "Email",
//                     "Phone",
//                     "Check-In",
//                     "Check-Out",
//                     "Payment Type",
//                     "Amount",
//                     "Late Fee",
//                 ],
//             ],
//             body: tableData,
//         });
//         doc.save("guest-report.pdf");
//     };

//     const filteredGuests = guests.filter((g) => {
//         const text = `${g.firstName} ${g.lastName} ${g.email} ${g.phone}`.toLowerCase();
//         return text.includes(search.toLowerCase());
//     });

//     return (
//         <div className="container my-4">
//             <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-4 gap-3">
//                 <input
//                     type="text"
//                     placeholder="Search by name, email, or phone..."
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="form-control w-100 w-sm-50"
//                 />
//                 <button
//                     onClick={exportToPDF}
//                     className="btn btn-warning"
//                     type="button"
//                 >
//                     Export to PDF
//                 </button>
//             </div>

//             {(role === "MANAGER" || role === "RECEPTION") && (
//                 <div className="mb-4">
//                     {/* Assuming GuestForm is still bootstrap styled */}
//                     <GuestForm refresh={fetchGuests} />
//                 </div>
//             )}

//             <GuestList
//                 guests={filteredGuests}
//                 role={role}
//                 refresh={fetchGuests}
//                 deleteGuest={deleteGuest}
//             />
//         </div>
//     );
// }

// export default Dashboard;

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

//         // ✅ Redirect to dashboard after login
//         navigate("/dashboard");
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


// import { useEffect, useState } from "react";
// import api from "../api";
// import GuestForm from "../components/GuestForm";
// import CheckoutForm from "../components/CheckoutForm";
// import EditGuestModal from "../components/EditGuestModal";
// import AppLayout from "../components/AppLayout";



// import { useEffect, useState } from "react";
// import api from "../api";
// import GuestForm from "../components/GuestForm";
// import CheckoutForm from "../components/CheckoutForm";
// import EditGuestModal from "../components/EditGuestModal";
// import AppLayout from "../components/AppLayout";
// import GuestList from "../components/GuestList"; // ✅ Fixed path

// export default function Dashboard() {
//   const [guests, setGuests] = useState([]);
//   const [search, setSearch] = useState("");
//   const [editGuest, setEditGuest] = useState(null);

//   const username = localStorage.getItem("username");
//   const role = localStorage.getItem("role");

//   // Redirect to login if not authenticated
//   useEffect(() => {
//     if (!username || !role) {
//       window.location.href = "/login";
//     }
//   }, [username, role]);

//   const fetchGuests = async () => {
//     try {
//       const res = await api.get("/api/guests");
//       setGuests(res.data);
//     } catch {
//       alert("Failed to fetch guests");
//     }
//   };

//   useEffect(() => {
//     fetchGuests();
//   }, []);

//   const filteredGuests = guests.filter((g) => {
//     const text = `${g.firstName} ${g.lastName} ${g.email} ${g.phone}`.toLowerCase();
//     return text.includes(search.toLowerCase());
//   });

//   const handleEditSave = async (updatedData) => {
//     try {
//       await api.put(`/guests/${editGuest.id}`, updatedData);
//       setEditGuest(null);
//       fetchGuests();
//     } catch {
//       alert("Failed to update guest");
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* HEADER */}
//       <header className="bg-black text-white py-4 px-6 shadow-md flex justify-between items-center">
//         <div className="flex items-center space-x-2">
//           <img src="/logo.gif" alt="Logo" className="w-8 h-8" />
//           <span className="text-xl font-semibold">
//             {role === "MANAGER" ? "Manager Dashboard" : "Reception Dashboard"}
//           </span>
//         </div>
//         <nav className="space-x-4">
//           <span className="text-sm">
//             Welcome, <strong>{username}</strong> ({role})
//           </span>
//           <a href="/dashboard" className="hover:underline">Dashboard</a>
//           {role === "MANAGER" && (
//             <a href="/register" className="hover:underline">Register User</a>
//           )}
//           <a
//             href="/login"
//             onClick={() => {
//               localStorage.clear();
//             }}
//             className="hover:underline"
//           >
//             Logout
//           </a>
//         </nav>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="flex-1 overflow-y-auto">
//         <AppLayout>
//           <div className="p-4">
//             {/* Welcome Message */}
//             <div className="mb-4 p-3 bg-blue-100 text-blue-800 rounded">
//               {role === "MANAGER"
//                 ? `Hello ${username}, as a Manager you can manage all guest records and system users.`
//                 : `Hello ${username}, as a Receptionist you can check in/out guests and update guest details.`}
//             </div>

//             {/* Search Bar */}
//             <input
//               type="text"
//               placeholder="Search guests..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="px-4 py-2 border rounded w-full mb-4"
//             />

//             {/* Add Guest Form */}
//             {(role === "MANAGER" || role === "RECEPTION") && (
//               <GuestForm refresh={fetchGuests} />
//             )}

//             {/* Guest List */}
//             <ul className="space-y-4">
//               {filteredGuests.map((guest) => (
//                 <li
//                   key={guest.id}
//                   className="bg-white rounded shadow p-4 space-y-2"
//                 >
//                   <div className="flex justify-between items-center">
//                     <div>
//                       <div className="text-lg font-semibold">
//                         {guest.firstName} {guest.lastName}
//                       </div>
//                       <div className="text-sm text-gray-600">
//                         📧 {guest.email} | 📞 {guest.phone}
//                       </div>
//                       <div className="text-sm text-gray-500">
//                         🕓 Check-in: {guest.checkInTime || "N/A"} <br />
//                         🕚 Check-out: {guest.checkOutTime || "Pending"}
//                       </div>
//                     </div>
//                     <div className="flex gap-2">
//                       {/* Edit Button */}
//                       <button
//                         onClick={() => setEditGuest(guest)}
//                         className="bg-yellow-400 px-3 py-1 rounded hover:bg-yellow-500"
//                       >
//                         Edit
//                       </button>

//                       {/* Checkout Button */}
//                       {!guest.checkOutTime &&
//                         (role === "MANAGER" || role === "RECEPTION") && (
//                           <CheckoutForm guest={guest} refresh={fetchGuests} />
//                         )}

//                       {/* Delete Button (MANAGER ONLY) */}
//                       {role === "MANAGER" && (
//                         <button
//                           onClick={async () => {
//                             if (
//                               window.confirm(
//                                 "Are you sure you want to delete this guest?"
//                               )
//                             ) {
//                               await api.delete(`/guests/${guest.id}`);
//                               fetchGuests();
//                             }
//                           }}
//                           className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//                         >
//                           Delete
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </AppLayout>
//       </main>

//       {/* FOOTER */}
//       <footer className="bg-black text-white text-center py-4 text-sm">
//         &copy; {new Date().getFullYear()} Lodge Manager. All rights reserved.
//       </footer>

//       {/* EDIT MODAL */}
//       {editGuest && (
//         <EditGuestModal
//           guest={editGuest}
//           onClose={() => setEditGuest(null)}
//           onSave={handleEditSave}
//         />
//       )}
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import api from "../api";
// import GuestForm from "../components/GuestForm";
// import CheckoutForm from "../components/CheckoutForm";
// import EditGuestModal from "../components/EditGuestModal";
// import AppLayout from "../components/AppLayout";
// import GuestList from "../components/GuestList"; // ✅ Fixed path

// export default function Dashboard() {
//   const [guests, setGuests] = useState([]);
//   const [search, setSearch] = useState("");
//   const [editGuest, setEditGuest] = useState(null);

//   const username = localStorage.getItem("username");
//   const role = localStorage.getItem("role");

//   // Redirect to login if not authenticated
//   useEffect(() => {
//     if (!username || !role) {
//       window.location.href = "/login";
//     }
//   }, [username, role]);

//   const fetchGuests = async () => {
//     try {
//       const res = await api.get("/api/guests");
//       setGuests(res.data);
//     } catch {
//       alert("Failed to fetch guests");
//     }
//   };

//   useEffect(() => {
//     fetchGuests();
//   }, []);

//   const filteredGuests = guests.filter((g) => {
//     const text = `${g.firstName} ${g.lastName} ${g.email} ${g.phone}`.toLowerCase();
//     return text.includes(search.toLowerCase());
//   });

//   const handleEditSave = async (updatedData) => {
//     try {
//       await api.put(`/guests/${editGuest.id}`, updatedData);
//       setEditGuest(null);
//       fetchGuests();
//     } catch {
//       alert("Failed to update guest");
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* HEADER */}
//       <header className="bg-black text-white py-4 px-6 shadow-md flex justify-between items-center">
//         <div className="flex items-center space-x-2">
//           <img src="/logo.gif" alt="Logo" className="w-8 h-8" />
//           <span className="text-xl font-semibold">
//             {role === "MANAGER" ? "Manager Dashboard" : "Reception Dashboard"}
//           </span>
//         </div>
//         <nav className="space-x-4">
//           <span className="text-sm">
//             Welcome, <strong>{username}</strong> ({role})
//           </span>
//           <a href="/" className="hover:underline">Dashboard</a>
//           {role === "MANAGER" && (
//             <a href="/register" className="hover:underline">Register User</a>
//           )}
//           <a
//             href="/login"
//             onClick={() => {
//               localStorage.clear();
//             }}
//             className="hover:underline"
//           >
//             Logout
//           </a>
//         </nav>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="flex-1 overflow-y-auto">
//         <AppLayout>
//           <div className="p-4">
//             {/* Welcome Message */}
//             <div className="mb-4 p-3 bg-blue-100 text-blue-800 rounded">
//               {role === "MANAGER"
//                 ? `Hello ${username}, as a Manager you can manage all guest records and system users.`
//                 : `Hello ${username}, as a Receptionist you can check in/out guests and update guest details.`}
//             </div>

//             {/* Search Bar */}
//             <input
//               type="text"
//               placeholder="Search guests..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="px-4 py-2 border rounded w-full mb-4"
//             />

//             {/* Add Guest Form */}
//             {(role === "MANAGER" || role === "RECEPTION") && (
//               <GuestForm refresh={fetchGuests} />
//             )}

//             {/* ✅ Guest List Table */}
//             <div className="mt-4">
//               <GuestList guests={filteredGuests} setEditGuest={setEditGuest} fetchGuests={fetchGuests} role={role} />
//             </div>
//           </div>
//         </AppLayout>
//       </main>

//       {/* FOOTER */}
//       <footer className="bg-black text-white text-center py-4 text-sm">
//         &copy; {new Date().getFullYear()} Lodge Manager. All rights reserved.
//       </footer>

//       {/* EDIT MODAL */}
//       {editGuest && (
//         <EditGuestModal
//           guest={editGuest}
//           onClose={() => setEditGuest(null)}
//           onSave={handleEditSave}
//         />
//       )}
//     </div>
//   );
// }

// import CheckoutForm from "../components/CheckoutForm";

// import { useState, useEffect } from "react";
// import GuestForm from "../components/GuestForm";
// import GuestList from "../components/GuestList";
// import api from "../api";

// export default function Dashboard() {
//   const [guests, setGuests] = useState([]);
//   const [role, setRole] = useState(localStorage.getItem("role") || "");
//   const [editingGuest, setEditingGuest] = useState(null);

//   const fetchGuests = async () => {
//     try {
//       const res = await api.get("/guests");
//       console.log("API Response:", res.data); // <-- add this
//       setGuests(res.data);
//     } catch (err) {
//       console.error("Failed to fetch guests:", err);
//     }
//   };

//   useEffect(() => {
//     fetchGuests();
//   }, []);

//   return (
//     <div className="container mt-4">
//       <h2 className="mb-4">Lodge Management Dashboard</h2>
//       <div className="row">
//         <div className="col-md-4">
//           <GuestForm
//             refresh={fetchGuests}
//             editingGuest={editingGuest}
//             setEditingGuest={setEditingGuest}
//           />
//         </div>
//         <div className="col-md-8">
//           <GuestList
//             guests={guests}
//             role={role}
//             onEdit={(guest) => setEditingGuest(guest)}
//             onRefresh={fetchGuests}
//           />
//         </div>
//       </div>
//     </div>


//   );
// }

// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import GuestForm from "../components/GuestForm";
// import GuestList from "../components/GuestList";
// import api from "../api";

// export default function Dashboard() {
//   const [guests, setGuests] = useState([]);
//   const [role, setRole] = useState(localStorage.getItem("role") || "");
//   const [username, setUsername] = useState(localStorage.getItem("username") || "");
//   const [editingGuest, setEditingGuest] = useState(null);

//   const navigate = useNavigate();

//   const fetchGuests = async () => {
//     try {
//       const res = await api.get("/guests");
//       setGuests(res.data);
//     } catch (err) {
//       console.error("Failed to fetch guests:", err);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   useEffect(() => {
//     fetchGuests();
//   }, []);

//   return (
//     <>
//       {/* Bootstrap Navbar */}
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//         <div className="container-fluid">
//           <Link className="navbar-brand" to="/">
//             <img
//               src="/logo.gif"
//               alt="Logo"
//               style={{ width: "30px", height: "30px", marginRight: "10px" }}
//             />
//             {role === "MANAGER" ? "Manager Dashboard" : "Reception Dashboard"}
//           </Link>
//           <div className="collapse navbar-collapse">
//             <ul className="navbar-nav ms-auto">
//               <li className="nav-item text-white me-3">
//                 Welcome, <strong>{username}</strong> ({role})
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link" to="/">Dashboard</Link>
//               </li>
//               {role === "MANAGER" && (
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/register">Register User</Link>
//                 </li>
//               )}
//               <li className="nav-item">
//                 <button
//                   onClick={handleLogout}
//                   className="btn btn-outline-light btn-sm"
//                 >
//                   Logout
//                 </button>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Dashboard Layout */}
//       <div className="container mt-4">
//         <div className="alert alert-info">
//           {role === "MANAGER"
//             ? `Hello ${username}, as a Manager you can manage all guest records and system users.`
//             : `Hello ${username}, as a Receptionist you can check in/out guests and update guest details.`}
//         </div>

//         <div className="row">
//           <div className="col-md-4">
//             <GuestForm
//               refresh={fetchGuests}
//               editingGuest={editingGuest}
//               setEditingGuest={setEditingGuest}
//             />
//           </div>
//           <div className="col-md-8">
//             <GuestList
//               guests={guests}
//               role={role}
//               onEdit={(guest) => setEditingGuest(guest)}
//               onRefresh={fetchGuests}
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }


// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import GuestForm from "../components/GuestForm";
// import GuestList from "../components/GuestList";
// import api from "../api";

// export default function Dashboard() {
//   const [guests, setGuests] = useState([]);
//   const [role, setRole] = useState(localStorage.getItem("role") || "");
//   const [username, setUsername] = useState(localStorage.getItem("username") || "");
//   const [editingGuest, setEditingGuest] = useState(null);
//   const [search, setSearch] = useState("");

//   const navigate = useNavigate();

//   const fetchGuests = async () => {
//     try {
//       const res = await api.get("/guests");
//       setGuests(res.data);
//     } catch (err) {
//       console.error("Failed to fetch guests:", err);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/login");
//   };

//   useEffect(() => {
//     fetchGuests();
//   }, []);

//   return (
//     <>
//       {/* Navbar */}
//       <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//         <div className="container-fluid">
//           <Link className="navbar-brand" to="/">
//             <img src="/logo.gif" alt="Logo" style={{ width: 30, height: 30, marginRight: 10 }} />
//             {role === "MANAGER" ? "Manager Dashboard" : "Reception Dashboard"}
//           </Link>
//           <div className="collapse navbar-collapse">
//             <ul className="navbar-nav ms-auto">
//               <li className="nav-item text-white me-3">
//                 Welcome, <strong>{username}</strong> ({role})
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link" to="/">Dashboard</Link>
//               </li>
//               {role === "MANAGER" && (
//                 <li className="nav-item">
//                   <Link className="nav-link" to="/register">Register User</Link>
//                 </li>
//               )}
//               <li className="nav-item">
//                 <button onClick={handleLogout} className="btn btn-outline-light btn-sm">Logout</button>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Dashboard Content */}
//       <div className="container mt-4">
//         <div className="alert alert-info">
//           {role === "MANAGER"
//             ? `Hello ${username}, as a Manager you can manage all guest records and system users.`
//             : `Hello ${username}, as a Receptionist you can check in/out guests and update guest details.`}
//         </div>

//         {/* Search Bar */}
//         <div className="mb-3">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search guests..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>

//         {/* 2-column layout */}
//         <div className="row">
//           <div className="col-md-4">
//             <GuestForm
//               refresh={fetchGuests}
//               editingGuest={editingGuest}
//               setEditingGuest={setEditingGuest}
//             />
//           </div>
//           <div className="col-md-8">
//             <GuestList
//               guests={guests}
//               role={role}
//               onEdit={(guest) => setEditingGuest(guest)}
//               onRefresh={fetchGuests}
//               search={search}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-dark text-white text-center py-3 mt-4">
//         Lodge Management System © 2025
//       </footer>
//     </>
//   );
// }

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import GuestForm from "../components/GuestForm";
import GuestList from "../components/GuestList";
import api from "../api";

export default function Dashboard() {
  const [guests, setGuests] = useState([]);
  const [role, setRole] = useState(localStorage.getItem("role") || "");
  const [username, setUsername] = useState(localStorage.getItem("username") || "");
  const [editingGuest, setEditingGuest] = useState(null);
  const [search, setSearch] = useState("");

  // Receipt modal state
  const [receipt, setReceipt] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);

  const navigate = useNavigate();

  const fetchGuests = async () => {
    try {
      const res = await api.get("/guests");
      setGuests(res.data);
    } catch (err) {
      console.error("Failed to fetch guests:", err);
    }
  };

  const fetchReceipt = async (guestId) => {
    try {
      const res = await api.get(`/checkout/${guestId}/receipt`);
      setReceipt(res.data);
      setShowReceipt(true);
    } catch (err) {
      console.error("Failed to fetch receipt:", err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handlePrint = () => {
    window.print();
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src="/logo.gif" alt="Logo" style={{ width: 30, height: 30, marginRight: 10 }} />
            {role === "MANAGER" ? "Manager Dashboard" : "Reception Dashboard"}
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item text-white me-3">
                Welcome, <strong>{username}</strong> ({role})
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">Dashboard</Link>
              </li>
              {role === "MANAGER" && (
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register User</Link>
                </li>
              )}
              <li className="nav-item">
                <button onClick={handleLogout} className="btn btn-outline-light btn-sm">Logout</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="container mt-4">
        <div className="alert alert-info">
          {role === "MANAGER"
            ? `Hello ${username}, as a Manager you can manage all guest records and system users.`
            : `Hello ${username}, as a Receptionist you can check in/out guests and update guest details.`}
        </div>

        {/* Search Bar */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search guests..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 2-column layout */}
        <div className="row">
          <div className="col-md-4">
            <GuestForm
              refresh={fetchGuests}
              editingGuest={editingGuest}
              setEditingGuest={setEditingGuest}
            />
          </div>
          <div className="col-md-8">
            <GuestList
              guests={guests}
              role={role}
              onEdit={(guest) => setEditingGuest(guest)}
              onRefresh={fetchGuests}
              search={search}
              onReceipt={fetchReceipt} // add receipt button trigger
            />
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceipt && receipt && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Checkout Receipt</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowReceipt(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p><strong>Customer:</strong> {receipt.fullName}</p>
                <p><strong>Payment Type:</strong> {receipt.paymentType}</p>
                <p><strong>Days Stayed:</strong> {receipt.daysStayed}</p>
                <p><strong>Base Amount:</strong> K {receipt.baseAmount}</p>
                <p><strong>Late Checkout Fee:</strong> K {receipt.lateCheckoutFee}</p>
                <p><strong>Total Payment:</strong> K {receipt.totalPayment}</p>
              </div>
              <div className="modal-footer">
                <button onClick={handlePrint} className="btn btn-primary">Print Receipt</button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowReceipt(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-4">
        Lodge Management System © 2025
      </footer>
    </>
  );
}
