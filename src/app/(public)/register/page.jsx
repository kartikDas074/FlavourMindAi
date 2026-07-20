'use client'
import React, { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { Camera, Check, Lock, Mail, User, Utensils, X } from "lucide-react";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Password requirements state
  const [passwordRequirements, setPasswordRequirements] = useState({
    length: false,
    number: false,
    specialChar: false,
  });

  // রিয়েল-টাইমে পাসওয়ার্ড চেক
  useEffect(() => {
    setPasswordRequirements({
      length: password.length >= 8,
      number: /\d/.test(password),
      specialChar: /[!@#$%^&*(),.?":{}|<>_]/.test(password),
    });
  }, [password]);

  // ইমেজ ফাইল রিডার
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image size must be less than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!avatar) {
      toast.error("Please upload a profile image");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    const allRequirementsMet = Object.values(passwordRequirements).every(Boolean);
    if (!allRequirementsMet) {
      toast.error("Please meet all password requirements");
      return;
    }

    if (!agreeTerms) {
      toast.error("You must agree to the Terms & Conditions");
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await authClient.signUp.email({
        name: fullName,
        email: email,
        password: password,
        image: avatar,
      });

      if (data) {
        toast.success("You are welcome TO LUXE");
        window.location.href = "/";
      } else {
        toast.error(`Plz Check ${error?.message || error}`);
      }
    } catch (err) {
      toast.error("Something went wrong during sign up.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch (err) {
      toast.error("Google authentication failed.");
    }
  };

  return (
    <div className="min-h-screen bg-[#070b13] flex items-center justify-center p-4 antialiased">
      {/* Container Box */}
      <div className="w-full max-w-md bg-[#0d1527]/80 backdrop-blur-md border border-[#1e2d4a] rounded-2xl p-6 shadow-2xl shadow-black/50">

        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-[#e65c00]/10 text-[#ff771c] rounded-full mb-2 border border-[#e65c00]/30 shadow-inner">
            <Utensils className="w-6 h-6 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-center tracking-wide text-white">Create FlavourMind Account</h2>
          <p className="text-xs text-slate-400 mt-1">Join us for an exquisite dining experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Avatar Upload */}
          <div className="flex flex-col items-center mb-4">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full ring-2 ring-[#ff771c] ring-offset-2 ring-offset-[#0d1527] overflow-hidden bg-[#16223f] flex items-center justify-center transition-all duration-300 group-hover:brightness-90">
                {avatar ? (
                  <img src={avatar} alt="Avatar Preview" className="object-cover w-full h-full" />
                ) : (
                  <User className="w-10 h-10 text-slate-500" />
                )}
              </div>
              <label htmlFor="avatar-picker" className="absolute bottom-0 right-0 p-2 bg-[#ff771c] text-white rounded-full cursor-pointer hover:bg-[#e65c00] transition-colors shadow-md">
                <Camera className="w-4 h-4" />
              </label>
              <input
                id="avatar-picker"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            <span className="text-xs text-slate-400 mt-2 font-medium">Upload Profile Picture *</span>
          </div>

          {/* Full Name Input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Full Name</label>
            <div className="flex items-center gap-3 bg-[#16223f] border border-[#243761] focus-within:border-[#ff771c] px-3.5 py-2.5 rounded-xl transition-all">
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Email Address</label>
            <div className="flex items-center gap-3 bg-[#16223f] border border-[#243761] focus-within:border-[#ff771c] px-3.5 py-2.5 rounded-xl transition-all">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="email"
                placeholder="example@mail.com"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <div className="flex items-center gap-3 bg-[#16223f] border border-[#243761] focus-within:border-[#ff771c] px-3.5 py-2.5 rounded-xl transition-all">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Real-time Requirements UI */}
            <div className="mt-1 p-2.5 bg-[#111a30] border border-[#1e2d4a] rounded-xl space-y-1.5 text-xs">
              <div className="flex items-center gap-2">
                {passwordRequirements.length ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <X className="w-3.5 h-3.5 text-rose-500" />}
                <span className={passwordRequirements.length ? "text-emerald-400 font-medium" : "text-slate-400"}>Minimum 8 characters</span>
              </div>
              <div className="flex items-center gap-2">
                {passwordRequirements.number ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <X className="w-3.5 h-3.5 text-rose-500" />}
                <span className={passwordRequirements.number ? "text-emerald-400 font-medium" : "text-slate-400"}>Contains at least one number</span>
              </div>
              <div className="flex items-center gap-2">
                {passwordRequirements.specialChar ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <X className="w-3.5 h-3.5 text-rose-500" />}
                <span className={passwordRequirements.specialChar ? "text-emerald-400 font-medium" : "text-slate-400"}>Contains a special character</span>
              </div>
            </div>
          </div>

          {/* Confirm Password Input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-xs font-semibold text-slate-300">Confirm Password</label>
            <div className="flex items-center gap-3 bg-[#16223f] border border-[#243761] focus-within:border-[#ff771c] px-3.5 py-2.5 rounded-xl transition-all">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start gap-3 py-1">
            <input
              type="checkbox"
              id="terms"
              className="w-4 h-4 mt-0.5 accent-[#ff771c] bg-[#16223f] border-[#243761] rounded cursor-pointer"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
            />
            <label htmlFor="terms" className="text-xs text-slate-300 cursor-pointer select-none leading-tight">
              I agree to the <span className="text-[#ff771c] hover:underline font-semibold">Terms & Conditions</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 px-4 bg-[#ff771c] hover:bg-[#e65c00] disabled:bg-slate-700 text-white font-semibold rounded-xl text-sm transition-all transform active:scale-[0.99] shadow-lg shadow-[#ff771c]/20 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : null}
            {isLoading ? "Cooking your account..." : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-[#1e2d4a]"></div>
          <span className="flex-shrink mx-4 text-xs font-medium text-slate-500">OR</span>
          <div className="flex-grow border-t border-[#1e2d4a]"></div>
        </div>

        {/* Google OAuth Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-2.5 px-4 bg-transparent border border-[#243761] hover:bg-[#16223f] text-slate-200 hover:text-white font-medium rounded-xl text-sm transition-all flex items-center justify-center gap-3"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M21.35,11.1H12v2.7h5.38C16.88,16.22,14.67,18,12,18c-3.31,0-6-2.69-6-6s2.69-6,6-6c1.46,0,2.79,0.53,3.82,1.39l2.02-2.02C16.26,3.88,14.26,3,12,3c-4.97,0-9,4.03-9,9s4.03,9,9,9c4.75,0,8.87-3.48,8.87-9C20.87,11.66,21.11,11.37,21.35,11.1Z" fill="#4285F4" />
            <path d="M12,21c2.44,0,4.68-0.9,6.38-2.39l-2.02-2.02C15.22,17.3,13.72,18,12,18c-3.31,0-6-2.69-6-6H3.14c0.52,3.95,3.91,7,8.86,7Z" fill="#34A853" />
            <path d="M5.38,13.8C5.14,13.04,5,12.24,5,11.4c0-0.84,0.14-1.64,0.38-2.4H3.14C2.42,10.15,2,11.23,2,12.4s0.42,2.25,1.14,3.4l2.24-2Z" fill="#FBBC05" />
            <path d="M12,5c1.72,0,3.22,0.7,4.36,1.41l2.02-2.02C16.68,2.9,14.44,2,12,2,7.05,2,3.66,5.05,3.14,9H5.38C6,6.69,8.69,5,12,5Z" fill="#EA4335" />
          </svg>
          Continue with Google
        </button>

        {/* Footer Link */}
        <p className="text-center text-xs text-slate-400 mt-5">
          Already have a table reserved?{" "}
          <a href="/signin" className="text-[#ff771c] hover:underline font-semibold ml-1">
            Sign In
          </a>
        </p>
      </div>
    </div>
  );
}