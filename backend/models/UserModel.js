// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   mobile: String,
//   email: String,
//   password: String,
//   otp: String,
//   otpExpiry: Date
// });

// const UserModel = mongoose.model("User", userSchema);

// module.exports = { UserModel };
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");

// const userSchema = new mongoose.Schema(
//   {
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true
//     },
//     password: {
//       type: String,
//       required: true
//     }
//   },
//   { timestamps: true }
// );

// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   this.password = await bcrypt.hash(this.password, 10);
//   next();
// });

// userSchema.methods.comparePassword = async function (enteredPassword) {
//   return await bcrypt.compare(enteredPassword, this.password);
// };

// const UserModel = mongoose.model("User", userSchema);

// module.exports = { UserModel };

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}, { timestamps: true });

const UserModel = mongoose.model("User", userSchema);

module.exports = { UserModel };

