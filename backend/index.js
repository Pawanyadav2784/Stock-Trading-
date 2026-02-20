// require("dotenv").config();
// const express = require("express");
// const mongoose= require("mongoose");
// const {HoldingsModel}= require ("./models/HoldingsModel");
// const {PositionsModel} = require("./models/PositionsModel");
// const {OrdersModel} = require("./models/OrdersModel")
// const bodyParser = require("body-parser");
// const cors = require("cors");


// const app = express();

// app.use(cors());
// app.use(bodyParser.json());

// const PORT = process.env.PORT || 8080;
// const URL = process.env.MONGO_URL;

// // app.get ("/addHoldings",async(req,res)=>{
// //   let tempHolding=[
  
// //   {
// //     name: "BHARTIARTL",
// //     qty: 2,
// //     avg: 538.05,
// //     price: 541.15,
// //     net: "+0.58%",
// //     day: "+2.99%",
// //   },
// //   {
// //     name: "HDFCBANK",
// //     qty: 2,
// //     avg: 1383.4,
// //     price: 1522.35,
// //     net: "+10.04%",
// //     day: "+0.11%",
// //   },
// //   {
// //     name: "HINDUNILVR",
// //     qty: 1,
// //     avg: 2335.85,
// //     price: 2417.4,
// //     net: "+3.49%",
// //     day: "+0.21%",
// //   },
// //   {
// //     name: "INFY",
// //     qty: 1,
// //     avg: 1350.5,
// //     price: 1555.45,
// //     net: "+15.18%",
// //     day: "-1.60%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "ITC",
// //     qty: 5,
// //     avg: 202.0,
// //     price: 207.9,
// //     net: "+2.92%",
// //     day: "+0.80%",
// //   },
// //   {
// //     name: "KPITTECH",
// //     qty: 5,
// //     avg: 250.3,
// //     price: 266.45,
// //     net: "+6.45%",
// //     day: "+3.54%",
// //   },
// //   {
// //     name: "M&M",
// //     qty: 2,
// //     avg: 809.9,
// //     price: 779.8,
// //     net: "-3.72%",
// //     day: "-0.01%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "RELIANCE",
// //     qty: 1,
// //     avg: 2193.7,
// //     price: 2112.4,
// //     net: "-3.71%",
// //     day: "+1.44%",
// //   },
// //   {
// //     name: "SBIN",
// //     qty: 4,
// //     avg: 324.35,
// //     price: 430.2,
// //     net: "+32.63%",
// //     day: "-0.34%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "SGBMAY29",
// //     qty: 2,
// //     avg: 4727.0,
// //     price: 4719.0,
// //     net: "-0.17%",
// //     day: "+0.15%",
// //   },
// //   {
// //     name: "TATAPOWER",
// //     qty: 5,
// //     avg: 104.2,
// //     price: 124.15,
// //     net: "+19.15%",
// //     day: "-0.24%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "TCS",
// //     qty: 1,
// //     avg: 3041.7,
// //     price: 3194.8,
// //     net: "+5.03%",
// //     day: "-0.25%",
// //     isLoss: true,
// //   },
// //   {
// //     name: "WIPRO",
// //     qty: 4,
// //     avg: 489.3,
// //     price: 577.75,
// //     net: "+18.08%",
// //     day: "+0.32%",
// //   },

// //   ]
// //   tempHolding.forEach((item)=>{
// //     let newHoldings = new HoldingsModel({
// //     name: item.name,
// //     qty: item.qty,
// //     avg: item.avg,
// //     price: item.price,
// //     net: item.net,
// //     day: item.day,
// //     });
// //     newHoldings.save();
// //   });
// //   res.send("Done");
// // });
 
// // app.get("/addPositions",async(req,res)=>{
// //  let tempPositions= [
// //     {
// //     product: "CNC",
// //     name: "EVEREADY",
// //     qty: 2,
// //     avg: 316.27,
// //     price: 312.35,
// //     net: "+0.58%",
// //     day: "-1.24%",
// //     isLoss: true,
// //   },
// //   {
// //     product: "CNC",
// //     name: "JUBLFOOD",
// //     qty: 1,
// //     avg: 3124.75,
// //     price: 3082.65,
// //     net: "+10.04%",
// //     day: "-1.35%",
// //     isLoss: true,
// //   },
// //  ];
// //  tempPositions.forEach((item)=>{
// //   let newPositions= new PositionsModel({
// //     product: item.product,
// //     name: item.name,
// //     qty: item.qty,
// //     avg: item.avg,
// //     price: item.price,
// //     net: item.net,
// //     day: item.day,
// //     isLoss: item.isLoss,
// //   });
// //   newPositions.save();
// //  })
// //  res.send("done")
// // });

// app.get("/allHoldings", async(req,res)=>{
// let allHolding = await HoldingsModel.find({});
// res.json(allHolding);
// });

// app.get("/allPositions", async(req,res)=>{
// let allPosition = await PositionsModel.find({});
// res.json(allPosition);
// });

// app.post("/newOrder",async(req ,res)=>{
// let newOrder = new OrdersModel({
//     name: req.body.name,
//     qty: req.body.qty,
//     price: req.body.price,
//     mode: req.body.mode,
// });
// newOrder.save();
// res.send("Order saved");
// });

// app.get("/", (req, res) => {
//     res.send("Backend running successfully");
// });

// app.listen(PORT, () => {
//   console.log(`connected ${PORT}`);
//   mongoose.connect(URL);
//   console.log("connect DB");
// });
// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const bodyParser = require("body-parser");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// const { HoldingsModel } = require("./models/HoldingsModel");
// const { PositionsModel } = require("./models/PositionsModel");
// const { OrdersModel } = require("./models/OrdersModel");
// const { UserModel } = require("./models/UserModel");

// const app = express();

// app.use(cors());
// app.use(bodyParser.json());

// const PORT = process.env.PORT || 8080;
// const URL = process.env.MONGO_URL;
// const JWT_SECRET = process.env.JWT_SECRET || "pawan_secret";

// /* =================== STOCK ROUTES =================== */

// app.get("/allHoldings", async (req, res) => {
//   const data = await HoldingsModel.find({});
//   res.json(data);
// });

// app.get("/allPositions", async (req, res) => {
//   const data = await PositionsModel.find({});
//   res.json(data);
// });

// app.post("/newOrder", async (req, res) => {
//   const newOrder = new OrdersModel(req.body);
//   await newOrder.save();
//   res.send("Order saved");
// });

// /* =================== AUTH ROUTES =================== */

// // 📱 Send OTP
// app.post("/api/send-otp", async (req, res) => {
//   const { mobile, email } = req.body;

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   let user = await UserModel.findOne({ $or: [{ mobile }, { email }] });

//   if (!user) {
//     user = new UserModel({ mobile, email });
//   }

//   user.otp = otp;
//   user.otpExpiry = Date.now() + 5 * 60 * 1000;

//   await user.save();

//   console.log("OTP:", otp); // for testing

//   res.json({ message: "OTP sent successfully" });
// });

// // 🔐 Verify OTP (Signup)
// app.post("/api/verify-otp", async (req, res) => {
//   const { mobile, email, otp } = req.body;

//   const user = await UserModel.findOne({ $or: [{ mobile }, { email }] });

//   if (!user || user.otp !== otp || user.otpExpiry < Date.now()) {
//     return res.status(400).json({ message: "Invalid or expired OTP" });
//   }

//   user.otp = null;
//   user.otpExpiry = null;

//   await user.save();

//   res.json({ message: "Signup successful" });
// });

// // 🔑 Login
// app.post("/api/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = await UserModel.findOne({ email });

//   if (!user) {
//     return res.status(400).json({ message: "User not found" });
//   }

//   const isMatch = await bcrypt.compare(password, user.password);

//   if (!isMatch) {
//     return res.status(400).json({ message: "Wrong password" });
//   }

//   const token = jwt.sign({ id: user._id }, JWT_SECRET, {
//     expiresIn: "1d"
//   });

//   res.json({ token });
// });

// /* =================== DEFAULT =================== */

// app.get("/", (req, res) => {
//   res.send("Backend running successfully 🚀");
// });

// // app.listen(PORT, () => {
// //   mongoose.connect(URL);
// //   console.log(`Server running on port ${PORT}`);
// // });

// app.listen(PORT, () => {
//   console.log(`connected ${PORT}`);
//   mongoose.connect(URL);
//   console.log("connect DB");
// });


// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");

// const { HoldingsModel } = require("./models/HoldingsModel");
// const { PositionsModel } = require("./models/PositionsModel");
// const { OrdersModel } = require("./models/OrdersModel");
// const { UserModel } = require("./models/UserModel");

// const app = express();

// app.use(cors());
// app.use(express.json());

// const PORT = process.env.PORT || 8080;
// const MONGO_URL = process.env.MONGO_URL;
// const JWT_SECRET = process.env.JWT_SECRET || "pawan_secret_key";

// /* ================== DATABASE CONNECTION ================== */

// mongoose.connect(MONGO_URL)
//   .then(() => console.log("MongoDB Connected 🚀"))
//   .catch((err) => console.log("MongoDB Error:", err));


// /* ================== STOCK ROUTES ================== */

// // Get Holdings
// app.get("/allHoldings", async (req, res) => {
//   try {
//     const data = await HoldingsModel.find({});
//     res.json(data);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching holdings" });
//   }
// });

// // Get Positions
// app.get("/allPositions", async (req, res) => {
//   try {
//     const data = await PositionsModel.find({});
//     res.json(data);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching positions" });
//   }
// });

// // Create New Order
// app.post("/newOrder", async (req, res) => {
//   try {
//     const newOrder = new OrdersModel(req.body);
//     await newOrder.save();
//     res.json({ message: "Order placed successfully" });
//   } catch (err) {
//     res.status(500).json({ message: "Order failed" });
//   }
// });


// /* ================== AUTH ROUTES ================== */

// // 🔹 REGISTER
// app.post("/api/register", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const existingUser = await UserModel.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new UserModel({
//       email,
//       password: hashedPassword
//     });

//     await newUser.save();

//     res.json({ message: "Account created successfully" });

//   } catch (err) {
//     res.status(500).json({ message: "Registration failed" });
//   }
// });


// // 🔹 LOGIN
// app.post("/api/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await UserModel.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Wrong password" });
//     }

//     const token = jwt.sign(
//       { id: user._id },
//       JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       message: "Login successful",
//       token
//     });

//   } catch (err) {
//     res.status(500).json({ message: "Login failed" });
//   }
// });


// /* ================== PROTECTED ROUTE EXAMPLE ================== */

// const verifyToken = (req, res, next) => {
//   const token = req.headers.authorization;

//   if (!token) {
//     return res.status(401).json({ message: "No token provided" });
//   }

//   try {
//     const decoded = jwt.verify(token.split(" ")[1], JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };

// app.get("/api/dashboard", verifyToken, (req, res) => {
//   res.json({ message: "Welcome to dashboard 🚀", user: req.user });
// });


// /* ================== DEFAULT ROUTE ================== */

// app.get("/", (req, res) => {
//   res.send("Backend running successfully 🚀");
// });


// /* ================== SERVER START ================== */

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const { HoldingsModel } = require("./models/HoldingsModel");
const { PositionsModel } = require("./models/PositionsModel");
const { OrdersModel } = require("./models/OrdersModel");
const { UserModel } = require("./models/UserModel");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;
const JWT_SECRET = process.env.JWT_SECRET || "pawan_secret_key";

/* ================== DATABASE CONNECTION ================== */

mongoose.connect(MONGO_URL)
  .then(() => console.log("MongoDB Connected 🚀"))
  .catch((err) => console.log("MongoDB Error:", err));

/* ================== STOCK ROUTES ================== */

// Get Holdings
app.get("/allHoldings", async (req, res) => {
  try {
    const data = await HoldingsModel.find({});
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching holdings" });
  }
});

// Get Positions
app.get("/allPositions", async (req, res) => {
  try {
    const data = await PositionsModel.find({});
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching positions" });
  }
});

// Create New Order
app.post("/newOrder", async (req, res) => {
  try {
    const newOrder = new OrdersModel(req.body);
    await newOrder.save();
    res.json({ message: "Order placed successfully" });
  } catch (err) {
    res.status(500).json({ message: "Order failed" });
  }
});

/* ================== AUTH ROUTES ================== */

// 🔹 REGISTER (Plain Password Save)
app.post("/api/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new UserModel({
      email,
      password   // 🔴 direct save (no hashing)
    });

    await newUser.save();

    res.json({ message: "Account created successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Registration failed" });
  }
});

// 🔹 LOGIN (Plain Compare)
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (password !== user.password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user._id },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Login failed" });
  }
});

/* ================== PROTECTED ROUTE ================== */

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

app.get("/api/dashboard", verifyToken, (req, res) => {
  res.json({ message: "Welcome to dashboard 🚀", user: req.user });
});

/* ================== DEFAULT ROUTE ================== */

app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

/* ================== SERVER START ================== */

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
