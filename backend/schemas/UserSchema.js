// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema(
//   {
//     mobile: {
//       type: String,
//       trim: true,
//       validate: {
//         validator: function (v) {
//           return /^[6-9]\d{9}$/.test(v);
//         },
//         message: "Invalid Indian mobile number"
//       }
//     },

//     email: {
//       type: String,
//       trim: true,
//       lowercase: true,
//       validate: {
//         validator: function (v) {
//           return /^\S+@\S+\.\S+$/.test(v);
//         },
//         message: "Invalid email address"
//       }
//     },

//     password: {
//       type: String,
//       minlength: 6
//     },

//     otp: {
//       type: String
//     },

//     otpExpiry: {
//       type: Date
//     },

//     isVerified: {
//       type: Boolean,
//       default: false
//     }
//   },
//   {
//     timestamps: true   // 👈 auto adds createdAt & updatedAt
//   }
// );

// const UserModel = mongoose.model("User", userSchema);

// module.exports = { UserModel };

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/\S+@\S+\.\S+/, "Please enter a valid email"]
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"]
    }
  },
  {
    timestamps: true
  }
);

/* 🔐 Auto Hash Password */
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

/* 🔑 Compare Password Method */
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = userSchema;
