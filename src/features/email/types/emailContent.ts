import type { ComposeFormState, Topic } from "./email";

export const CONTACT_EMAIL = "Theclique.firstcommit@gmail.com";
export const CONTRIBUTORS_COUNT = 4;
export const REPLY_TIME = "24 hours";

export const TOPICS: readonly Topic[] = [
  "Project Idea",
  "Feedback",
  "Job opportunity",
  "others",
];

export const INITIAL_FORM: ComposeFormState = {
  topic: "Project Idea",
  name: "",
  email: "",
  subject: "",
  message: "",
};
