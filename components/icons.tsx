import type { SVGProps } from "react";

import type { IconName } from "@/lib/site-data";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </BaseIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </BaseIcon>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m15 18-6-6 6-6" />
    </BaseIcon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m9 18 6-6-6-6" />
    </BaseIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </BaseIcon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19 19.5 19.5 0 0 1 5 12.8 19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.2a2 2 0 0 1-.6 1.8l-2 2a16 16 0 0 0 6.1 6.1l2-2a2 2 0 0 1 1.8-.6l3.2.5A2 2 0 0 1 22 16.9Z" />
    </BaseIcon>
  );
}

export function MessageIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.3-5A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8 10.5h8" />
      <path d="M8 14h5.5" />
    </BaseIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Z" />
      <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
    </BaseIcon>
  );
}

export function SparklesIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
      <path d="m5 16 .8 2.2L8 19l-2.2.8L5 22l-.8-2.2L2 19l2.2-.8L5 16Z" />
      <path d="m19 13 .9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4Z" />
    </BaseIcon>
  );
}

export function DropletIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3.5S6 10 6 14a6 6 0 0 0 12 0c0-4-6-10.5-6-10.5Z" />
      <path d="M9.5 15.5a2.5 2.5 0 0 0 5 0" />
    </BaseIcon>
  );
}

export function IronIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 15h16" />
      <path d="M6 15V9.5A3.5 3.5 0 0 1 9.5 6H13a7 7 0 0 1 7 7v2" />
      <path d="M6 15a3 3 0 0 0 3 3h9" />
      <path d="M9 10h4" />
    </BaseIcon>
  );
}

export function ShirtIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m9 4 3 2 3-2 4 3-2 4v9H7v-9L5 7l4-3Z" />
      <path d="M10 7.5h4" />
    </BaseIcon>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3 5 6v5c0 5 3.1 8.8 7 10 3.9-1.2 7-5 7-10V6l-7-3Z" />
      <path d="m9.5 12 1.8 1.8 3.2-3.6" />
    </BaseIcon>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 11h16v7" />
      <path d="M4 18v-8" />
      <path d="M7 11V8h4a3 3 0 0 1 3 3" />
      <path d="M14 11V9h3a3 3 0 0 1 3 3" />
    </BaseIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </BaseIcon>
  );
}

export function CommunityIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <circle cx="9.5" cy="8" r="3" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
      <path d="M16.5 5.1a3 3 0 0 1 0 5.8" />
    </BaseIcon>
  );
}

export function HangerIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 6a2 2 0 1 0-2-2" />
      <path d="m10 4 2 2" />
      <path d="m12 6 7 6a2.5 2.5 0 0 1-1.8 4.3H6.8A2.5 2.5 0 0 1 5 12l5-4" />
    </BaseIcon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m5 12 4.2 4.2L19 6.5" />
    </BaseIcon>
  );
}

export function FeatureIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  switch (name) {
    case "droplet":
      return <DropletIcon className={className} />;
    case "iron":
      return <IronIcon className={className} />;
    case "shirt":
      return <ShirtIcon className={className} />;
    case "shield":
      return <ShieldIcon className={className} />;
    case "bed":
      return <BedIcon className={className} />;
    case "clock":
      return <ClockIcon className={className} />;
    case "community":
      return <CommunityIcon className={className} />;
    case "hanger":
      return <HangerIcon className={className} />;
    case "check":
      return <CheckIcon className={className} />;
    case "phone":
      return <PhoneIcon className={className} />;
    case "message":
      return <MessageIcon className={className} />;
    case "map":
      return <MapPinIcon className={className} />;
    case "sparkles":
    default:
      return <SparklesIcon className={className} />;
  }
}
