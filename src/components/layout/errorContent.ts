
export const errorPageContent = {
  title: "Something went wrong!",
  description:
    "An unexpected error interrupted our journey. Don't worry, your work is safe. Try again or head back to where everything started.",

  terminalLines: [
    "$ git status",
    "",
    "On branch main",
    "error: something went wrong",
    "",
    "hint: try again or return to ./root",
  ],

  buttons: [
    {
      text: "Try Again",
      variant: "primary" as const,
      action: "retry" as const,
    },
    {
      text: "Back to Home",
      variant: "secondary" as const,
      action: "home" as const,
    },
  ],
};
