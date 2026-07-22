"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLogin, useSignup } from "@/hooks/customer";
import { useAppContext } from "@/context/AppContext";
import StorePageShell from "@/components/layout/StorePageShell";

export default function AccountLoginForm() {
  const router = useRouter();
  const { setLoggedIn, triggerWishlistRefetch } = useAppContext();
  const { isPending: loginPending, data: loginData, mutate: loginMutate } =
    useLogin();
  const {
    isPending: signupPending,
    data: signupData,
    mutate: signupMutate,
  } = useSignup();
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signupError, setSignupError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError(null);
    const formData = new FormData(e.currentTarget);

    loginMutate(
      {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
      },
      {
        onSuccess: (res) => {
          if (res.success) {
            setLoggedIn(true);
            triggerWishlistRefetch();
            router.push("/my-account");
          } else {
            setLoginError(res.message || "Login failed.");
          }
        },
        onError: (err) => {
          setLoginError(err.message || "Login failed.");
        },
      }
    );
  };

  const handleSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSignupError(null);
    const formData = new FormData(e.currentTarget);

    signupMutate(
      {
        email: formData.get("email") as string,
        first_name: formData.get("first_name") as string,
        last_name: formData.get("last_name") as string,
        password: formData.get("password") as string,
        phone: (formData.get("phone") as string) || null,
      },
      {
        onSuccess: (res) => {
          if (res.success) {
            setLoggedIn(true);
            triggerWishlistRefetch();
            router.push("/my-account");
          } else {
            setSignupError(res.error || "Registration failed.");
          }
        },
        onError: (err) => {
          setSignupError(err.message || "Registration failed.");
        },
      }
    );
  };

  return (
    <StorePageShell
      title="Account"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Account" },
      ]}
      hideTitle
    >
      <div className="row g-4 g-xl-5 store-auth-grid">
        <div className="col-12 col-lg-6">
          <div className="store-auth-panel">
            <h2 className="store-panel-title">Login</h2>
            <form className="store-form" onSubmit={handleLogin}>
              {loginError || (!loginData?.success && loginData?.message) ? (
                <div className="store-alert store-alert-danger">
                  {loginError || loginData?.message}
                </div>
              ) : null}
              <div className="store-form-group">
                <label htmlFor="login_email">
                  Email Address <span className="store-required">*</span>
                </label>
                <input
                  type="email"
                  id="login_email"
                  name="email"
                  className="store-input"
                  required
                />
              </div>
              <div className="store-form-group">
                <label htmlFor="login_pwsd">
                  Password <span className="store-required">*</span>
                </label>
                <input
                  type="password"
                  id="login_pwsd"
                  name="password"
                  className="store-input"
                  required
                  minLength={6}
                />
              </div>
              <div className="store-form-actions">
                <button
                  type="submit"
                  className="store-btn-primary"
                  disabled={loginPending}
                >
                  {loginPending ? "Signing in..." : "Login"}
                </button>
              </div>
              <Link href="/forgot-password" className="store-text-link">
                Lost your password?
              </Link>
            </form>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="store-auth-panel">
            <h2 className="store-panel-title">Register</h2>
            <form className="store-form" onSubmit={handleSignup}>
              {signupError || signupData?.error ? (
                <div className="store-alert store-alert-danger">
                  {signupError || signupData?.error}
                </div>
              ) : null}
              <div className="store-form-group">
                <label htmlFor="register_first_name">
                  First Name <span className="store-required">*</span>
                </label>
                <input
                  type="text"
                  id="register_first_name"
                  name="first_name"
                  className="store-input"
                  required
                />
              </div>
              <div className="store-form-group">
                <label htmlFor="register_last_name">
                  Last Name <span className="store-required">*</span>
                </label>
                <input
                  type="text"
                  id="register_last_name"
                  name="last_name"
                  className="store-input"
                  required
                />
              </div>
              <div className="store-form-group">
                <label htmlFor="register_username">
                  Email Address <span className="store-required">*</span>
                </label>
                <input
                  type="email"
                  id="register_username"
                  name="email"
                  className="store-input"
                  required
                />
              </div>
              <div className="store-form-group">
                <label htmlFor="register_pwsd">
                  Password <span className="store-required">*</span>
                </label>
                <input
                  type="password"
                  id="register_pwsd"
                  name="password"
                  className="store-input"
                  required
                  minLength={6}
                />
              </div>
              <div className="store-form-group">
                <label htmlFor="register_phone">Phone</label>
                <input
                  type="tel"
                  id="register_phone"
                  name="phone"
                  className="store-input"
                />
              </div>
              <p className="store-form-note">
                Your personal data will be used to support your experience
                throughout this website and to manage access to your account.
              </p>
              <div className="store-form-actions">
                <button
                  type="submit"
                  className="store-btn-primary"
                  disabled={signupPending}
                >
                  {signupPending ? "Registering..." : "Register"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </StorePageShell>
  );
}
