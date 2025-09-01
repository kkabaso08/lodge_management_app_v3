import 'bootstrap/dist/css/bootstrap.css';
import 'react-phone-number-input/style.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React from 'react';
import ReactDOM from 'react-dom/client';
//import App from './App';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path='/login' element={<Login />} />
				<Route path='/register' element={<Register />} />
				<Route
					path="/"
					element={
						<ProtectedRoute allowedRoles={["MANAGER", "RECEPTION"]}>
							<Dashboard />
						</ProtectedRoute>
					}
				/>
				<Route path="/unauthorized" element={<Unauthorized />} />

        		<Route path="*" element={<p className="text-center mt-5">Page Not Found</p>} />
			</Routes>
		</BrowserRouter>
	</React.StrictMode>,
);
