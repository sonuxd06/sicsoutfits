"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login, signup, user } = useAuth();
  const router = useRouter();

  const [isSignup, setIsSignup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (isSignup) {
      signup(name, email, password);
    } else {
      login(email, password);
    }

    router.push("/");
  };

  if (user) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Already logged in 👍</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{isSignup ? "Signup" : "Login"}</h1>

      {isSignup && (
        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
      )}

      <br />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button onClick={handleSubmit}>
        {isSignup ? "Signup" : "Login"}
      </button>

      <p
        onClick={() => setIsSignup(!isSignup)}
        style={{ cursor: "pointer", color: "blue" }}
      >
        {isSignup ? "Already have account? Login" : "Create account"}
      </p>
    </div>
  );
}