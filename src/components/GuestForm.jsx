// src/components/GuestForm.jsx
// import { useState } from "react";
// import axios from "axios";

// export default function GuestForm({ onGuestAdded }) {
//   const [guest, setGuest] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     checkInDate: "",
//     checkOutDate: "",
//   });

//   const handleChange = (e) => {
//     setGuest({ ...guest, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//         //await api.post("/guests/checkin", form);
//       await axios.post("http://localhost:9002/api/guests/checkin", guest);
//       alert("Guest added successfully!");
//       setGuest({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         checkInDate: "",
//         checkOutDate: "",
//       });
//       if (onGuestAdded) onGuestAdded();
//     } catch (error) {
//       console.error("Error adding guest:", error);
//       alert("Failed to add guest.");
//     }
//   };

//   return (
//     <div className="card p-4 shadow">
//       <h4 className="mb-3">Add Guest</h4>
//       <form onSubmit={handleSubmit}>
//         <div className="mb-3">
//           <label className="form-label">First Name</label>
//           <input
//             type="text"
//             className="form-control"
//             name="firstName"
//             value={guest.firstName}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Last Name</label>
//           <input
//             type="text"
//             className="form-control"
//             name="lastName"
//             value={guest.lastName}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Email</label>
//           <input
//             type="email"
//             className="form-control"
//             name="email"
//             value={guest.email}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Phone</label>
//           <input
//             type="text"
//             className="form-control"
//             name="phone"
//             value={guest.phone}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Check-In Date</label>
//           <input
//             type="date"
//             className="form-control"
//             name="checkInDate"
//             value={guest.checkInDate}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="mb-3">
//           <label className="form-label">Check-Out Date</label>
//           <input
//             type="date"
//             className="form-control"
//             name="checkOutDate"
//             value={guest.checkOutDate}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <button type="submit" className="btn btn-primary w-100">
//           Add Guest
//         </button>
//       </form>
//     </div>
//   );
// }

// 

// import { useState } from "react";
// import axios from "axios";

// export default function GuestForm({ refresh }) {
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     checkInTime: "",
//     checkOutTime: "",
//     paymentType: "CASH",
//     paymentAmount: "",
//     lateCheckoutFee: "",
//   });

//   const paymentOptions = ["CASH", "CARD", "ONLINE"];

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       ...form,
//       checkInTime: form.checkInTime ? form.checkInTime + ":00" : null,
//       checkOutTime: form.checkOutTime ? form.checkOutTime + ":00" : null
//     };

//     try {
//       await axios.post("http://localhost:9002/guests/checkin", payload, {
//         headers: {
//           "Content-Type": "application/json",
//           "X-User-Role": "Manager"
//         }
//       });
//       refresh();
//       setForm({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         checkInTime: "",
//         checkOutTime: "",
//         paymentType: "CASH",
//         paymentAmount: "",
//         lateCheckoutFee: "",
//       });
//     } catch (err) {
//       console.error(err);
//       alert("Check-in failed.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-4 border rounded bg-light">
//       <h3 className="mb-4 text-primary">Guest Check-In</h3>
//       <div className="row g-3">
//         <div className="col-md-6">
//           <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className="form-control" required />
//         </div>
//         <div className="col-md-6">
//           <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className="form-control" required />
//         </div>
//         <div className="col-12">
//           <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="form-control" required />
//         </div>
//         <div className="col-12">
//           <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="form-control" required />
//         </div>
//         <div className="col-md-6">
//           <input type="datetime-local" name="checkInTime" value={form.checkInTime} onChange={handleChange} className="form-control" />
//         </div>
//         <div className="col-md-6">
//           <input type="datetime-local" name="checkOutTime" value={form.checkOutTime} onChange={handleChange} className="form-control" />
//         </div>
//         <div className="col-md-6">
//           <select name="paymentType" value={form.paymentType} onChange={handleChange} className="form-select">
//             {paymentOptions.map((opt) => (
//               <option key={opt} value={opt}>{opt}</option>
//             ))}
//           </select>
//         </div>
//         <div className="col-md-3">
//           <input type="number" name="paymentAmount" placeholder="Payment Amount" value={form.paymentAmount} onChange={handleChange} className="form-control" step="0.01" />
//         </div>
//         <div className="col-md-3">
//           <input type="number" name="lateCheckoutFee" placeholder="Late Checkout Fee" value={form.lateCheckoutFee} onChange={handleChange} className="form-control" step="0.01" />
//         </div>
//       </div>
//       <div className="mt-4">
//         <button type="submit" className="btn btn-primary">Check In</button>
//       </div>
//     </form>
//   );
// }

// src/components/GuestForm.jsx
// import { useState } from "react";
// import axios from "axios";

// const GuestForm = ({ onGuestAdded }) => {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     checkInDate: "",
//     checkOutDate: "",
//     paymentAmount: "",
//     paymentType: "cash",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await axios.post("http://localhost:9002/api/guests", formData);
//       alert("Guest added successfully!");
//       setFormData({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         checkInDate: "",
//         checkOutDate: "",
//         paymentAmount: "",
//         paymentType: "cash",
//       });
//       if (onGuestAdded) {
//         onGuestAdded(response.data);
//       }
//     } catch (error) {
//       console.error("Error adding guest:", error);
//       alert("Failed to add guest.");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <div className="card shadow">
//         <div className="card-header bg-primary text-white">
//           <h4 className="mb-0">Add Guest</h4>
//         </div>
//         <div className="card-body">
//           <form onSubmit={handleSubmit}>
//             <div className="row mb-3">
//               <div className="col">
//                 <label className="form-label">First Name</label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   className="form-control"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col">
//                 <label className="form-label">Last Name</label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   className="form-control"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             <div className="row mb-3">
//               <div className="col">
//                 <label className="form-label">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   className="form-control"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col">
//                 <label className="form-label">Phone</label>
//                 <input
//                   type="text"
//                   name="phone"
//                   className="form-control"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             <div className="row mb-3">
//               <div className="col">
//                 <label className="form-label">Check-In Date</label>
//                 <input
//                   type="date"
//                   name="checkInDate"
//                   className="form-control"
//                   value={formData.checkInDate}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col">
//                 <label className="form-label">Check-Out Date</label>
//                 <input
//                   type="date"
//                   name="checkOutDate"
//                   className="form-control"
//                   value={formData.checkOutDate}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//             </div>

//             <div className="row mb-3">
//               <div className="col">
//                 <label className="form-label">Payment Amount</label>
//                 <input
//                   type="number"
//                   name="paymentAmount"
//                   className="form-control"
//                   value={formData.paymentAmount}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>
//               <div className="col">
//                 <label className="form-label">Payment Type</label>
//                 <select
//                   name="paymentType"
//                   className="form-select"
//                   value={formData.paymentType}
//                   onChange={handleChange}
//                 >
//                   <option value="cash">Cash</option>
//                   <option value="card">Card</option>
//                   <option value="mobile">Mobile Money</option>
//                 </select>
//               </div>
//             </div>

//             <button type="submit" className="btn btn-success w-100">
//               Save Guest
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

//export default GuestForm;
// import { useState, useEffect } from "react";
// import api from "../api";

// export default function GuestForm({ refresh, editingGuest, setEditingGuest }) {
//   const [guest, setGuest] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     checkInDate: "",
//     checkOutDate: "",
//     paymentAmount: "",
//     paymentType: "CASH",
//   });

//   useEffect(() => {
//     if (editingGuest) {
//       setGuest({
//         ...editingGuest,
//         checkInDate: editingGuest.checkInTime?.slice(0, 16) || "",
//         checkOutDate: editingGuest.checkOutTime?.slice(0, 16) || "",
//         paymentType: editingGuest.paymentType || "CASH",
//       });
//     }
//   }, [editingGuest]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setGuest((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingGuest) {
//         await api.put(`/guests/${editingGuest.id}`, guest);
//         setEditingGuest(null);
//       } else {
//         await api.post("/guests", guest);
//       }
//       setGuest({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         checkInDate: "",
//         checkOutDate: "",
//         paymentAmount: "",
//         paymentType: "CASH",
//       });
//       refresh();
//     } catch (err) {
//       console.error("Failed to save guest:", err);
//       alert("Failed to save guest. Check console for details.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div className="mb-2">
//         <input
//           type="text"
//           className="form-control"
//           name="firstName"
//           placeholder="First Name"
//           value={guest.firstName}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="mb-2">
//         <input
//           type="text"
//           className="form-control"
//           name="lastName"
//           placeholder="Last Name"
//           value={guest.lastName}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="mb-2">
//         <input
//           type="email"
//           className="form-control"
//           name="email"
//           placeholder="Email"
//           value={guest.email}
//           onChange={handleChange}
//         />
//       </div>
//       <div className="mb-2">
//         <input
//           type="text"
//           className="form-control"
//           name="phone"
//           placeholder="Phone"
//           value={guest.phone}
//           onChange={handleChange}
//         />
//       </div>
//       <div className="mb-2">
//         <input
//           type="datetime-local"
//           className="form-control"
//           name="checkInDate"
//           value={guest.checkInDate}
//           onChange={handleChange}
//         />
//       </div>
//       <div className="mb-2">
//         <input
//           type="datetime-local"
//           className="form-control"
//           name="checkOutDate"
//           value={guest.checkOutDate}
//           onChange={handleChange}
//         />
//       </div>
//       <div className="mb-2">
//         <select
//           className="form-select"
//           name="paymentType"
//           value={guest.paymentType}
//           onChange={handleChange}
//         >
//           <option value="CASH">Cash</option>
//           <option value="CREDIT_CARD">Credit Card</option>
//           <option value="DEBIT_CARD">Debit Card</option>
//         </select>
//       </div>
//       <div className="mb-2">
//         <input
//           type="number"
//           className="form-control"
//           name="paymentAmount"
//           placeholder="Payment Amount"
//           value={guest.paymentAmount}
//           onChange={handleChange}
//         />
//       </div>
//       <button type="submit" className="btn btn-primary w-100">
//         {editingGuest ? "Update Guest" : "Add Guest"}
//       </button>
//     </form>
//   );
// }

// import { useState, useEffect } from "react";
// import api from "../api";

// export default function GuestForm({ refresh, editingGuest, setEditingGuest }) {
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     checkInTime: "",
//     checkOutTime: "",
//     paymentType: "CASH",
//     paymentAmount: "",
//     lateCheckoutFee: "",
//   });

//   const paymentOptions = ["CASH", "DEBIT", "CREDIT", "OTHER"];

//   // When editingGuest changes, populate the form
//   useEffect(() => {
//     if (editingGuest) {
//       setForm({
//         firstName: editingGuest.firstName || "",
//         lastName: editingGuest.lastName || "",
//         email: editingGuest.email || "",
//         phone: editingGuest.phone || "",
//         checkInTime: editingGuest.checkInTime
//           ? editingGuest.checkInTime.slice(0, 16)
//           : "",
//         checkOutTime: editingGuest.checkOutTime
//           ? editingGuest.checkOutTime.slice(0, 16)
//           : "",
//         paymentType: editingGuest.paymentType || "CASH",
//         paymentAmount: editingGuest.paymentAmount || "",
//         lateCheckoutFee: editingGuest.lateCheckoutFee || "",
//       });
//     } else {
//       setForm({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         checkInTime: "",
//         checkOutTime: "",
//         paymentType: "CASH",
//         paymentAmount: "",
//         lateCheckoutFee: "",
//       });
//     }
//   }, [editingGuest]);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const normalizePayload = (f) => ({
//     ...f,
//     paymentAmount: f.paymentAmount === "" ? null : parseFloat(f.paymentAmount),
//     lateCheckoutFee: f.lateCheckoutFee === "" ? null : parseFloat(f.lateCheckoutFee),
//     checkInTime: f.checkInTime ? f.checkInTime + ":00" : null,
//     checkOutTime: f.checkOutTime ? f.checkOutTime + ":00" : null,
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const payload = normalizePayload(form);

//     try {
//       if (editingGuest) {
//         await api.put(`/guests/${editingGuest.id}`, payload);
//         alert("Guest updated successfully!");
//       } else {
//         await api.post("/guests/checkin", payload);
//         alert("Guest checked in successfully!");
//       }
//       setEditingGuest(null);
//       refresh();
//       setForm({
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         checkInTime: "",
//         checkOutTime: "",
//         paymentType: "CASH",
//         paymentAmount: "",
//         lateCheckoutFee: "",
//       });
//     } catch (err) {
//       console.error(err.response || err);
//       alert("Failed to save guest. Check console for details.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-4 border rounded bg-light">
//       <h3 className="mb-4 text-primary">
//         {editingGuest ? "Edit Guest" : "Guest Check-In"}
//       </h3>

//       <div className="row g-3">
//         <div className="col-md-6">
//           <input
//             type="text"
//             name="firstName"
//             value={form.firstName}
//             onChange={handleChange}
//             placeholder="First Name"
//             className="form-control"
//             required
//           />
//         </div>
//         <div className="col-md-6">
//           <input
//             type="text"
//             name="lastName"
//             value={form.lastName}
//             onChange={handleChange}
//             placeholder="Last Name"
//             className="form-control"
//             required
//           />
//         </div>
//         <div className="col-12">
//           <input
//             type="email"
//             name="email"
//             value={form.email}
//             onChange={handleChange}
//             placeholder="Email"
//             className="form-control"
//             required
//           />
//         </div>
//         <div className="col-12">
//           <input
//             type="tel"
//             name="phone"
//             value={form.phone}
//             onChange={handleChange}
//             placeholder="Phone"
//             className="form-control"
//             required
//           />
//         </div>
//         <div className="col-md-6">
//           <input
//             type="datetime-local"
//             name="checkInTime"
//             value={form.checkInTime}
//             onChange={handleChange}
//             className="form-control"
//           />
//         </div>
//         <div className="col-md-6">
//           <input
//             type="datetime-local"
//             name="checkOutTime"
//             value={form.checkOutTime}
//             onChange={handleChange}
//             className="form-control"
//           />
//         </div>
//         <div className="col-md-6">
//           <select
//             name="paymentType"
//             value={form.paymentType}
//             onChange={handleChange}
//             className="form-select"
//           >
//             {paymentOptions.map((opt) => (
//               <option key={opt} value={opt}>{opt}</option>
//             ))}
//           </select>
//         </div>
//         <div className="col-md-3">
//           <input
//             type="number"
//             name="paymentAmount"
//             placeholder="Payment Amount"
//             value={form.paymentAmount}
//             onChange={handleChange}
//             className="form-control"
//             step="0.01"
//           />
//         </div>
//         <div className="col-md-3">
//           <input
//             type="number"
//             name="lateCheckoutFee"
//             placeholder="Late Checkout Fee"
//             value={form.lateCheckoutFee}
//             onChange={handleChange}
//             className="form-control"
//             step="0.01"
//           />
//         </div>
//       </div>

//       <div className="mt-4">
//         <button type="submit" className="btn btn-primary w-100">
//           {editingGuest ? "Update Guest" : "Check In"}
//         </button>
//       </div>
//     </form>
//   );
// }

import { useState, useEffect } from "react";
import api from "../api";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

export default function GuestForm({ refresh, editingGuest, setEditingGuest }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    checkInTime: "",
    checkOutTime: "",
    paymentType: "CASH",
    paymentAmount: "",
    lateCheckoutFee: "",
  });

  const paymentOptions = ["CASH", "DEBIT", "CREDIT", "OTHER"];

  // When editingGuest changes, populate the form
  useEffect(() => {
    if (editingGuest) {
      setForm({
        firstName: editingGuest.firstName || "",
        lastName: editingGuest.lastName || "",
        email: editingGuest.email || "",
        phone: editingGuest.phone || "",
        checkInTime: editingGuest.checkInTime
          ? editingGuest.checkInTime.slice(0, 16)
          : "",
        checkOutTime: editingGuest.checkOutTime
          ? editingGuest.checkOutTime.slice(0, 16)
          : "",
        paymentType: editingGuest.paymentType || "CASH",
        paymentAmount: editingGuest.paymentAmount || "",
        lateCheckoutFee: editingGuest.lateCheckoutFee || "",
      });
    } else {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        checkInTime: "",
        checkOutTime: "",
        paymentType: "CASH",
        paymentAmount: "",
        lateCheckoutFee: "",
      });
    }
  }, [editingGuest]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhoneChange = (value) =>
    setForm({ ...form, phone: value || "" });

  const normalizePayload = (f) => ({
    ...f,
    paymentAmount: f.paymentAmount === "" ? null : parseFloat(f.paymentAmount),
    lateCheckoutFee:
      f.lateCheckoutFee === "" ? null : parseFloat(f.lateCheckoutFee),
    checkInTime: f.checkInTime ? f.checkInTime + ":00" : null,
    checkOutTime: f.checkOutTime ? f.checkOutTime + ":00" : null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = normalizePayload(form);

    try {
      if (editingGuest) {
        await api.put(`/guests/${editingGuest.id}`, payload);
        alert("Guest updated successfully!");
      } else {
        await api.post("/guests/checkin", payload);
        alert("Guest checked in successfully!");
      }
      setEditingGuest(null);
      refresh();
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        checkInTime: "",
        checkOutTime: "",
        paymentType: "CASH",
        paymentAmount: "",
        lateCheckoutFee: "",
      });
    } catch (err) {
      console.error(err.response || err);
      alert("Failed to save guest. Check console for details.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-light">
      <h3 className="mb-4 text-primary">
        {editingGuest ? "Edit Guest" : "Guest Check-In"}
      </h3>

      <div className="row g-3">
        <div className="col-md-6">
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="form-control"
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="form-control"
            required
          />
        </div>
        <div className="col-12">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="form-control"
            required
          />
        </div>

        {/* International Phone Input */}
        <div className="col-12">
          <PhoneInput
            international
            defaultCountry="US"
            value={form.phone}
            onChange={handlePhoneChange}
            className="form-control"
            placeholder="Enter phone number"
            required
          />
        </div>

        <div className="col-md-6">
          <input
            type="datetime-local"
            name="checkInTime"
            value={form.checkInTime}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-6">
          <input
            type="datetime-local"
            name="checkOutTime"
            value={form.checkOutTime}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-6">
          <select
            name="paymentType"
            value={form.paymentType}
            onChange={handleChange}
            className="form-select"
          >
            {paymentOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <input
            type="number"
            name="paymentAmount"
            placeholder="Payment Amount"
            value={form.paymentAmount}
            onChange={handleChange}
            className="form-control"
            step="0.01"
          />
        </div>
        <div className="col-md-3">
          <input
            type="number"
            name="lateCheckoutFee"
            placeholder="Late Checkout Fee"
            value={form.lateCheckoutFee}
            onChange={handleChange}
            className="form-control"
            step="0.01"
          />
        </div>
      </div>

      <div className="mt-4">
        <button type="submit" className="btn btn-primary w-100">
          {editingGuest ? "Update Guest" : "Check In"}
        </button>
      </div>
    </form>
  );
}
