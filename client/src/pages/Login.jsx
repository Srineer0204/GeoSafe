import { Button } from "@/components/ui/button";
import { useState,useContext } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useNavigate, Link} from "react-router-dom";
import api from "@/services/api";
import { AuthContext } from "@/context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/users/login", {
        email,
        password
      });
      setUser(response.data.user);
      navigate("/");
    } catch(error) {
      setError(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 text-white">
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl"></div>
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl"></div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <div>
          <h1 className="text-3xl font-bold tracking-wide">
            Geo<span className="text-blue-400">Safe</span>
          </h1>
          <p className="mt-1 text-md text-slate-200">
            Safer Seas. A more Connected World
          </p>
        </div>

        <div className="sm:block rounded-full border border-blue-400/50 px-5 py-2 text-md text-blue-300">
          Track . Plan . Stay Safe
        </div>
      </header>

      <main className="relative z-10 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm rounded-2xl border border-white/20 bg-white p-6 text-slate-900 shadow-2xl">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold">Login to GeoSafe</h2>
            <p className="mt-2 text-sm text-slate-500">
              Welcome back! Access your dashboard
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="relative">
              <Mail className="absolute top-2/3 left-1 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-xl pl-8 pr-3 border border-slate-300 py-3 outline-none transition focus:border-blue-500 focus:ring-blue-500/20"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  placeholder="Enter your password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-xl py-3 pl-8 pr-3 border border-slate-300 outline-none transition focus:border-blue-500 focus:ring-blue-500/20"
                />

                <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 text-center">
                {error}
              </p>
            )}

            <Button
                  variant="outline"
                  type="submit"
                  disabled={loading}
                  className="mt-3 w-full rounded-lg cursor-pointer bg-blue-700 py-5 shadow-md transition text-white hover:bg-blue-800 hover:text-white"
                >
                  {loading ? "Logging in..." : "Login"}
                </Button>

                <div className="mt-6 text-center text-sm text-slate-500">
                  Don't have an account? {" "}
                  
                  <Link to="/register"
                  className="font-semibold text-blue-700 hover:text-blue-900 hover:underline">Create an account</Link>
                </div>
          </form>
        </div>
      </main>
    </div>
  );
}
