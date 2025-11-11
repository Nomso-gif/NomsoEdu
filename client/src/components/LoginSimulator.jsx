import { useState } from "react";
import { useNavigate } from "react-router-dom";
import login3 from "../assets/login3.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../components/AuthContext";

const LoginSimulator = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please enter email and password!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Login failed");

      // ✅ Save token to localStorage
      localStorage.setItem("token", data.token);

      // ✅ Save user in context
           login(data.user, data.token); // ✅ store user + token


      alert(data.message || "Login successful");
      navigate("/"); // redirect to Home
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="relative h-[435px] sm:h-[545px] md:h-[435px] lg:h-[570px] bg-slate-900 py-12 px-6 md:px-12 overflow-hidden">
      <img
        src={login3}
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
      />

      <div className="m-4 p-6 w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] max-w-4xl mx-auto rounded-md shadow mt-5 bg-white">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
        {error && <p className="text-red-600 mb-3">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 rounded w-full mt-2 outline-0"
            required
          />

          <label>Password:</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-2 rounded outline-none pr-10"
              required
            />
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
            />
          </div>

          <button
            type="submit"
            className="bg-cyan-600 text-white px-4 py-2 mt-4 rounded w-full"
          >
            Login
          </button>
        </form>
      </div>
    </section>
  );
};

export default LoginSimulator;
