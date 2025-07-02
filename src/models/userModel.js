import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 20,
    },
    email: {
      type: String,

      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: function (v) {
          return /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email!`,
      },
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user", // Default role is 'user'
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      maxlength: 128,
      select: false, 
    },
    forgotPasswordToken: {
      type: String,
      select: false, 
      verifyToken: {
        type: String,
        select: false, 
      },

      expires: {
        type: Date,
        default: Date.now,
      },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt fields
  }
);
const User = mongoose.model("User", userSchema);
export default User;
