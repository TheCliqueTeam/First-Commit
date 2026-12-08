import { useState, type ChangeEvent, type FormEvent } from "react";
import { INITIAL_FORM } from "../types/emailContent";
import type { ComposeFormState, SubmitStatus, Topic } from "../types/email";
import { sendEmail } from "../utils/sendEmail";

export function useComposeForm() {
  const [form, setForm] = useState<ComposeFormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const setTopic = (topic: Topic) => setForm((prev) => ({ ...prev, topic }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    try {
      await sendEmail(form);
      setForm(INITIAL_FORM);
      setStatus("success");
    } catch (error) {
      console.error("Failed to send email:", error);
      setStatus("error");
    }
  };

  return { form, status, handleChange, setTopic, handleSubmit };
}