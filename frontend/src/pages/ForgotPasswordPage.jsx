import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import { MessageCircleIcon, MailIcon, LoaderIcon, ArrowLeftIcon, CheckCircle2Icon } from "lucide-react";
import { Link } from "react-router";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { forgotPassword, isSendingResetLink } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    const success = await forgotPassword(email);
    if (success) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-slate-900">
      <div className="relative w-full max-w-xl md:h-[500px]">
        <BorderAnimatedContainer>
          <div className="w-full p-8 flex items-center justify-center">
            <div className="w-full max-w-md">
              {/* BACK TO LOGIN LINK */}
              <Link
                to="/login"
                className="inline-flex items-center text-xs text-slate-400 hover:text-slate-200 transition-colors mb-6 gap-1"
              >
                <ArrowLeftIcon className="size-4" />
                Back to Sign In
              </Link>

              {/* HEADING TEXT */}
              <div className="text-center mb-8">
                <MessageCircleIcon className="w-12 h-12 mx-auto text-cyan-400 mb-4" />
                <h2 className="text-2xl font-bold text-slate-200 mb-2">Reset Password</h2>
                <p className="text-slate-400 text-sm">
                  Enter your registered email address and we'll send you instructions to reset your password.
                </p>
              </div>

              {isSubmitted ? (
                <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-6 text-center space-y-4">
                  <CheckCircle2Icon className="size-12 text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-semibold text-slate-200">Reset Link Sent</h3>
                  <p className="text-sm text-slate-300">
                    If an account exists for <span className="text-cyan-400 font-medium">{email}</span>, you will receive a password reset link shortly.
                  </p>
                  <p className="text-xs text-slate-400">
                    Be sure to check your spam or junk folder if you don't see it in your inbox.
                  </p>
                  <div className="pt-2">
                    <Link to="/login" className="auth-btn block text-center py-2.5">
                      Return to Login
                    </Link>
                  </div>
                </div>
              ) : (
                /* FORM */
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* EMAIL INPUT */}
                  <div>
                    <label className="auth-input-label">Email Address</label>
                    <div className="relative">
                      <MailIcon className="auth-input-icon" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="input"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button className="auth-btn" type="submit" disabled={isSendingResetLink}>
                    {isSendingResetLink ? (
                      <LoaderIcon className="w-full h-5 animate-spin text-center" />
                    ) : (
                      "Send Reset Link"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </BorderAnimatedContainer>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
