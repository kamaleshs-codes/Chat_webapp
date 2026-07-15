import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login(formData.email, formData.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className='flex items-center justify-center h-screen bg-background text-text px-4'>
      <form
        onSubmit={handleSubmit}
        className='w-full max-w-sm bg-card p-8 rounded-xl shadow-md border border-accent/20'>
        <h1 className='text-2xl font-bold mb-6 text-primary'>Welcome back</h1>

        {error && (
          <p className='bg-red-100 text-red-700 text-sm p-2 rounded mb-4'>
            {error}
          </p>
        )}

        <label className='block text-sm mb-1'>Email</label>
        <input
          type='email'
          name='email'
          value={formData.email}
          onChange={handleChange}
          required
          className='w-full mb-4 p-2 rounded border border-gray-300 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary'
        />

        <label className='block text-sm mb-1'>Password</label>
        <input
          type='password'
          name='password'
          value={formData.password}
          onChange={handleChange}
          required
          className='w-full mb-6 p-2 rounded border border-gray-300 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary'
        />

        <button
          type='submit'
          disabled={submitting}
          className='w-full bg-primary text-white py-2 rounded hover:opacity-90 disabled:opacity-50'>
          {submitting ? "Logging in..." : "Log In"}
        </button>

        <p className='text-sm mt-4 text-center'>
          Don't have an account?{" "}
          <Link to='/register' className='text-primary font-medium'>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
