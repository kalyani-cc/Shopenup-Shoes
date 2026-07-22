"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useForgotPassword } from "@/hooks/password";
import StorePageShell from "@/components/layout/StorePageShell";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");
  const { mutateAsync: submitForgotPassword, isPending } = useForgotPassword();

  const validateEmail = (value: string) => {
    if (!value.trim()) {
      setEmailError("Email is required");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError("Please enter a valid email address");
      return false;
    }

    setEmailError("");
    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateEmail(email)) {
      return;
    }

    setEmailError("");

    try {
      const result = await submitForgotPassword({ email: email.trim() });

      if (result.state === "success") {
        setSubmittedEmail(email.trim());
        setIsSubmitted(true);
        setEmail("");
      } else {
        setEmailError(result.error || "Failed to send reset email.");
      }
    } catch {
      setEmailError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <StorePageShell
      title="Forgot Password"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Forgot Password" },
      ]}
    >
      <div className="row">
        <div className="col-12 col-lg-6">
          <div className="store-auth-panel">
            <h2 className="store-panel-title">Reset your password</h2>

            {!isSubmitted ? (
              <form className="store-form" onSubmit={handleSubmit}>
                <p className="store-form-note">
                  Enter your email address and we&apos;ll send you a link to
                  reset your password.
                </p>
                {emailError ? (
                  <div className="store-alert store-alert-danger">{emailError}</div>
                ) : null}
                <div className="store-form-group">
                  <label htmlFor="forgot_email">
                    Email Address <span className="store-required">*</span>
                  </label>
                  <input
                    type="email"
                    id="forgot_email"
                    className="store-input"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (emailError) setEmailError("");
                    }}
                    onBlur={() => {
                      if (email.trim()) validateEmail(email);
                    }}
                    placeholder="Enter your email address"
                    disabled={isPending}
                    required
                  />
                </div>
                <div className="store-form-actions">
                  <button
                    type="submit"
                    className="store-btn-primary"
                    disabled={isPending}
                  >
                    {isPending ? "Sending..." : "Send reset link"}
                  </button>
                </div>
                <Link href="/account-login" className="store-text-link">
                  Back to login
                </Link>
              </form>
            ) : (
              <div className="store-success-panel">
                <h3 className="store-success-title">Check your email</h3>
                <p className="store-panel-text">
                  We&apos;ve sent a password reset link to{" "}
                  <strong>{submittedEmail}</strong>. Please check your inbox and
                  spam folder.
                </p>
                <p className="store-panel-text">
                  Didn&apos;t receive the email?{" "}
                  <button
                    type="button"
                    className="store-inline-link"
                    onClick={() => {
                      setIsSubmitted(false);
                      setEmail(submittedEmail);
                      setEmailError("");
                    }}
                  >
                    Try again
                  </button>
                </p>
                <Link href="/account-login" className="store-text-link">
                  Back to login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </StorePageShell>
  );
}
