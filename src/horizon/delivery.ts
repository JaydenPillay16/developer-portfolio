// Uses the same validation, timeout and EmailJS configuration as the main portfolio.
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";

import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
} from "../components/config/contact";


type FormData = {
  name: string;
  email: string;
  company: string;
  message: string;
};

type ContactField = "name" | "email" | "message";
type FieldErrors = Partial<Record<ContactField, string>>;
type DeliveryFailure = "offline" | "rateLimit" | "unconfirmed" | "error";
type SubmissionStatus = "" | "success" | "validation" | DeliveryFailure;

export const linkedin = "https://www.linkedin.com/in/jayden-pillay-44947a261/";
const deliveryMessages: Record<DeliveryFailure, string> = {
  offline: "You’re offline. Reconnect and try again.",
  rateLimit: "Too many attempts. Wait a moment before trying again.",
  unconfirmed: "I couldn’t confirm delivery. If you’re unsure whether it arrived, follow up on LinkedIn.",
  error: "Your message couldn’t be sent. Try again or contact me on LinkedIn.",
};


export function useDelivery() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState<SubmissionStatus>("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSending, setIsSending] = useState(false);
  const sendingRef = useRef(false);
  const deliveryFailure = status && status !== "success" && status !== "validation" ? status : null;

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "name" || name === "email" || name === "message") {
      setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
    }

    if (status === "success" || status === "validation") {
      setStatus("");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sendingRef.current) return;

    const nextErrors: FieldErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address, such as name@example.com.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please enter a message.";
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = "Please use at least 10 characters so I can respond helpfully.";
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("validation");
      const firstInvalidField = (Object.keys(nextErrors) as ContactField[])[0];
      const inputIds: Record<ContactField, string> = {
        name: "contact-name",
        email: "contact-email",
        message: "contact-message",
      };
      document.getElementById(inputIds[firstInvalidField])?.focus();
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
          from_name: formData.name.trim(),
          reply_to: formData.email.trim(),
          company: formData.company.trim() || "Not provided",
          message: formData.message.trim(),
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
      setFieldErrors({});

      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
      });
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


  return { formData, handleChange, handleSubmit, isSending, status, fieldErrors, error: deliveryFailure ? deliveryMessages[deliveryFailure] : "" }
}
