import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function CopyIcon({ width = 14, height = 14, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h8" />
    </SvgIcon>
  );
}
