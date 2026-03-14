import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

// In-memory store — persists during the server session
// (resets on server restart, which is fine for a frontend project)
let registeredUsers = [];

// GET — returns all registered users (called by authorize)
export async function GET() {
  return NextResponse.json(registeredUsers);
}

// POST — registers a new user
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, password } = body;

    // Validate
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check duplicate email
    const exists = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      );
    }

    // Hash password and save
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    };

    registeredUsers.push(newUser);

    console.log(`New user registered: ${email}`); // helpful for debugging

    return NextResponse.json(
      { success: true, message: 'User registered successfully' },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    );
  }
}