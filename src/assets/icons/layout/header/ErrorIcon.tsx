import { SvgIcon, type IconProps } from "../../shared/SvgIcon";

export default function ErrorIcon({
  width = 24,
  height = 24,
  ...props
}: IconProps) {
  return (
    <SvgIcon
      viewBox="0 0 24 24"
      width={width}
      height={height}
      strokeWidth={1.7}
      {...props}
    >
      <path
        d="M6 8V16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 11V16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 18C8 19.1046 7.10457 20 6 20C4.89543 20 4 19.1046 4 18C4 16.8954 4.89543 16 6 16C7.10457 16 8 16.8954 8 18Z"
      />
      <path
        d="M8 6C8 7.10457 7.10457 8 6 8C4.89543 8 4 7.10457 4 6C4 4.89543 4.89543 4 6 4C7.10457 4 8 4.89543 8 6Z"
      />
      <path
        d="M20 18C20 19.1046 19.1046 20 18 20C16.8954 20 16 19.1046 16 18C16 16.8954 16.8954 16 18 16C19.1046 16 20 16.8954 20 18Z"
      />
      <path
        d="M20 4L18 6M18 6L16 8M18 6L20 8M18 6L16 4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
