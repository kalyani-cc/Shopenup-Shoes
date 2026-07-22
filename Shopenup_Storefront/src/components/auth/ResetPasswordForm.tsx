"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useResetPassword } from "@/hooks/password";
import StorePageShell from "@/components/layout/StorePageShell";

function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  showPassword,
  onToggle,
}: {
  id: string;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  showPassword: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="store-form-group">
      <label htmlFor={id}>
        {label} <span className="store-required">*</span>
      </label>
      <div className="store-password-field">
        <input
          type={showPassword ? "text" : "password"}
          id={id}
          name={name}
          className="store-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          minLength={6}
          required
        />
        <button
          type="button"
          className="store-password-toggle"
          onClick={onToggle}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

function ResetPasswordFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutateAsync: submitResetPassword, isPending } = useResetPassword();

  if (!email || !token) {
    return (
      <StorePageShell
        title="Reset Password"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Reset Password" },
        ]}
      >
        <div className="row">
          <div className="col-12 col-lg-6">
            <div className="store-auth-panel">
              <p className="store-panel-text">
                This reset link is invalid or has expired. Please request a new
                one.
              </p>
              <Link href="/forgot-password" className="store-btn-primary">
                Request a new link
              </Link>
            </div>
          </div>
        </div>
      </StorePageShell>
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("Passwords must match.");
      return;
    }

    if (newPassword.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      return;
    }

    try {
      const result = await submitResetPassword({
        email,
        token,
        new_password: newPassword,
        confirm_new_password: confirmPassword,
      });

      if (result.state === "success") {
        setIsSuccess(true);
        setMessage("Password reset successful. You can log in now.");
      } else {
        setMessage(result.error || "Failed to reset password.");
      }
    } catch {
      setMessage("An unexpected error occurred.");
    }
  };

  return (
    <StorePageShell
      title="Reset Password"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Reset Password" },
      ]}
    >
      <div className="row">
        <div className="col-12 col-lg-6">
          <div className="store-auth-panel">
            <h2 className="store-panel-title">Set a new password</h2>

            {isSuccess ? (
              <div className="store-success-panel">
                <p className="store-success-text">{message}</p>
                <button
                  type="button"
                  className="store-btn-primary"
                  onClick={() => router.push("/account-login")}
                >
                  Go to login
                </button>
              </div>
            ) : (
              <form className="store-form" onSubmit={handleSubmit}>
                <p className="store-form-note">
                  Enter your new password to complete the reset process.
                </p>
                {message ? (
                  <div className="store-alert store-alert-danger">{message}</div>
                ) : null}
                <PasswordField
                  id="new_password"
                  name="new_password"
                  label="New Password"
                  value={newPassword}
                  onChange={setNewPassword}
                  showPassword={showNewPassword}
                  onToggle={() => setShowNewPassword((current) => !current)}
                />
                <PasswordField
                  id="confirm_new_password"
                  name="confirm_new_password"
                  label="Confirm Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  showPassword={showConfirmPassword}
                  onToggle={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                />
                <div className="store-form-actions">
                  <button
                    type="submit"
                    className="store-btn-primary"
                    disabled={isPending}
                  >
                    {isPending ? "Resetting..." : "Reset password"}
                  </button>
                </div>
                <Link href="/account-login" className="store-text-link">
                  Back to login
                </Link>
              </form>
            )}
          </div>
        </div>
      </div>
    </StorePageShell>
  );
}

export default function ResetPasswordForm() {
  return (
    <Suspense
      fallback={
        <StorePageShell
          title="Reset Password"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Reset Password" },
          ]}
        >
          <p className="pdp-status">Loading...</p>
        </StorePageShell>
      }
    >
      <ResetPasswordFormInner />
    </Suspense>
  );
}
