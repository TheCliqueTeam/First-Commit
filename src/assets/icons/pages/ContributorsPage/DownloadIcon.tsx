import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export function DownloadIcon({ width = 24, height = 24, ...props }: IconProps) {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      width={width}
      height={height}
      variant="fill"
      {...props}
    >
      <g clip-path="url(#clip0_479_30713)">
        <path d="M19 9H15V3H9V9H5L12 16L19 9ZM11 11V5H13V11H14.17L12 13.17L9.83 11H11ZM5 18H19V20H5V18Z" />
      </g>
    </SvgIcon>
  );
}
