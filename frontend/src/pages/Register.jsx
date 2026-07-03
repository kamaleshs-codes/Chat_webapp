import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  // One state object for the whole form - simpler than 3 separate useStates
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Generic change handler works for every input because we read
  // the field's "name" attribute to know which key to update.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await register(formData.username, formData.email, formData.password);
      navigate("/"); // On success, go straight to the chat page
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-background text-text px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-card p-8 rounded-xl shadow-md border border-accent/20"
      >
        <h1 className="text-2xl font-bold mb-6 text-primary">Create an account</h1>

        {error && (
          <p className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">{error}</p>
        )}

        <label className="block text-sm mb-1">Username</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
          className="w-full mb-4 p-2 rounded border border-gray-300 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <label className="block text-sm mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full mb-4 p-2 rounded border border-gray-300 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <label className="block text-sm mb-1">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength={6}
          className="w-full mb-6 p-2 rounded border border-gray-300 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-primary text-white py-2 rounded hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? "Creating account..." : "Register"}
        </button>

        <p className="text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-medium">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
