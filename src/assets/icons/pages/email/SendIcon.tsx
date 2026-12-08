import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function SendIcon({ width = 12, height = 12, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} {...props}>
      <path d="M6 4l14 8-14 8z" />
    </SvgIcon>
  );
}
