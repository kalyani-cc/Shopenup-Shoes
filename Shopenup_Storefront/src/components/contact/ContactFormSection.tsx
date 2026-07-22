"use client";

import { FormEvent, useState } from "react";
import { submitContactForm } from "@/lib/shopenup/contact";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactFormSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (!form.email.trim()) {
      setFeedback({
        type: "error",
        message: "Email is required.",
      });
      return;
    }

    if (!form.message.trim()) {
      setFeedback({
        type: "error",
        message: "Message is required.",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await submitContactForm({
        name: form.name.trim() || "Website visitor",
        email: form.email.trim(),
        subject: form.subject.trim() || "Website contact form",
        message: form.message.trim(),
      });

      if (!response.success) {
        setFeedback({
          type: "error",
          message: response.error || "Failed to submit form.",
        });
        return;
      }

      setForm(initialFormState);

      setFeedback({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to submit form.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="contact-form">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <input
                className="contact-input"
                type="text"
                placeholder="YOUR NAME"
                value={form.name}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
              />
            </div>

            <div className="col-md-6">
              <input
                className="contact-input"
                type="email"
                placeholder="YOUR EMAIL"
                value={form.email}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="col-12">
              <input
                className="contact-input"
                type="text"
                placeholder="SUBJECT"
                value={form.subject}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    subject: event.target.value,
                  }))
                }
              />
            </div>

            <div className="col-12">
              <textarea
                className="contact-input contact-textarea"
                placeholder="YOUR MESSAGE"
                value={form.message}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    message: event.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="col-12">
              <button
                className="contact-submit-btn"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "SENDING..." : "SUBMIT NOW"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {feedback && (
        <div
          className={`form-message mt-3 ${
            feedback.type === "success" ? "success" : "error"
          }`}
        >
          {feedback.message}
        </div>
      )}
    </>
  );
}