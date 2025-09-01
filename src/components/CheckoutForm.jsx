import { useState } from "react";
//import api from "./api";
// import axios from "axios";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [paymentAmount, setPaymentAmount] = useState("");

//   const handleCheckout = async () => {
//     try {
//       //await api.put(`/guests/${editGuest.id}`, updatedData);
//      // await axios.post("http://localhost:9002/api/guests
//       await axios.post(`http://localhost:9002/api/guests/checkout/${guest.id}`, {
//         paymentType,
//         paymentAmount,
//       });
//       refresh();
//     } catch {
//       alert("Checkout failed");
//     }
//   };

//   return (
//     <div className="d-flex flex-wrap align-items-center gap-2">
//       <select
//         className="form-select"
//         style={{ minWidth: "120px" }}
//         value={paymentType}
//         onChange={(e) => setPaymentType(e.target.value)}
//       >
//         <option value="CASH">Cash</option>
//         <option value="CARD">Card</option>
//       </select>
//       <input
//         type="number"
//         className="form-control"
//         style={{ maxWidth: "120px" }}
//         placeholder="Amount"
//         value={paymentAmount}
//         onChange={(e) => setPaymentAmount(e.target.value)}
//       />
//       <button
//         type="button"
//         className="btn btn-success"
//         onClick={handleCheckout}
//       >
//         Checkout
//       </button>
//     </div>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [paymentAmount, setPaymentAmount] = useState("");

//   const handleCheckout = async () => {
//     if (!paymentAmount || Number(paymentAmount) <= 0) {
//       alert("Please enter a valid payment amount.");
//       return;
//     }
//     try {
//       await api.post(`/guests/checkout/${guest.id}`, {
//         paymentType,
//         paymentAmount: parseFloat(paymentAmount),
//       });
//       refresh();
//       setPaymentAmount("");
//       setPaymentType("CASH");
//     } catch {
//       alert("Checkout failed");
//     }
//   };

//   return (
//     <div className="d-flex gap-2 align-items-center flex-wrap">
//       <select
//         className="form-select form-select-sm"
//         value={paymentType}
//         onChange={(e) => setPaymentType(e.target.value)}
//         style={{ width: "auto" }}
//       >
//         <option value="CASH">Cash</option>
//         <option value="CARD">Card</option>
//         <option value="ONLINE">Online</option>
//       </select>
//       <input
//         type="number"
//         className="form-control form-control-sm"
//         placeholder="Amount"
//         value={paymentAmount}
//         onChange={(e) => setPaymentAmount(e.target.value)}
//         style={{ width: "100px" }}
//         step="0.01"
//         min="0"
//       />
//       <button
//         type="button"
//         className="btn btn-success btn-sm"
//         onClick={handleCheckout}
//       >
//         Checkout
//       </button>
//     </div>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [show, setShow] = useState(false);
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [paymentAmount, setPaymentAmount] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post(`/guests/checkout/${guest.id}`, {
//         paymentType,
//         paymentAmount: parseFloat(paymentAmount),
//       });
//       setShow(false);
//       refresh();
//     } catch (err) {
//       alert("Checkout failed");
//     }
//   };

//   return (
//     <>
//       <button className="btn btn-sm btn-success" onClick={() => setShow(true)}>
//         Checkout
//       </button>

//       {show && (
//         <div className="modal show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog" role="document">
//             <form onSubmit={handleSubmit} className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Checkout {guest.firstName} {guest.lastName}</h5>
//                 <button type="button" className="btn-close" onClick={() => setShow(false)}></button>
//               </div>
//               <div className="modal-body">
//                 <div className="mb-3">
//                   <label className="form-label">Payment Type</label>
//                   <select
//                     className="form-select"
//                     value={paymentType}
//                     onChange={(e) => setPaymentType(e.target.value)}
//                   >
//                     <option value="CASH">CASH</option>
//                     <option value="CARD">CARD</option>
//                     <option value="ONLINE">ONLINE</option>
//                   </select>
//                 </div>
//                 <div className="mb-3">
//                   <label className="form-label">Payment Amount</label>
//                   <input
//                     type="number"
//                     step="0.01"
//                     className="form-control"
//                     value={paymentAmount}
//                     onChange={(e) => setPaymentAmount(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>
//               <div className="modal-footer">
//                 <button type="submit" className="btn btn-primary">Confirm Checkout</button>
//                 <button type="button" className="btn btn-secondary" onClick={() => setShow(false)}>Cancel</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// CheckoutForm.jsx
// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [loading, setLoading] = useState(false);

//   const handleCheckout = async () => {
//     setLoading(true);
//     try {
//       await api.post(`/guests/checkout/${guest.id}`, { paymentType });
//       alert("Checkout successful");
//       refresh();
//     } catch (err) {
//       alert("Checkout failed");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="d-flex align-items-center gap-2">
//       <select
//         value={paymentType}
//         onChange={(e) => setPaymentType(e.target.value)}
//         className="form-select form-select-sm"
//       >
//         <option value="CASH">Cash</option>
//         <option value="CARD">Card</option>
//         <option value="ONLINE">Online</option>
//       </select>
//       <button
//         disabled={loading}
//         onClick={handleCheckout}
//         className="btn btn-sm btn-success"
//       >
//         {loading ? "Processing..." : "Checkout"}
//       </button>
//     </div>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");

//   const handleCheckout = async () => {
//     try {
//       await api.post(`/guests/checkout/${guest.id}`, {
//         paymentType, // send exactly CASH, CARD, or ONLINE
//       });
//       alert("Guest checked out successfully!");
//       refresh(); // refresh guest list
//     } catch (err) {
//       console.error("Checkout failed:", err.response || err);
//       alert("Failed to checkout guest. Please try again.");
//     }
//   };

//   return (
//     <div className="d-flex gap-2">
//       <select
//         className="form-select form-select-sm"
//         value={paymentType}
//         onChange={(e) => setPaymentType(e.target.value)}
//       >
//         <option value="CASH">Cash</option>
//         <option value="CARD">Card</option>
//         <option value="ONLINE">Online</option>
//       </select>
//       <button
//         className="btn btn-sm btn-success"
//         onClick={handleCheckout}
//       >
//         Checkout
//       </button>
//     </div>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guestId, onClose, onCheckoutSuccess }) {
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [error, setError] = useState("");

//   const handleCheckout = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       await api.post(`/guests/${guestId}/checkout`, {
//         paymentAmount,
//         paymentType,
//       });
//       onCheckoutSuccess();
//       onClose();
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       setError("Failed to checkout guest. Please try again.");
//     }
//   };

//   return (
//     <div className="modal show" style={{ display: "block" }}>
//       <div className="modal-dialog">
//         <div className="modal-content">
//           <form onSubmit={handleCheckout}>
//             <div className="modal-header">
//               <h5 className="modal-title">Checkout Guest</h5>
//               <button type="button" className="btn-close" onClick={onClose}></button>
//             </div>
//             <div className="modal-body">
//               {error && <div className="alert alert-danger">{error}</div>}

//               <div className="mb-3">
//                 <label className="form-label">Payment Amount</label>
//                 <input
//                   type="number"
//                   className="form-control"
//                   value={paymentAmount}
//                   onChange={(e) => setPaymentAmount(e.target.value)}
//                   required
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label">Payment Type</label>
//                 <select
//                   className="form-select"
//                   value={paymentType}
//                   onChange={(e) => setPaymentType(e.target.value)}
//                 >
//                   <option value="CASH">Cash</option>
//                   <option value="CARD">Card</option>
//                   <option value="MOBILE_MONEY">Mobile Money</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer">
//               <button type="button" className="btn btn-secondary" onClick={onClose}>
//                 Cancel
//               </button>
//               <button type="submit" className="btn btn-primary">
//                 Checkout
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [showModal, setShowModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleCheckout = async () => {
//     setLoading(true);
//     try {
//       await api.post(`/guests/checkout/${guest.id}`, { paymentType });
//       setShowModal(false);
//       refresh();
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       alert("Failed to checkout guest. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <button
//         className="btn btn-sm btn-success"
//         onClick={() => setShowModal(true)}
//       >
//         Checkout
//       </button>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal show d-block" tabIndex="-1">
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <div className="modal-header">
//                 <h5 className="modal-title">Checkout {guest.firstName}</h5>
//                 <button
//                   type="button"
//                   className="btn-close"
//                   onClick={() => setShowModal(false)}
//                 ></button>
//               </div>
//               <div className="modal-body">
//                 <label className="form-label">Payment Type</label>
//                 <select
//                   className="form-select"
//                   value={paymentType}
//                   onChange={(e) => setPaymentType(e.target.value)}
//                 >
//                   <option value="CASH">Cash</option>
//                   <option value="CARD">Card</option>
//                   <option value="MOBILE">Mobile</option>
//                 </select>
//               </div>
//               <div className="modal-footer">
//                 <button
//                   type="button"
//                   className="btn btn-secondary"
//                   onClick={() => setShowModal(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="button"
//                   className="btn btn-primary"
//                   onClick={handleCheckout}
//                   disabled={loading}
//                 >
//                   {loading ? "Processing..." : "Checkout"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Modal backdrop */}
//       {showModal && <div className="modal-backdrop fade show"></div>}
//     </>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [showModal, setShowModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleCheckout = async () => {
//     setLoading(true);
//     try {
//       await api.post(
//         `/guests/checkout/${guest.id}`,
//         { paymentType },
//         { headers: { "X-User-Role": "MANAGER" } } // or "RECEPTION"
//       );
//       setShowModal(false);
//       refresh();
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       alert("Failed to checkout guest. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <button
//         className="btn btn-sm btn-success"
//         onClick={() => setShowModal(true)}
//       >
//         Checkout
//       </button>

//       {/* Modal */}
//       {showModal && (
//         <>
//           <div
//             className="modal fade show"
//             style={{ display: "block" }}
//             tabIndex="-1"
//             role="dialog"
//           >
//             <div className="modal-dialog" role="document">
//               <div className="modal-content">
//                 <div className="modal-header">
//                   <h5 className="modal-title">Checkout {guest.firstName}</h5>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setShowModal(false)}
//                   ></button>
//                 </div>
//                 <div className="modal-body">
//                   <label className="form-label">Payment Type</label>
//                   <select
//                     className="form-select"
//                     value={paymentType}
//                     onChange={(e) => setPaymentType(e.target.value)}
//                   >
//                     <option value="CASH">Cash</option>
//                     <option value="DEBIT">Debit</option>
//                     <option value="CREDIT">Credit</option>
//                     <option value="OTHER">Other</option>
//                     {/* CASH, DEBIT, CREDIT, OTHER, MOBILE */}
//                   </select>
//                 </div>
//                 <div className="modal-footer">
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => setShowModal(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="button"
//                     className="btn btn-primary"
//                     onClick={handleCheckout}
//                     disabled={loading}
//                   >
//                     {loading ? "Processing..." : "Checkout"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Modal backdrop */}
//           <div
//             className="modal-backdrop fade show"
//             onClick={() => setShowModal(false)}
//           ></div>
//         </>
//       )}
//     </>
//   );
// }

// import { useState } from "react";
// import api from "../api";
// import dayjs from "dayjs"; // npm install dayjs

// // Constants should match backend values
// const DAILY_RATE = 100;     // replace with your backend DAILY_RATE
// const LATE_CHECKOUT_FEE = 50;

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [showModal, setShowModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // calculate summary
//   const getSummary = () => {
//     if (!guest.checkInTime) return null;

//     const checkIn = dayjs(guest.checkInTime);
//     const checkout = dayjs(); // now
//     let daysStayed = checkout.diff(checkIn, "day");
//     daysStayed = daysStayed <= 0 ? 1 : daysStayed;

//     let total = DAILY_RATE * daysStayed;
//     let lateFee = 0;

//     const standardCheckoutTime = dayjs().hour(11).minute(0).second(0);
//     if (checkout.isAfter(standardCheckoutTime)) {
//       lateFee = LATE_CHECKOUT_FEE;
//       total += lateFee;
//     }

//     return { daysStayed, base: DAILY_RATE * daysStayed, lateFee, total };
//   };

//   const summary = getSummary();

//   const handleCheckout = async () => {
//     setLoading(true);
//     try {
//       await api.post(
//         `/guests/checkout/${guest.id}`,
//         { paymentType },
//         { headers: { "X-User-Role": "MANAGER" } }
//       );
//       setShowModal(false);
//       refresh();
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       alert("Failed to checkout guest. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <button
//         className="btn btn-sm btn-success"
//         onClick={() => setShowModal(true)}
//       >
//         Checkout
//       </button>

//       {showModal && (
//         <>
//           <div
//             className="modal fade show"
//             style={{ display: "block" }}
//             tabIndex="-1"
//           >
//             <div className="modal-dialog">
//               <div className="modal-content">
//                 <div className="modal-header">
//                   <h5 className="modal-title">Checkout {guest.firstName}</h5>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setShowModal(false)}
//                   ></button>
//                 </div>
//                 <div className="modal-body">
//                   <label className="form-label">Payment Type</label>
//                   <select
//                     className="form-select mb-3"
//                     value={paymentType}
//                     onChange={(e) => setPaymentType(e.target.value)}
//                   >
//                     <option value="CASH">Cash</option>
//                     <option value="DEBIT">Debit</option>
//                     <option value="CREDIT">Credit</option>
//                     <option value="OTHER">Other</option>
//                   </select>

//                   {summary && (
//                     <div className="alert alert-info">
//                       <p>
//                         <strong>Days Stayed:</strong> {summary.daysStayed}
//                       </p>
//                       <p>
//                         <strong>Base Amount:</strong> ${summary.base}
//                       </p>
//                       <p>
//                         <strong>Late Checkout Fee:</strong> ${summary.lateFee}
//                       </p>
//                       <hr />
//                       <p className="fw-bold">
//                         Total Payment: ${summary.total}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//                 <div className="modal-footer">
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => setShowModal(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="button"
//                     className="btn btn-primary"
//                     onClick={handleCheckout}
//                     disabled={loading}
//                   >
//                     {loading ? "Processing..." : "Confirm Checkout"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div
//             className="modal-backdrop fade show"
//             onClick={() => setShowModal(false)}
//           ></div>
//         </>
//       )}
//     </>
//   );
// }

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [showModal, setShowModal] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [summary, setSummary] = useState(null);

//   const handleCheckout = async () => {
//     setLoading(true);
//     try {
//       // Send checkout request
//       const response = await api.post(
//         `/guests/checkout/${guest.id}`,
//         { paymentType },
//         { headers: { "X-User-Role": "MANAGER" } } // or "RECEPTION"
//       );

//       // Backend now returns Guest with paymentAmount and lateCheckoutFee
//       const updatedGuest = response.data;

//       // Build summary from backend response
//       const daysStayed =
//         Math.max(
//           1,
//           new Date(updatedGuest.checkOutTime).getDate() -
//             new Date(updatedGuest.checkInTime).getDate()
//         ); // optional, you can calculate days stayed if needed
//       setSummary({
//         daysStayed,
//         baseAmount: updatedGuest.paymentAmount.subtract
//           ? updatedGuest.paymentAmount.subtract(updatedGuest.lateCheckoutFee)
//           : updatedGuest.paymentAmount - updatedGuest.lateCheckoutFee,
//         lateFee: updatedGuest.lateCheckoutFee,
//         total: updatedGuest.paymentAmount,
//       });

//       setShowModal(false);
//       refresh();
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       alert("Failed to checkout guest. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <button
//         className="btn btn-sm btn-success"
//         onClick={() => setShowModal(true)}
//       >
//         Checkout
//       </button>

//       {showModal && (
//         <>
//           <div
//             className="modal fade show"
//             style={{ display: "block" }}
//             tabIndex="-1"
//           >
//             <div className="modal-dialog">
//               <div className="modal-content">
//                 <div className="modal-header">
//                   <h5 className="modal-title">Checkout {guest.firstName}</h5>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setShowModal(false)}
//                   ></button>
//                 </div>

//                 <div className="modal-body">
//                   <label className="form-label">Payment Type</label>
//                   <select
//                     className="form-select mb-3"
//                     value={paymentType}
//                     onChange={(e) => setPaymentType(e.target.value)}
//                   >
//                     <option value="CASH">Cash</option>
//                     <option value="DEBIT">Debit</option>
//                     <option value="CREDIT">Credit</option>
//                     <option value="OTHER">Other</option>
//                   </select>

//                   {summary && (
//                     <div className="alert alert-info">
//                       <p>
//                         <strong>Days Stayed:</strong> {summary.daysStayed}
//                       </p>
//                       <p>
//                         <strong>Base Amount:</strong> K{summary.baseAmount}
//                       </p>
//                       <p>
//                         <strong>Late Checkout Fee:</strong> K{summary.lateFee}
//                       </p>
//                       <hr />
//                       <p className="fw-bold">
//                         Total Payment: K{summary.total}
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 <div className="modal-footer">
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => setShowModal(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="button"
//                     className="btn btn-primary"
//                     onClick={handleCheckout}
// //                     disabled={loading}
//                   >
//                     {loading ? "Processing..." : "Confirm Checkout"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div
//             className="modal-backdrop fade show"
//             onClick={() => setShowModal(false)}
//           ></div>
//         </>
//       )}
//     </>
//   );
// }

import { useState } from "react";
import api from "../api";
import dayjs from "dayjs"; // npm install dayjs

// Constants should match backend values
const DAILY_RATE = 100;     // replace with your backend DAILY_RATE
const LATE_CHECKOUT_FEE = 50;

export default function CheckoutForm({ guest, refresh }) {
  const [paymentType, setPaymentType] = useState("CASH");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // calculate summary
  const getSummary = () => {
    if (!guest.checkInTime) return null;

    const checkIn = dayjs(guest.checkInTime);
    const checkout = dayjs(); // now
    let daysStayed = checkout.diff(checkIn, "day");
    daysStayed = daysStayed <= 0 ? 1 : daysStayed;

    let base = DAILY_RATE * daysStayed;
    let lateFee = 0;

    // Only apply late fee if checkout is after 11 AM on *the last day*
    const standardCheckoutTime = checkout
      .hour(11)
      .minute(0)
      .second(0);

    if (checkout.isAfter(standardCheckoutTime)) {
      lateFee = LATE_CHECKOUT_FEE;
    }

    const total = base + lateFee;

    return { daysStayed, base, lateFee, total };
  };

  const summary = getSummary();

  const handleCheckout = async () => {
    setLoading(true);
    try {
      await api.post(
        `/guests/checkout/${guest.id}`,
        { paymentType },
        { headers: { "X-User-Role": "MANAGER" } }
      );
      setShowModal(false);
      refresh();
    } catch (err) {
      console.error("Checkout failed:", err);
      alert("Failed to checkout guest. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        className="btn btn-sm btn-success"
        onClick={() => setShowModal(true)}
      >
        Checkout
      </button>

      {showModal && (
        <>
          <div
            className="modal fade show"
            style={{ display: "block" }}
            tabIndex="-1"
          >
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Checkout {guest.firstName}</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <label className="form-label">Payment Type</label>
                  <select
                    className="form-select mb-3"
                    value={paymentType}
                    onChange={(e) => setPaymentType(e.target.value)}
                  >
                    <option value="CASH">Cash</option>
                    <option value="DEBIT">Debit</option>
                    <option value="CREDIT">Credit</option>
                    <option value="OTHER">Other</option>
                  </select>

                  {summary && (
                    <div className="alert alert-info">
                      <p>
                        <strong>Days Stayed:</strong> {summary.daysStayed}
                      </p>
                      <p>
                        <strong>Base Amount:</strong> K{summary.base}
                      </p>
                      <p>
                        <strong>Late Checkout Fee:</strong> K{summary.lateFee}
                      </p>
                      <hr />
                      <p className="fw-bold">
                        Total Payment: K{summary.total}
                      </p>
                    </div>
                  )}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleCheckout}
                    disabled={loading}
                  >
                    {loading ? "Processing..." : "Confirm Checkout"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="modal-backdrop fade show"
            onClick={() => setShowModal(false)}
          ></div>
        </>
      )}
    </>
  );
}

// import { useState } from "react";
// import api from "../api";

// export default function CheckoutForm({ guest, refresh }) {
//   const [paymentType, setPaymentType] = useState("CASH");
//   const [showModal, setShowModal] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [summary, setSummary] = useState(null);

//   const openModal = async () => {
//     try {
//       const res = await api.post(`/guests/checkout-preview/${guest.id}`, {}, {
//         headers: { "X-User-Role": "MANAGER" }
//       });
//       setSummary(res.data);
//       setShowModal(true);
//     } catch (err) {
//       console.error("Failed to fetch checkout preview:", err);
//       alert("Could not fetch checkout summary.");
//     }
//   };

//   const handleCheckout = async () => {
//     setLoading(true);
//     try {
//       await api.post(
//         `/guests/checkout/${guest.id}`,
//         { paymentType },
//         { headers: { "X-User-Role": "MANAGER" } }
//       );
//       setShowModal(false);
//       refresh();
//     } catch (err) {
//       console.error("Checkout failed:", err);
//       alert("Failed to checkout guest. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <button
//         className="btn btn-sm btn-success"
//         onClick={openModal}
//       >
//         Checkout
//       </button>

//       {showModal && (
//         <>
//           <div
//             className="modal fade show"
//             style={{ display: "block" }}
//             tabIndex="-1"
//           >
//             <div className="modal-dialog">
//               <div className="modal-content">
//                 <div className="modal-header">
//                   <h5 className="modal-title">Checkout {guest.firstName}</h5>
//                   <button
//                     type="button"
//                     className="btn-close"
//                     onClick={() => setShowModal(false)}
//                   ></button>
//                 </div>
//                 <div className="modal-body">
//                   <label className="form-label">Payment Type</label>
//                   <select
//                     className="form-select mb-3"
//                     value={paymentType}
//                     onChange={(e) => setPaymentType(e.target.value)}
//                   >
//                     <option value="CASH">Cash</option>
//                     <option value="DEBIT">Debit</option>
//                     <option value="CREDIT">Credit</option>
//                     <option value="OTHER">Other</option>
//                   </select>

//                   {summary && (
//                     <div className="alert alert-info">
//                       <p><strong>Days Stayed:</strong> {summary.daysStayed}</p>
//                       <p><strong>Base Amount:</strong> ${summary.base}</p>
//                       <p><strong>Late Checkout Fee:</strong> ${summary.lateFee}</p>
//                       <hr />
//                       <p className="fw-bold">Collect Amount: ${summary.total}</p>
//                     </div>
//                   )}
//                 </div>
//                 <div className="modal-footer">
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => setShowModal(false)}
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="button"
//                     className="btn btn-primary"
//                     onClick={handleCheckout}
//                     disabled={loading}
//                   >
//                     {loading ? "Processing..." : "Confirm Checkout"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div
//             className="modal-backdrop fade show"
//             onClick={() => setShowModal(false)}
//           ></div>
//         </>
//       )}
//     </>
//   );
// }
