// import CheckoutForm from "./CheckoutForm";

// export default function GuestList({ guests, role, refresh, deleteGuest }) {
//   if (!guests.length) {
//     return (
//       <p className="text-center text-muted fst-italic">No guests found.</p>
//     );
//   }

//   return (
//     <div className="row gy-4">
//       {guests.map((g) => (
//         <div key={g.id} className="col-md-6 col-lg-4">
//           <div className="card shadow-sm h-100">
//             <div className="card-body d-flex flex-column justify-content-between">
//               <div>
//                 <h5 className="card-title">
//                   {g.firstName} {g.lastName}
//                 </h5>
//                 <p className="card-text mb-1">
//                   <strong>Email:</strong> {g.email}
//                   <br />
//                   <strong>Phone:</strong> {g.phone}
//                 </p>
//                 <p className="card-text mb-1">
//                   <strong>Check-in:</strong> {g.checkInTime || "N/A"}
//                   <br />
//                   <strong>Check-out:</strong> {g.checkOutTime || "Pending"}
//                 </p>
//               </div>

//               <div className="mt-3 d-flex flex-wrap gap-2">
//                 {!g.checkOutTime && (role === "MANAGER" || role === "RECEPTION") && (
//                   <CheckoutForm guest={g} refresh={refresh} />
//                 )}
//                 {role === "MANAGER" && (
//                   <button
//                     onClick={() => deleteGuest(g.id)}
//                     className="btn btn-danger"
//                   >
//                     Delete
//                   </button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }


// src/components/GuestList.jsx
// import CheckoutForm from "./CheckoutForm";

// export default function GuestList({ guests, setEditGuest, fetchGuests, role }) {
//   return (
//     <div className="table-responsive">
//       <table className="table table-bordered table-hover">
//         <thead className="table-dark">
//           <tr>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Check-In Time</th>
//             <th>Check-Out Time</th>
//             <th>Payment Type</th>
//             <th>Payment Amount</th>
//             <th>Late Checkout Fee</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {guests.length > 0 ? (
//             guests.map((guest) => (
//               <tr key={guest.id}>
//                 <td>{guest.firstName}</td>
//                 <td>{guest.lastName}</td>
//                 <td>{guest.email}</td>
//                 <td>{guest.phone}</td>
//                 <td>{guest.checkInTime || "N/A"}</td>
//                 <td>{guest.checkOutTime || "Pending"}</td>
//                 <td>{guest.paymentType}</td>
//                 <td>${guest.paymentAmount?.toFixed(2)}</td>
//                 <td>${guest.lateCheckoutFee?.toFixed(2)}</td>
//                 <td>
//                   <button
//                     onClick={() => setEditGuest(guest)}
//                     className="btn btn-warning btn-sm me-2"
//                   >
//                     Edit
//                   </button>
//                   {!guest.checkOutTime && (role === "MANAGER" || role === "RECEPTION") && (
//                     <CheckoutForm guest={guest} refresh={fetchGuests} />
//                   )}
//                   {role === "MANAGER" && (
//                     <button
//                       onClick={async () => {
//                         if (window.confirm("Are you sure you want to delete this guest?")) {
//                           await api.delete(`/guests/${guest.id}`);
//                           fetchGuests();
//                         }
//                       }}
//                       className="btn btn-danger btn-sm ms-2"
//                     >
//                       Delete
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="10" className="text-center">No guests found</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// import CheckoutForm from "./CheckoutForm";
// import api from "../api";

// export default function GuestList({ guests = [], role, onEdit, onRefresh }) {
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this guest?")) {
//       try {
//         await api.delete(`/guests/${id}`);
//         onRefresh();
//       } catch {
//         alert("Failed to delete guest");
//       }
//     }
//   };

//   return (
//     <div className="table-responsive">
//       <table className="table table-striped table-bordered">
//         <thead className="table-dark">
//           <tr>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Check-In Time</th>
//             <th>Check-Out Time</th>
//             <th>Payment Type</th>
//             <th>Payment Amount</th>
//             <th>Late Checkout Fee</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {guests.length === 0 ? (
//             <tr>
//               <td colSpan="10" className="text-center">
//                 No guests found.
//               </td>
//             </tr>
//           ) : (
//             guests.map((guest) => (
//               <tr key={guest.id}>
//                 <td>{guest.firstName}</td>
//                 <td>{guest.lastName}</td>
//                 <td>{guest.email}</td>
//                 <td>{guest.phone}</td>
//                 <td>{guest.checkInTime ? new Date(guest.checkInTime).toLocaleString() : "N/A"}</td>
//                 <td>{guest.checkOutTime ? new Date(guest.checkOutTime).toLocaleString() : "Pending"}</td>
//                 <td>{guest.paymentType}</td>
//                 <td>{guest.paymentAmount != null ? guest.paymentAmount.toFixed(2) : "-"}</td>
//                 <td>{guest.lateCheckoutFee != null ? guest.lateCheckoutFee.toFixed(2) : "-"}</td>
//                 <td>
//                   <div className="d-flex gap-2">
//                     <button
//                       className="btn btn-sm btn-warning"
//                       onClick={() => onEdit(guest)}
//                     >
//                       Edit
//                     </button>

//                     {!guest.checkOutTime && (role === "MANAGER" || role === "RECEPTION") && (
//                       <CheckoutForm guest={guest} refresh={onRefresh} />
//                     )}

//                     {role === "MANAGER" && (
//                       <button
//                         className="btn btn-sm btn-danger"
//                         onClick={() => handleDelete(guest.id)}
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// GuestList.jsx
// import { useEffect, useState } from "react";
// import api from "../api";  // Adjust path as needed

// export default function GuestList() {
//   const [guests, setGuests] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     async function fetchGuests() {
//       try {
//         const res = await api.get("/guests");
//         setGuests(res.data);
//       } catch (e) {
//         setError("Failed to fetch guests");
//       }
//     }
//     fetchGuests();
//   }, []);

//   if (error) return <div>{error}</div>;

//   return (
//     <table className="table table-striped">
//       <thead>
//         <tr>
//           <th>First Name</th>
//           <th>Last Name</th>
//           <th>Email</th>
//           <th>Phone</th>
//           <th>Check In</th>
//           <th>Check Out</th>
//           <th>Payment Type</th>
//           <th>Payment Amount</th>
//           <th>Late Checkout Fee</th>
//         </tr>
//       </thead>
//       <tbody>
//         {guests.map((guest) => (
//           <tr key={guest.id}>
//             <td>{guest.firstName}</td>
//             <td>{guest.lastName}</td>
//             <td>{guest.email}</td>
//             <td>{guest.phone}</td>
//             <td>{guest.checkInTime ? new Date(guest.checkInTime).toLocaleString() : "N/A"}</td>
//             <td>{guest.checkOutTime ? new Date(guest.checkOutTime).toLocaleString() : "Pending"}</td>
//             <td>{guest.paymentType}</td>
//             <td>{guest.paymentAmount ?? "-"}</td>
//             <td>{guest.lateCheckoutFee ?? "-"}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// import CheckoutForm from "./CheckoutForm";
// import api from "../api";

// export default function GuestList({ guests = [], role, onEdit, onRefresh }) {
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this guest?")) {
//       try {
//         await api.delete(`/guests/${id}`);
//         onRefresh();
//       } catch {
//         alert("Failed to delete guest");
//       }
//     }
//   };

//   return (
//     <div className="table-responsive">
//       <table className="table table-striped table-bordered">
//         <thead className="table-dark">
//           <tr>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Check-In Time</th>
//             <th>Check-Out Time</th>
//             <th>Payment Type</th>
//             <th>Payment Amount</th>
//             <th>Late Checkout Fee</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {guests.length === 0 ? (
//             <tr>
//               <td colSpan="10" className="text-center">
//                 No guests found.
//               </td>
//             </tr>
//           ) : (
//             guests.map((guest) => (
//               <tr key={guest.id}>
//                 <td>{guest.firstName}</td>
//                 <td>{guest.lastName}</td>
//                 <td>{guest.email}</td>
//                 <td>{guest.phone}</td>
//                 <td>{guest.checkInTime ? new Date(guest.checkInTime).toLocaleString() : "N/A"}</td>
//                 <td>{guest.checkOutTime ? new Date(guest.checkOutTime).toLocaleString() : "Pending"}</td>
//                 <td>{guest.paymentType}</td>
//                 <td>{guest.paymentAmount != null ? guest.paymentAmount.toFixed(2) : "-"}</td>
//                 <td>{guest.lateCheckoutFee != null ? guest.lateCheckoutFee.toFixed(2) : "-"}</td>
//                 <td>
//                   <div className="d-flex gap-2">
//                     <button
//                       className="btn btn-sm btn-warning"
//                       onClick={() => onEdit(guest)}
//                     >
//                       Edit
//                     </button>

//                     {!guest.checkOutTime && (role === "MANAGER" || role === "RECEPTION") && (
//                       <CheckoutForm guest={guest} refresh={onRefresh} />
//                     )}

//                     {role === "MANAGER" && (
//                       <button
//                         className="btn btn-sm btn-danger"
//                         onClick={() => handleDelete(guest.id)}
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// import CheckoutForm from "./CheckoutForm";
// import api from "../api";

// export default function GuestList({ guests = [], role, onEdit, onRefresh }) {
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this guest?")) {
//       try {
//         await api.delete(`/guests/${id}`);
//         onRefresh();
//       } catch {
//         alert("Failed to delete guest");
//       }
//     }
//   };

//   return (
//     <div className="table-responsive">
//       <table className="table table-striped table-bordered">
//         <thead className="table-dark">
//           <tr>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Check-In Time</th>
//             <th>Check-Out Time</th>
//             <th>Payment Type</th>
//             <th>Payment Amount</th>
//             <th>Late Checkout Fee</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {guests.length === 0 ? (
//             <tr>
//               <td colSpan="10" className="text-center">
//                 No guests found.
//               </td>
//             </tr>
//           ) : (
//             guests.map((guest) => (
//               <tr key={guest.id}>
//                 <td>{guest.firstName}</td>
//                 <td>{guest.lastName}</td>
//                 <td>{guest.email}</td>
//                 <td>{guest.phone}</td>
//                 <td>
//                   {guest.checkInTime
//                     ? new Date(guest.checkInTime).toLocaleString()
//                     : "N/A"}
//                 </td>
//                 <td>
//                   {guest.checkOutTime
//                     ? new Date(guest.checkOutTime).toLocaleString()
//                     : "Pending"}
//                 </td>
//                 <td>{guest.paymentType}</td>
//                 <td>
//                   {guest.paymentAmount != null
//                     ? guest.paymentAmount.toFixed(2)
//                     : "-"}
//                 </td>
//                 <td>
//                   {guest.lateCheckoutFee != null
//                     ? guest.lateCheckoutFee.toFixed(2)
//                     : "-"}
//                 </td>
//                 <td>
//                   <div className="d-flex gap-2">
//                     <button
//                       className="btn btn-sm btn-warning"
//                       onClick={() => onEdit(guest)}
//                     >
//                       Edit
//                     </button>

//                     {!guest.checkOutTime &&
//                       (role === "MANAGER" || role === "RECEPTION") && (
//                         <CheckoutForm guest={guest} refresh={onRefresh} />
//                       )}

//                     {role === "MANAGER" && (
//                       <button
//                         className="btn btn-sm btn-danger"
//                         onClick={() => handleDelete(guest.id)}
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// GuestList.jsx
// import CheckoutForm from "./CheckoutForm"; // Import your real CheckoutForm component here
// import api from "../api";

// export default function GuestList({ guests = [], role, onEdit, onRefresh }) {
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this guest?")) {
//       try {
//         await api.delete(`/guests/${id}`);
//         onRefresh();
//       } catch {
//         alert("Failed to delete guest");
//       }
//     }
//   };

//   return (
//     <div className="table-responsive">
//       <table className="table table-striped table-bordered">
//         <thead className="table-dark">
//           <tr>
//             <th>First Name</th>
//             <th>Last Name</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>Check In</th>
//             <th>Check Out</th>
//             <th>Payment Type</th>
//             <th>Payment Amount</th>
//             <th>Late Checkout Fee</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {guests.length === 0 ? (
//             <tr>
//               <td colSpan="10" className="text-center">
//                 No guests found.
//               </td>
//             </tr>
//           ) : (
//             guests.map((guest) => (
//               <tr key={guest.id}>
//                 <td>{guest.firstName}</td>
//                 <td>{guest.lastName}</td>
//                 <td>{guest.email}</td>
//                 <td>{guest.phone}</td>
//                 <td>{guest.checkInTime ? new Date(guest.checkInTime).toLocaleString() : "N/A"}</td>
//                 <td>{guest.checkOutTime ? new Date(guest.checkOutTime).toLocaleString() : "Pending"}</td>
//                 <td>{guest.paymentType}</td>
//                 <td>{guest.paymentAmount != null ? guest.paymentAmount.toFixed(2) : "-"}</td>
//                 <td>{guest.lateCheckoutFee != null ? guest.lateCheckoutFee.toFixed(2) : "-"}</td>
//                 <td>
//                   <div className="d-flex gap-2">
//                     <button
//                       className="btn btn-sm btn-warning"
//                       onClick={() => onEdit(guest)}
//                     >
//                       Edit
//                     </button>

//                     {!guest.checkOutTime && (role === "MANAGER" || role === "RECEPTION") && (
//                       <CheckoutForm guest={guest} refresh={onRefresh} />
//                     )}

//                     {role === "MANAGER" && (
//                       <button
//                         className="btn btn-sm btn-danger"
//                         onClick={() => handleDelete(guest.id)}
//                       >
//                         Delete
//                       </button>
//                     )}
//                   </div>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// src/components/GuestList.jsx
// src/components/GuestList.jsx
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function GuestList() {
//   const [guests, setGuests] = useState([]);

//   const fetchGuests = async () => {
//     try {
//       const response = await axios.get("http://localhost:9002/api/guests");
//       setGuests(response.data);
//     } catch (error) {
//       console.error("Error fetching guests:", error);
//       alert("Failed to load guest list.");
//     }
//   };

//   useEffect(() => {
//     fetchGuests();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this guest?")) return;
//     try {
//       await axios.delete(`http://localhost:9002/api/guests/${id}`);
//       setGuests(guests.filter((guest) => guest.id !== id));
//     } catch (error) {
//       console.error("Error deleting guest:", error);
//       alert("Failed to delete guest.");
//     }
//   };

//   return (
//     <div className="card p-4 shadow mt-4">
//       <h4 className="mb-3">Guest List</h4>
//       {guests.length === 0 ? (
//         <p>No guests found.</p>
//       ) : (
//         <table className="table table-striped">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>First Name</th>
//               <th>Last Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Check-In</th>
//               <th>Check-Out</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {guests.map((guest, index) => (
//               <tr key={guest.id}>
//                 <td>{index + 1}</td>
//                 <td>{guest.firstName}</td>
//                 <td>{guest.lastName}</td>
//                 <td>{guest.email}</td>
//                 <td>{guest.phone}</td>
//                 <td>{guest.checkInDate}</td>
//                 <td>{guest.checkOutDate}</td>
//                 <td>
//                   <button
//                     className="btn btn-danger btn-sm"
//                     onClick={() => handleDelete(guest.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

// src/components/GuestList.jsx
// src/components/GuestList.jsx
import React from "react";
import CheckoutForm from "./CheckoutForm";
import api from "../api";

export default function GuestList({ guests = [], role, onEdit, onRefresh, search }) {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this guest?")) {
      try {
        await api.delete(`/guests/${id}`);
        onRefresh();
      } catch {
        alert("Failed to delete guest");
      }
    }
  };

  // Filter guests by search term
  const filteredGuests = guests.filter((g) =>
    `${g.firstName} ${g.lastName} ${g.email} ${g.phone}`.toLowerCase().includes(search?.toLowerCase() || "")
  );

  return (
    <div className="table-responsive">
      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          <tr>
            <th>First Name</th><th>Last Name</th><th>Email</th><th>Phone</th>
            <th>Check In</th><th>Check Out</th><th>Payment Type</th>
            <th>Payment Amount</th><th>Late Checkout Fee</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredGuests.length === 0 ? (
            <tr>
              <td colSpan="10" className="text-center">No guests found.</td>
            </tr>
          ) : (
            filteredGuests.map((guest) => (
              <tr key={guest.id}>
                <td>{guest.firstName}</td>
                <td>{guest.lastName}</td>
                <td>{guest.email}</td>
                <td>{guest.phone}</td>
                <td>{guest.checkInTime ? new Date(guest.checkInTime).toLocaleString() : "N/A"}</td>
                <td>{guest.checkOutTime ? new Date(guest.checkOutTime).toLocaleString() : "Pending"}</td>
                <td>{guest.paymentType || "-"}</td>
                <td>{guest.paymentAmount != null ? guest.paymentAmount.toFixed(2) : "-"}</td>
                <td>{guest.lateCheckoutFee != null ? guest.lateCheckoutFee.toFixed(2) : "-"}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-warning" onClick={() => onEdit(guest)}>Edit</button>
                    {!guest.checkOutTime && (role === "MANAGER" || role === "RECEPTION") && (
                      <CheckoutForm guest={guest} refresh={onRefresh} />
                    )}
                    {role === "MANAGER" && (
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(guest.id)}>Delete</button>
                    )}
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
