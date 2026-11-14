import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { useAuthStore } from "../store/useAuthStore";
import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import { MessageCircleIcon, LockIcon, LoaderIcon, CheckCircle2Icon } from "lucide-react";
import toast from "react-hot-toast";

function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const { resetPassword, isResettingPassword } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) {
      toast.error("Please enter a new password");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const success = await resetPassword(token, password);
    if (success) {
      setIsSuccess(true);
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    }
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-slate-900">
      <div className="relative w-full max-w-xl md:h-[540px]">
        <BorderAnimatedContainer>
          <div className="w-full p-8 flex items-center justify-center">
            <div className="w-full max-w-md">
              {/* HEADING TEXT */}
              <div className="text-center mb-8">
                <MessageCircleIcon className="w-12 h-12 mx-auto text-cyan-400 mb-4" />
                <h2 className="text-2xl font-bold text-slate-200 mb-2">Set New Password</h2>
                <p className="text-slate-400 text-sm">
                  Choose a new, strong password to secure your Chatify account.
                </p>
              </div>

              {isSuccess ? (
                <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-6 text-center space-y-4">
                  <CheckCircle2Icon className="size-12 text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-semibold text-slate-200">Password Reset Complete</h3>
                  <p className="text-sm text-slate-300">
                    Your password has been updated successfully. Redirecting you to login...
                  </p>
                  <div className="pt-2">
                    <Link to="/login" className="auth-btn block text-center py-2.5">
                      Go to Login Now
                    </Link>
                  </div>
                </div>
              ) : (
                /* FORM */
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* NEW PASSWORD */}
                  <div>
                    <label className="auth-input-label">New Password</label>
                    <div className="relative">
                      <LockIcon className="auth-input-icon" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input"
                        placeholder="Enter new password (min 6 chars)"
                      />
                    </div>
                  </div>

                  {/* CONFIRM PASSWORD */}
                  <div>
                    <label className="auth-input-label">Confirm New Password</label>
                    <div className="relative">
                      <LockIcon className="auth-input-icon" />
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="input"
                        placeholder="Re-enter new password"
                      />
                    </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button className="auth-btn mt-2" type="submit" disabled={isResettingPassword}>
                    {isResettingPassword ? (
                      <LoaderIcon className="w-full h-5 animate-spin text-center" />
                    ) : (
                      "Reset Password"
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

export default ResetPasswordPage;
