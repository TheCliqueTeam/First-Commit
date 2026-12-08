import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function ChatIcon({ width = 20, height = 20, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} {...props}>
      <path d="M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M20 9h0a2 2 0 0 1 2 2v7l-3-2h-6a2 2 0 0 1-2-1.5" />
    </SvgIcon>
  );
}
