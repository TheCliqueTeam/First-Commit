import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function BranchIcon({ width = 20, height = 20, ...props }: IconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" width={width} height={height} strokeWidth={2} {...props}>
      <circle cx="6" cy="5" r="2" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="11" r="2" />
      <path d="M6 7v10M6 13c0-1.5 1-2 4-2h6" />
    </SvgIcon>
  );
}
