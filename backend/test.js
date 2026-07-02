async function testSignup() {
  console.log("🔵 Testing Signup API...");

  try {
    const response = await fetch("http://localhost:3000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Testing Baba",
        email: "testuser@example.com",
        password: "password123",
      }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log("✅ Success! User Created:");
      console.log(data);
    } else {
      console.log("❌ Failed:", data.message || data);
    }
  } catch (error) {
    console.log("❌ Error connecting to server:", error.message);
  }
}

testSignup();