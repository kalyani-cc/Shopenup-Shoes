"use client";

import { useState } from "react";
import { useRequestPasswordReset } from "@/hooks/password";

export default function ProfilePasswordReset() {
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutateAsync: requestReset, isPending } = useRequestPasswordReset();

  const handleReset = async () => {
    setMessage("");
    setIsSuccess(false);

    try {
      const result = await requestReset();

      if (result.success) {
        setIsSuccess(true);
        setMessage(
          "We have sent an email with instructions on how to change your password."
        );
      } else {
        setMessage(result.error || "Failed to send reset email.");
      }
    } catch {
      setMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="profile-password-reset">
      <h4 className="profile-account-details-title">Password</h4>
      <p className="profile-account-details-note">
        Change your password to keep your account secure. We&apos;ll email you a
        secure reset link.
      </p>
      <button
        type="button"
        className="store-btn-primary"
        onClick={handleReset}
        disabled={isPending}
      >
        {isPending ? "Sending..." : "Reset password"}
      </button>
      {message ? (
        <p
          className={`profile-account-details-message ${
            isSuccess ? "auth-form-success" : "auth-form-error"
          }`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
