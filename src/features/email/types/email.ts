export type Topic = "Project Idea" | "Feedback" | "Job opportunity" | "others";

export interface ComposeFormState {
  topic: Topic;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type SubmitStatus = "idle" | "sending" | "success" | "error";