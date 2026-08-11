import React from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import { useState } from "react";
import { Link } from "react-router";
import {
  MessageCircleIcon,
  UserIcon,
  MailIcon,
  LockIcon,
  LoaderIcon,
  ZapIcon,
  ShieldCheckIcon,
  ImageIcon,
} from "lucide-react";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";

export const SignUpPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const { signup, isSigningUp } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
  };
  return (
    <div className="w-full flex items-center justify-center p-4 bg-slate-900">
      <div className="relative w-full max-w-6xl md:h-[800px] h-[650px]">
        <BorderAnimatedContainer>
          <div className="w-full flex flex-col md:flex-row">
            {/* FORM CLOUMN - LEFT SIDE */}
            <div className="md:w-1/2 p-8 flex items-center justify-center md:border-r border-slate-600/30">
              <div className="w-full max-w-md">
                {/* HEADING TEXT */}
                <div className="text-center mb-8">
                  <MessageCircleIcon className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <h2 className="text-2xl font-bold text-slate-200 mb-2">
                    Create Account
                  </h2>
                  <p className="text-slate-400">Sign up for a new account</p>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* FULL NAME */}
                  <div>
                    <label className="auth-input-label">Full Name</label>
                    <div className="relative">
                      <UserIcon className="auth-input-icon" />

                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="input"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  {/* EMAIL INPUT */}
                  <div>
                    <label className="auth-input-label">Email</label>
                    <div className="relative">
                      <MailIcon className="auth-input-icon" />

                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="input"
                        placeholder="johndoe@gmail.com"
                      />
                    </div>
                  </div>

                  {/* PASSWORD INPUT */}
                  <div>
                    <label className="auth-input-label">Password</label>
                    <div className="relative">
                      <LockIcon className="auth-input-icon" />

                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        className="input"
                        placeholder="Enter your password"
                      />
                    </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    className="auth-btn"
                    type="submit"
                    disabled={isSigningUp}
                  >
                    {isSigningUp ? (
                      <LoaderIcon className="size-5 mx-auto animate-spin" />
                    ) : (
                      "Create Account"
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link to="/login" className="auth-link">
                    Already have an account? Login
                  </Link>
                </div>
              </div>
            </div>

            {/* FORM ILLUSTRATION - RIGHT SIDE */}
            <div className="hidden md:w-1/2 md:flex items-center justify-center p-10 bg-gradient-to-bl from-slate-800/20 to-transparent">
              <div className="w-full max-w-sm">
                {/* LIVE CHAT PREVIEW */}
                <div className="auth-preview-glow">
                  <div className="auth-preview">
                    {/* conversation header */}
                    <div className="flex items-center gap-3 border-b border-slate-700/50 pb-4">
                      <div className="relative">
                        <div className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-sm font-semibold text-slate-900">
                          A
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-400 ring-2 ring-slate-800" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          Aoi
                        </p>
                        <p className="text-xs text-emerald-400">online</p>
                      </div>
                    </div>

                    {/* messages */}
                    <div className="chat-stagger space-y-3 pt-4">
                      <div className="chat-bubble-in">
                        Hey! Are you free later?
                      </div>
                      <div className="chat-bubble-out">Yeah — around 4?</div>
                      <div className="chat-bubble-in">
                        Perfect, see you then 👋
                      </div>
                      <div className="chat-typing">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>
                  </div>
                </div>

                {/* SUPPORTING COPY */}
                <div className="mt-10">
                  <h3 className="text-xl font-semibold text-slate-100">
                    Conversations that keep up with you
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Messages land instantly, on every device you own.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="auth-feature">
                      <span className="auth-feature-icon">
                        <ZapIcon className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          Real-time delivery
                        </p>
                        <p className="text-xs text-slate-400">
                          No refreshing, no waiting.
                        </p>
                      </div>
                    </div>

                    <div className="auth-feature">
                      <span className="auth-feature-icon">
                        <ShieldCheckIcon className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          Private by default
                        </p>
                        <p className="text-xs text-slate-400">
                          Your conversations stay yours.
                        </p>
                      </div>
                    </div>

                    <div className="auth-feature">
                      <span className="auth-feature-icon">
                        <ImageIcon className="size-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-200">
                          Share anything
                        </p>
                        <p className="text-xs text-slate-400">
                          Photos and files, right in the thread.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BorderAnimatedContainer>
      </div>
    </div>
  );
};
