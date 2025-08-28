import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Clear the session or token here if applicable
        // For example, if using cookies:
        // NextResponse.clearCookie('token');
        const response = NextResponse.json({ message: "Logout successful" }, { status: 200 });
        response.cookies.set('token', '', {httpOnly : true, expires : new Date(0)} ); // Clear the token
        expires : new Date(0) // Set expiration to the past
        return NextResponse.json({ message: "Logout successful" }, { status: 200 });
        return response;
    }
    catch (error: any) {
        console.error("Logout error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

}