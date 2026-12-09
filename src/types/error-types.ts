export type ErrorButton = {
  link: string;
  text: string;
  variant?: "primary" | "secondary";
};

export type NotFoundProps = {
  title: string;
  content: string;
  buttons?: ErrorButton[] | null;
};
