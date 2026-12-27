import { useEffect } from "react"
import { Check, Mail } from "lucide-react"
import { useDelivery } from "./delivery"
import "./shared.css"
const fields = [
  ["name", "Full name", "name"],
  ["email", "Email address", "email"],
  ["company", "Company (optional)", "organization"],
  ["message", "Message", "off"],
] as const

export function ContactForm() {
  const {formData,handleChange,handleSubmit,isSending,status,fieldErrors,error} = useDelivery()
  return <form className="p-form" noValidate onSubmit={handleSubmit}>
    {fields.map(([name, label, autoComplete]) => {
      const message = name !== "company" && fieldErrors[name]
      const input = {
        id: "contact-" + name, name, autoComplete, required: name !== "company",
        value: formData[name], onChange: handleChange, readOnly: isSending,
        "aria-invalid": !!message, "aria-describedby": message ? name + "-error" : undefined,
      }
      return <label key={name} htmlFor={input.id}>
        <span>{label}</span>
        {name === "message" ? <textarea rows={4} {...input}/> :
          <input type={name === "email" ? "email" : "text"} {...input}/>}
        {message && <small id={name+"-error"}>{message}</small>}
      </label>
    })}
    <button type="submit" aria-busy={isSending} disabled={isSending || status === "success"}>
      {isSending ? "Sending…" : status === "success" ? "Sent" : error ? "Try again" : "Send message"}
      {status === "success" ? <Check aria-hidden size={19}/> : <Mail aria-hidden size={19}/>}
    </button>
    <p role="status">{error || (status === "success" ? "Thanks, your message has been sent." :
      status === "validation" ? "Please check the highlighted fields." : "")}</p>
  </form>
}

export function useInitialSection() {
  useEffect(() => {
    if (location.hash) {
      const section = document.getElementById(location.hash.slice(1))
      void document.fonts.ready.then(() => {
        if (section && location.hash === "#" + section.id) section.scrollIntoView({behavior:"instant"})
      })
    }
  }, [])
}
