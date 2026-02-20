// function Hero() {
//     return ( 
//          <section className="text-center py-5">
//       <div className="container">
//         <h1 style={{ fontWeight: "500", fontSize: "32px" }}>
//           Open a free demat and trading account online
//         </h1>

//         <p className="text-muted mt-3">
//           Start investing brokerage free and join a community of investors and traders
//         </p>

//         <div className="row justify-content-center mt-4">
//           <div className="col-md-4">
//             <div className="input-group">
//               <span className="input-group-text">+91</span>
//               <input
//                 type="text"
//                 className="form-control"
//                 placeholder="Enter your mobile number"
//               />
//             </div>

//             <button
//               className="btn w-100 mt-3"
//               style={{
//                 backgroundColor: "#387ed1",
//                 color: "white",
//                 padding: "10px",
//                 fontWeight: "500",
//               }}
//             >
//               Get OTP
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//      );
// }

// export default Hero;

// import { useState } from "react";

// function Hero() {

//   const [isSignup, setIsSignup] = useState(true);

//   return ( 
//     <section className="text-center py-5">
//       <div className="container">
//         <h1 style={{ fontWeight: "500", fontSize: "32px" }}>
//           Open a free demat and trading account online
//         </h1>

//         <p className="text-muted mt-3">
//           Start investing brokerage free and join a community of investors and traders
//         </p>

//         <div className="row justify-content-center mt-4">
//           <div className="col-md-4">

//             {/* Toggle Buttons */}
//             <div className="d-flex mb-3">
//               <button
//                 className="btn w-50"
//                 onClick={() => setIsSignup(true)}
//                 style={{
//                   backgroundColor: isSignup ? "#387ed1" : "#f1f1f1",
//                   color: isSignup ? "white" : "black",
//                   borderRadius: "0",
//                   fontWeight: "500",
//                 }}
//               >
//                 Sign Up
//               </button>

//               <button
//                 className="btn w-50"
//                 onClick={() => setIsSignup(false)}
//                 style={{
//                   backgroundColor: !isSignup ? "#387ed1" : "#f1f1f1",
//                   color: !isSignup ? "white" : "black",
//                   borderRadius: "0",
//                   fontWeight: "500",
//                 }}
//               >
//                 Sign In
//               </button>
//             </div>

//             {/* Conditional Form */}
//             {isSignup ? (
//               <>
//                 <div className="input-group">
//                   <span className="input-group-text">+91</span>
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Enter your mobile number"
//                   />
//                 </div>

//                 <button
//                   className="btn w-100 mt-3"
//                   style={{
//                     backgroundColor: "#387ed1",
//                     color: "white",
//                     padding: "10px",
//                     fontWeight: "500",
//                   }}
//                 >
//                   Get OTP
//                 </button>
//               </>
//             ) : (
//               <>
//                 <input
//                   type="email"
//                   className="form-control mb-3"
//                   placeholder="Enter your email"
//                 />

//                 <input
//                   type="password"
//                   className="form-control mb-3"
//                   placeholder="Enter your password"
//                 />

//                 <button
//                   className="btn w-100"
//                   style={{
//                     backgroundColor: "#387ed1",
//                     color: "white",
//                     padding: "10px",
//                     fontWeight: "500",
//                   }}
//                 >
//                   Login
//                 </button>
//               </>
//             )}

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;


// import { useState } from "react";
// import axios from "axios";

// function Hero() {

//   const [activeTab, setActiveTab] = useState("signup");
//   const [useEmail, setUseEmail] = useState(false);
//   const [mobile, setMobile] = useState("");
//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showOTP, setShowOTP] = useState(false);
//   const [error, setError] = useState("");

//   // 📱 Mobile Validation (Indian format)
//   const validateMobile = (number) => {
//     const regex = /^[6-9]\d{9}$/;
//     return regex.test(number);
//   };

//   // 📧 Email Validation
//   const validateEmail = (email) => {
//     const regex = /^\S+@\S+\.\S+$/;
//     return regex.test(email);
//   };

//   // 🔐 Send OTP
//   const handleSendOTP = async () => {

//     if (!useEmail && !validateMobile(mobile)) {
//       return setError("Enter valid 10-digit Indian mobile number");
//     }

//     if (useEmail && !validateEmail(email)) {
//       return setError("Enter valid email address");
//     }

//     setError("");

//     try {
//       await axios.post("http://localhost:8080/api/send-otp", {
//         mobile,
//         email
//       });

//       setShowOTP(true);

//     } catch (err) {
//       setError("Failed to send OTP");
//     }
//   };

//   // 🔓 Signup Verify
//   const handleVerifyOTP = async () => {
//     try {
//       await axios.post("http://localhost:8080/api/verify-otp", {
//         mobile,
//         email,
//         otp
//       });

//       alert("Signup Successful 🚀");

//     } catch (err) {
//       setError("Invalid OTP");
//     }
//   };

//   // 🔑 Login
//   const handleLogin = async () => {
//     try {
//       await axios.post("http://localhost:8080/api/login", {
//         email,
//         password
//       });

//       alert("Login Successful 🚀");

//     } catch (err) {
//       setError("Invalid credentials");
//     }
//   };

//   return (
//     <section className="text-center py-5">
//       <div className="container">
//         <h1 style={{ fontWeight: "500", fontSize: "32px" }}>
//           Open a free demat and trading account online
//         </h1>

//         <p className="text-muted mt-3">
//           Start investing brokerage free and join a community of investors and traders
//         </p>

//         <div className="row justify-content-center mt-4">
//           <div className="col-md-4">

//             {/* 🎨 Modern Animated Tabs */}
//             <div
//               className="d-flex mb-3 position-relative"
//               style={{ borderBottom: "2px solid #eee" }}
//             >
//               <button
//                 className="btn w-50"
//                 onClick={() => setActiveTab("signup")}
//                 style={{
//                   background: "none",
//                   border: "none",
//                   fontWeight: "500",
//                   color: activeTab === "signup" ? "#387ed1" : "gray"
//                 }}
//               >
//                 Sign Up
//               </button>

//               <button
//                 className="btn w-50"
//                 onClick={() => setActiveTab("login")}
//                 style={{
//                   background: "none",
//                   border: "none",
//                   fontWeight: "500",
//                   color: activeTab === "login" ? "#387ed1" : "gray"
//                 }}
//               >
//                 Sign In
//               </button>

//               {/* Sliding underline */}
//               <div
//                 style={{
//                   position: "absolute",
//                   bottom: "-2px",
//                   left: activeTab === "signup" ? "0%" : "50%",
//                   width: "50%",
//                   height: "2px",
//                   backgroundColor: "#387ed1",
//                   transition: "0.3s"
//                 }}
//               />
//             </div>

//             {/* Error */}
//             {error && (
//               <div className="alert alert-danger py-2">
//                 {error}
//               </div>
//             )}

//             {/* ================= SIGNUP ================= */}
//             {activeTab === "signup" && (
//               <>
//                 <div className="text-end mb-2">
//                   <small
//                     style={{ cursor: "pointer", color: "#387ed1" }}
//                     onClick={() => setUseEmail(!useEmail)}
//                   >
//                     {useEmail ? "Use Mobile Instead" : "Use Email Instead"}
//                   </small>
//                 </div>

//                 {useEmail ? (
//                   <input
//                     type="email"
//                     className="form-control mb-3"
//                     placeholder="Enter email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                   />
//                 ) : (
//                   <div className="input-group mb-3">
//                     <span className="input-group-text">+91</span>
//                     <input
//                       type="text"
//                       className="form-control"
//                       placeholder="Enter mobile number"
//                       value={mobile}
//                       onChange={(e) => setMobile(e.target.value)}
//                     />
//                   </div>
//                 )}

//                 {!showOTP ? (
//                   <button
//                     className="btn w-100"
//                     style={{ backgroundColor: "#387ed1", color: "white" }}
//                     onClick={handleSendOTP}
//                   >
//                     Send OTP
//                   </button>
//                 ) : (
//                   <>
//                     <input
//                       type="text"
//                       className="form-control mb-3 mt-3"
//                       placeholder="Enter OTP"
//                       value={otp}
//                       onChange={(e) => setOtp(e.target.value)}
//                     />

//                     <button
//                       className="btn w-100"
//                       style={{ backgroundColor: "#387ed1", color: "white" }}
//                       onClick={handleVerifyOTP}
//                     >
//                       Verify OTP
//                     </button>
//                   </>
//                 )}
//               </>
//             )}

//             {/* ================= LOGIN ================= */}
//             {activeTab === "login" && (
//               <>
//                 <input
//                   type="email"
//                   className="form-control mb-3"
//                   placeholder="Enter email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />

//                 <div className="input-group mb-3">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     className="form-control"
//                     placeholder="Enter password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                   />
//                   <span
//                     className="input-group-text"
//                     style={{ cursor: "pointer" }}
//                     onClick={() => setShowPassword(!showPassword)}
//                   >
//                     👁
//                   </span>
//                 </div>

//                 <button
//                   className="btn w-100"
//                   style={{ backgroundColor: "#387ed1", color: "white" }}
//                   onClick={handleLogin}
//                 >
//                   Login
//                 </button>
//               </>
//             )}

//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Hero;


import { useState } from "react";
import axios from "axios";

function Hero() {

  const [activeTab, setActiveTab] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Register
  const handleRegister = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/register", {
        email,
        password
      });

      alert(res.data.message);
      setActiveTab("login");

    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  // 🔹 Login
  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      alert("Login Successful 🚀");

      // yaha redirect bhi kar sakte ho
      window.location.href = "http://localhost:3001/";

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <section className="text-center py-5">
      <div className="container">
        <h1 style={{ fontWeight: "500", fontSize: "32px" }}>
          Open a free demat and trading account online
        </h1>

        <div className="row justify-content-center mt-4">
          <div className="col-md-4">

            {/* Tabs */}
            <div className="d-flex mb-3">
              <button
                className="btn w-50"
                onClick={() => setActiveTab("signup")}
                style={{
                  backgroundColor: activeTab === "signup" ? "#387ed1" : "#f1f1f1",
                  color: activeTab === "signup" ? "white" : "black"
                }}
              >
                Sign Up
              </button>

              <button
                className="btn w-50"
                onClick={() => setActiveTab("login")}
                style={{
                  backgroundColor: activeTab === "login" ? "#387ed1" : "#f1f1f1",
                  color: activeTab === "login" ? "white" : "black"
                }}
              >
                Sign In
              </button>
            </div>

            {error && (
              <div className="alert alert-danger py-2">{error}</div>
            )}

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="input-group mb-3">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                👁
              </span>
            </div>

            {activeTab === "signup" ? (
              <button
                className="btn w-100"
                style={{ backgroundColor: "#387ed1", color: "white" }}
                onClick={handleRegister}
              >
                Create Account
              </button>
            ) : (
              <button
                className="btn w-100"
                style={{ backgroundColor: "#387ed1", color: "white" }}
                onClick={handleLogin}
              >
                Login
              </button>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
