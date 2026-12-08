import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function ExternalIcon({ width = 12, height = 12, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </SvgIcon>
  );
}
