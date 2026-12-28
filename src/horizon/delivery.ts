import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "../config/contact";

type ContactField = "name" | "email" | "message";
type FieldErrors = Partial<Record<ContactField, string>>;
type DeliveryFailure = "offline" | "rateLimit" | "unconfirmed" | "error";
type SubmissionStatus = "" | "success" | "validation" | DeliveryFailure;

const deliveryMessages: Record<DeliveryFailure, string> = {
  offline: "You’re offline. Reconnect and try again.",
  rateLimit: "Too many attempts. Wait a moment before trying again.",
  unconfirmed: "I couldn’t confirm delivery. If you’re unsure whether it arrived, follow up on LinkedIn.",
  error: "Your message couldn’t be sent. Try again or contact me on LinkedIn.",
};

export function useDelivery() {
  const [status, setStatus] = useState<SubmissionStatus>("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSending, setIsSending] = useState(false);
  const sendingRef = useRef(false);
  const deliveryFailure = status && status !== "success" && status !== "validation" ? status : null;

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name } = event.target;
    if (fieldErrors[name as ContactField]) {
      setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
    }

    if (status === "success" || status === "validation") {
      setStatus("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sendingRef.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const nextErrors: FieldErrors = {};
    if (!name) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address, such as name@example.com.";
    }

    if (!message) {
      nextErrors.message = "Please enter a message.";
    } else if (message.length < 10) {
      nextErrors.message = "Please use at least 10 characters so I can respond helpfully.";
    }

    setFieldErrors(nextErrors);

    const [firstInvalidField] = Object.keys(nextErrors);
    if (firstInvalidField) {
      setStatus("validation");
      document.getElementById("contact-" + firstInvalidField)?.focus();
      return;
    }

    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }

    sendingRef.current = true;
    setIsSending(true);
    setStatus("");

    let timeout: number | undefined;
    const deliveryTimeout = new Error("Delivery confirmation timed out");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      const delivery = emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          reply_to: email,
          company: String(data.get("company") ?? "").trim() || "Not provided",
          message,
        },
        EMAILJS_PUBLIC_KEY,
      );
      await Promise.race([
        delivery,
        new Promise<never>((_, reject) => {
          timeout = window.setTimeout(() => reject(deliveryTimeout), 15_000);
        }),
      ]);

      setStatus("success");
      form.reset();
    } catch (error) {
      if (!navigator.onLine) setStatus("offline");
      else if (error === deliveryTimeout) setStatus("unconfirmed");
      else if (typeof error === "object" && error !== null && "status" in error && error.status === 429) {
        setStatus("rateLimit");
      } else setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      sendingRef.current = false;
      setIsSending(false);
    }
  }

  return { handleChange, handleSubmit, isSending, status, fieldErrors, error: deliveryFailure ? deliveryMessages[deliveryFailure] : "" }
}
