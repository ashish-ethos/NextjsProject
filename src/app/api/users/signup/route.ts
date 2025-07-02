import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";



connect()


export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    // Check if user already exists
    const existingUser = await User.findOne
    ({ email }).select("+password +verifyToken +forgotPasswordToken");
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      verifyToken: null, // Set to null initially
      forgotPasswordToken: null, // Set to null initially
    });
    await newUser.save();
    // Return success response
    return NextResponse.json({ message: "User created successfully" }, { status: 201
    });
    }
    catch (error) {
      console.error("Error creating user:", error);
      return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
    }
export async function GET(request: NextRequest) {
  try {
    const users = await User.find().select("+password +verifyToken +forgotPasswordToken");
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}               
}