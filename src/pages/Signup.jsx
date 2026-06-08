import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiUser, FiMail, FiLock, FiPhone, FiArrowRight, FiEye, FiEyeOff } from "react-icons/fi";
import abopayLogo from "../assets/abopay-logo.png";

const Signup = () => {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await signup(form.email, form.password, form.fullName, form.phone);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to create account. Try again.");
    }
    setLoading(false);
  };

  const fields = [
    { icon: <FiUser size={15} />, label: "Full Name", type: "text", key: "fullName", placeholder: "John Doe" },
    { icon: <FiMail size={15} />, label: "Email Address", type: "email", key: "email", placeholder: "you@example.com" },
    { icon: <FiPhone size={15} />, label: "Phone Number", type: "tel", key: "phone", placeholder: "08012345678" },
  ];

  return (
    <div className="min-h-screen bg-primary mesh-bg flex items-center justify-center px-4 py-12">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent" />

      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center mb-6">
            <img src={abopayLogo} alt="Abopay" className="h-10 w-auto" />
          </Link>
          <h1 className="font-syne font-bold text-2xl text-white mb-2">Create your account</h1>
          <p className="text-white/50 font-dm text-sm">Free forever. No hidden charges.</p>
        </div>

        <div className="card-glass p-8">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-5 text-red-400 font-dm text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {fields.map((f) => (
              <div key={f.key}>
                <label className="text-white/60 font-dm text-xs mb-1.5 block">{f.label}</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">{f.icon}</span>
                  <input
                    type={f.type}
                    value={form[f.key]}
                    onChange={handleChange(f.key)}
                    className="input-field pl-10"
                    placeholder={f.placeholder}
                    required
                  />
                </div>
              </div>
            ))}

            <div>
              <label className="text-white/60 font-dm text-xs mb-1.5 block">Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange("password")}
                  className="input-field pl-10 pr-10"
                  placeholder="Minimum 6 characters"
                  required
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                  {showPw ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-white/60 font-dm text-xs mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="password"
                  value={form.confirm}
                  onChange={handleChange("confirm")}
                  className="input-field pl-10"
                  placeholder="Repeat password"
                  required
                />
              </div>
            </div>

            <p className="text-white/30 font-dm text-xs">
              By creating an account, you agree to our{" "}
              <a href="#" className="text-secondary hover:underline">Terms of Service</a>{" "}
              and{" "}
              <a href="#" className="text-secondary hover:underline">Privacy Policy</a>.
            </p>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center justify-center gap-2 mt-1 disabled:opacity-60"
            >
              {loading ? "Creating account..." : <>Create Account <FiArrowRight size={14} /></>}
            </button>
          </form>

          <p className="text-center text-white/40 font-dm text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-secondary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
