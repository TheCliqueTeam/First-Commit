import { SvgIcon, type IconProps } from "../shared/SvgIcon";

export function RightLineArrowIcon({
  width = 28,
  height = 28,
  ...props
}: IconProps) {
  return (
    <SvgIcon viewBox="0 0 28 28" width={width} height={height} {...props}>
      <path d="M23.0416 13.6801L5.54163 13.6801" />
      <path d="M15.9835 6.65157L23.0419 13.6796L15.9835 20.7087" />
    </SvgIcon>
  );
}

export function RightArrowIcon({
  width = 24,
  height = 24,
  ...props
}: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} {...props}>
      <path d="M8.5 5L15.5 12L8.5 19" />
    </SvgIcon>
  );
}
