import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";
import Button from "../components/Button";
import Input from "../components/Input";

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const register = useAuthStore((s) => s.register);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ProtectedRoute can pass the original location as a path or a location object
  const from = location.state?.from;
  const redirectTo = from?.pathname ?? from ?? "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      await register(username, email, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ?? "Something went wrong. Try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_0_24px_rgba(0,0,0,0.18)] md:grid-cols-2">
      {/* Left Brand Panel */}
      <div className="flex items-center justify-center border-b border-zinc-200 bg-zinc-50/80 p-8 text-center md:border-b-0 md:border-r md:p-12">
        <Link
          to="/"
          className="font-poiret text-6xl font-extrabold tracking-tight transition-opacity hover:opacity-80 md:text-9xl"
        >
          venta
        </Link>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col justify-center p-8 md:p-12">
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900">
            Register
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Join the community and list your gear.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <Input
            id="username"
            label="Username"
            type="text"
            required
            placeholder="your_username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <Input
            id="email"
            label="Email"
            type="email"
            required
            placeholder="email@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            id="password"
            label="Password"
            type="password"
            required
            placeholder="••••••••"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="accent"
            disabled={loading}
            className="mt-2 h-10 w-full font-semibold"
          >
            {loading ? "Creating account..." : "Register"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          Already have an account?{" "}
          <Link
            to="/login"
            state={location.state}
            className="font-semibold text-brand hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
