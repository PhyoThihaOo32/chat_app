import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import {
  MessageCircleIcon,
  MailIcon,
  LoaderIcon,
  LockIcon,
} from "lucide-react";
import { Link } from "react-router";

function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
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
                    Welcome Back
                  </h2>
                  <p className="text-slate-400">
                    Login to access to your account
                  </p>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-6">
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
                    disabled={isLoggingIn}
                  >
                    {isLoggingIn ? (
                      <LoaderIcon className="size-5 mx-auto animate-spin" />
                    ) : (
                      "Login"
                    )}
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <Link to="/signup" className="auth-link">
                    Don't have an account? Sign Up
                  </Link>
                </div>
              </div>
            </div>

            {/* FORM ILLUSTRATION - RIGHT SIDE */}
            <div className="hidden md:w-1/2 md:flex items-center justify-center p-10 bg-gradient-to-bl from-slate-800/20 to-transparent">
              <div className="w-full max-w-sm">
                {/* INBOX PREVIEW - "your conversations are waiting" */}
                <div className="auth-preview-glow">
                  <div className="auth-preview">
                    {/* list header */}
                    <div className="flex items-center justify-between border-b border-slate-700/50 pb-4">
                      <p className="text-sm font-semibold text-slate-200">
                        Messages
                      </p>
                      <span className="rounded-full bg-cyan-500/15 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                        3 new
                      </span>
                    </div>

                    {/* conversations */}
                    <div className="chat-stagger space-y-1 pt-3">
                      <div className="chat-row chat-row-active">
                        <div className="relative">
                          <div className="chat-avatar bg-gradient-to-br from-cyan-400 to-blue-500">
                            A
                          </div>
                          <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-800" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-sm font-medium text-slate-200">
                              Aoi
                            </p>
                            <span className="shrink-0 text-[11px] text-slate-500">
                              now
                            </span>
                          </div>
                          <p className="truncate text-xs text-slate-400">
                            See you at 4! 👋
                          </p>
                        </div>
                        <span className="chat-unread">2</span>
                      </div>

                      <div className="chat-row">
                        <div className="relative">
                          <div className="chat-avatar bg-gradient-to-br from-violet-400 to-fuchsia-500">
                            R
                          </div>
                          <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-800" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-sm font-medium text-slate-200">
                              Ren
                            </p>
                            <span className="shrink-0 text-[11px] text-slate-500">
                              12m
                            </span>
                          </div>
                          <p className="truncate text-xs text-slate-400">
                            Sent you the photos
                          </p>
                        </div>
                        <span className="chat-unread">1</span>
                      </div>

                      <div className="chat-row">
                        <div className="chat-avatar bg-gradient-to-br from-amber-400 to-orange-500">
                          T
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-sm font-medium text-slate-300">
                              Takumi
                            </p>
                            <span className="shrink-0 text-[11px] text-slate-500">
                              1h
                            </span>
                          </div>
                          <p className="truncate text-xs text-slate-500">
                            Thanks, that helped a lot
                          </p>
                        </div>
                      </div>

                      <div className="chat-row">
                        <div className="chat-avatar bg-gradient-to-br from-emerald-400 to-teal-500">
                          M
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-sm font-medium text-slate-300">
                              Misaki
                            </p>
                            <span className="shrink-0 text-[11px] text-slate-500">
                              Tue
                            </span>
                          </div>
                          <p className="truncate text-xs text-slate-500">
                            Let's catch up this week
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SUPPORTING COPY */}
                <div className="mt-10 text-center">
                  <h3 className="text-xl font-semibold text-slate-100">
                    Your conversations are waiting
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Pick up exactly where you left off, on any device.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </BorderAnimatedContainer>
      </div>
    </div>
  );
}
export default LoginPage;
