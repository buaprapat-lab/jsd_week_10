import { useState } from "react";

const LoginForm = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation เบื้องต้น
    if (!email.includes("@")) {
      setError("Please enter a correct email.");
      return;
    }
    if (password.length < 4) {
      setError("The password has at least 4 letters.");
      return;
    }

    setError("");
    // Mock Verification
    // ในที่นี้ให้ผ่านเสมอถ้ากรอกมาครบ
    onLogin(email);
  };

  return (
    <div className="bg-[#f2f0ee] p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-3xl font-bold text-center mb-6">Login Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-bold mb-1">Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            required
          />
        </div>

        <div>
          <label className="block font-bold mb-1">Password:</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border-2 border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            required
          />
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="bg-gray-200 px-3 py-1 rounded text-sm text-black border-none hover:bg-gray-300 hover:text-black transition"
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          className="w-full bg-sky-200 text-black py-2 rounded-md font-bold hover:bg-black hover:text-white transition"
        >
          Submit
        </button>
      </form>

      <p className="text-center text-xs mt-6 text-gray-700">
        Will you love me one day, React?
      </p>
    </div>
  );
};

export default LoginForm;
