"use client";

import { FormEvent, useEffect, useState } from "react";
import type { HttpTypes } from "@shopenup/types";
import { useUpdateCustomer } from "@/hooks/customer";
import {
  validateName,
  validatePhoneNumber,
} from "@/lib/util/address-validation";

type ProfileAccountDetailsProps = {
  customer: HttpTypes.StoreCustomer;
};

export default function ProfileAccountDetails({
  customer,
}: ProfileAccountDetailsProps) {
  const [firstName, setFirstName] = useState(customer.first_name || "");
  const [lastName, setLastName] = useState(customer.last_name || "");
  const [phone, setPhone] = useState(customer.phone || "");
  const [validationErrors, setValidationErrors] = useState<
    Record<string, boolean>
  >({});
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const { mutateAsync: updateCustomer, isPending } = useUpdateCustomer();

  useEffect(() => {
    setFirstName(customer.first_name || "");
    setLastName(customer.last_name || "");
    setPhone(customer.phone || "");
  }, [customer.first_name, customer.last_name, customer.phone]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setIsSuccess(false);

    const errors: Record<string, boolean> = {};

    if (!firstName.trim() || !validateName(firstName)) {
      errors.first_name = true;
    }
    if (!lastName.trim() || !validateName(lastName)) {
      errors.last_name = true;
    }
    if (phone.trim() && !validatePhoneNumber(phone)) {
      errors.phone = true;
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setMessage("Please fix the highlighted fields.");
      return;
    }

    setValidationErrors({});

    try {
      const result = await updateCustomer({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        phone: phone.trim() || null,
      });

      if (result.state === "success") {
        setIsSuccess(true);
        setMessage("Account details updated successfully.");
      } else {
        setMessage(result.error || "Failed to update account details.");
      }
    } catch {
      setMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="profile-account-details">
      <h4 className="profile-account-details-title">Account details</h4>
      <p className="profile-account-details-note">
        Update your name and phone number below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="profile-account-details-form store-form"
      >
        <div className="row g-3">
          <div className="col-md-6">
            <div className="store-form-group">
              <label htmlFor="profile-first-name">
                First name <span className="store-required">*</span>
              </label>
              <input
                id="profile-first-name"
                type="text"
                className={`store-input form-control${
                  validationErrors.first_name ? " is-invalid" : ""
                }`}
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                autoComplete="given-name"
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="store-form-group">
              <label htmlFor="profile-last-name">
                Last name <span className="store-required">*</span>
              </label>
              <input
                id="profile-last-name"
                type="text"
                className={`store-input form-control${
                  validationErrors.last_name ? " is-invalid" : ""
                }`}
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Last name"
                autoComplete="family-name"
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="store-form-group">
              <label htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                className="store-input form-control profile-account-details-readonly"
                value={customer.email}
                readOnly
                tabIndex={-1}
                aria-readonly="true"
              />
            </div>
          </div>

          <div className="col-md-6">
            <div className="store-form-group">
              <label htmlFor="profile-phone">Phone</label>
              <input
                id="profile-phone"
                type="tel"
                className={`store-input form-control${
                  validationErrors.phone ? " is-invalid" : ""
                }`}
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="Phone number"
                autoComplete="tel"
              />
            </div>
          </div>
        </div>

        <div className="profile-account-details-actions">
          <button
            type="submit"
            className="store-btn-primary"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save changes"}
          </button>
        </div>

        {message ? (
          <p
            className={`profile-account-details-message ${
              isSuccess ? "auth-form-success" : "auth-form-error"
            }`}
          >
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
