import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Code2Icon,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
  User,
} from "lucide-react";
import { useState } from "react";

import { useAppStore } from "../store/appStore";
import { useAuthStore } from "../store/authStore";

function InputField({
  icon: Icon,
  type,
  placeholder,
  value,
  onChange,
  showToggle,
  onToggle,
  showValue,
}) {
  return (
    <div className="relative">
      <Icon
        size={13}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"
      />
      <input
        type={showToggle ? (showValue ? "text" : "password") : type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-bg-primary border border-bg-border rounded-xl py-3 pl-9 pr-10 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-blue-500/60 transition-colors"
      />
      {showToggle && (
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
        >
          {showValue ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
      )}
    </div>
  );
}

export default function AuthPage() {
  const { goHome } = useAppStore();
  const { login, signup, logout, user, mode: authMode } = useAuthStore();

  const [tab, setTab] = useState("signin");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const [siEmail, setSiEmail] = useState("");
  const [siPass, setSiPass] = useState("");

  const [suName, setSuName] = useState("");
  const [suEmail, setSuEmail] = useState("");
  const [suPass, setSuPass] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setTimeout(() => {
      const result = login(siEmail, siPass);
      if (result.error) setError(result.error);
      else goHome();
      setLoading(false);
    }, 500);
  }

  function handleSignup(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setTimeout(() => {
      const result = signup(suName, suEmail, suPass);
      if (result.error) setError(result.error);
      else goHome();
      setLoading(false);
    }, 500);
  }

  function handleLogout() {
    logout();
    goHome();
  }

  if (user && authMode === "user") {
    return (
      <div className="min-h-screen bg-bg-primary bg-dots flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <button
            onClick={goHome}
            className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={15} /> Back to home
          </button>

          <div className="bg-bg-card border border-bg-border rounded-3xl p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-2xl font-black text-white mx-auto mb-4">
                {user.initials}
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{user.name}</h2>
              <p className="text-sm text-white/40">{user.email}</p>
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl px-4 py-3 mb-6 text-center">
              <p className="text-xs text-emerald-400">
                Your projects are being saved locally
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-3 rounded-xl border border-red-500/30 text-red-400 text-sm font-medium hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary bg-dots flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <button
          onClick={goHome}
          className="flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm mb-8 transition-colors"
        >
          <ArrowLeft size={15} /> Back to home
        </button>

        <div className="text-center mb-8 flex flex-col justify-center items-center">
          <div className="flex items-center  gap-2.5">
            <Code2Icon size={44} />
            <span className="font-semibold text-white font-heading  text-3xl">
              HelloBuildIt
            </span>
          </div>
          <p className="text-sm text-white/40">
            Sign in to keep your projects saved
          </p>
        </div>

        {/* Guest option */}
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 mb-5">
          <p className="text-xs text-white/40 mb-3 text-center">
            Just want to explore? No account needed.
          </p>
          <button
            onClick={goHome}
            className="w-full py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.1] text-white/70 text-sm font-medium hover:bg-white/[0.08] transition-all"
          >
            Continue as Guest
          </button>
        </div>

        <div className="bg-bg-card border border-bg-border rounded-3xl p-6">
          {/* Tab switcher */}
          <div className="flex bg-bg-primary rounded-xl p-1 mb-5">
            {[
              ["signin", "Sign In"],
              ["signup", "Sign Up"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => {
                  setTab(id);
                  setError(null);
                }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  tab === id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-white/40 hover:text-white/70"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {tab === "signin" ? (
              <motion.form
                key="signin"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
                onSubmit={handleLogin}
                className="space-y-3"
              >
                <InputField
                  icon={Mail}
                  type="email"
                  placeholder="Email address"
                  value={siEmail}
                  onChange={(e) => setSiEmail(e.target.value)}
                />
                <InputField
                  icon={Lock}
                  type="password"
                  placeholder="Password"
                  value={siPass}
                  onChange={(e) => setSiPass(e.target.value)}
                  showToggle
                  showValue={showPass}
                  onToggle={() => setShowPass(!showPass)}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 disabled:opacity-50 transition-all mt-1"
                >
                  {loading ? "Signing in…" : "Sign In"}
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="signup"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.15 }}
                onSubmit={handleSignup}
                className="space-y-3"
              >
                <InputField
                  icon={User}
                  type="text"
                  placeholder="Your name"
                  value={suName}
                  onChange={(e) => setSuName(e.target.value)}
                />
                <InputField
                  icon={Mail}
                  type="email"
                  placeholder="Email address"
                  value={suEmail}
                  onChange={(e) => setSuEmail(e.target.value)}
                />
                <InputField
                  icon={Lock}
                  type="password"
                  placeholder="Password (min 6 chars)"
                  value={suPass}
                  onChange={(e) => setSuPass(e.target.value)}
                  showToggle
                  showValue={showPass}
                  onToggle={() => setShowPass(!showPass)}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 disabled:opacity-50 transition-all mt-1"
                >
                  {loading ? "Creating account…" : "Create Account"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="text-center text-[11px] text-white/20 mt-4">
            Demo app — no real data is collected or stored remotely.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
