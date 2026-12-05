import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function MenuIcon({ width = 24, height = 24, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} strokeWidth={2} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </SvgIcon>
  );
}

export function CloseIcon({ width = 24, height = 24, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} strokeWidth={2} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </SvgIcon>
  );
}