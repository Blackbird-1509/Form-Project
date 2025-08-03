import { useState } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const [password, checkPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin"); // Redirect to admin page
    } else {
      setError("Invalid password");
    }
  };

  return (
    <div className="bg-[url('/resources/bgi.jpg')] bg-cover p-6 flex items-center justify-center min-h-screen">
      <form onSubmit={handleLogin} className="w-100 p-20 border-2 rounded-lg space-y-4 flex flex-col items-center justify-center">
          <h1 className="text-2xl mb-18">Admin Login</h1>
        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => checkPassword(e.target.value)}
          className="border-2  p-2 w-60 mb-12 placeholder-white rounded-lg"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg" type="submit">
          Login
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
}
