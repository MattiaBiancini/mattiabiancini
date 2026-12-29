import { IconType } from "react-icons";

import {
  HiChevronUp,
  HiChevronDown,
  HiChevronRight,
  HiChevronLeft,
  HiArrowUpRight,
  HiOutlineArrowPath,
  HiCheck,
  HiMiniQuestionMarkCircle,
  HiMiniXMark,
  HiOutlineLink,
  HiExclamationTriangle,
  HiInformationCircle,
  HiExclamationCircle,
  HiCheckCircle,
  HiMiniGlobeAsiaAustralia,
  HiArrowTopRightOnSquare,
  HiOutlineEnvelope,
  HiCalendarDays,
  HiClipboard,
  HiArrowRight,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiMoon,
  HiSun,
  HiOutlineDocument,
  HiOutlineBriefcase,
  HiOutlineChatBubbleOvalLeft,
  HiOutlinePhone,
} from "react-icons/hi2";

import {
  PiHouseDuotone,
  PiUserCircleDuotone,
  PiGridFourDuotone,
  PiBookBookmarkDuotone,
  PiImageDuotone,
} from "react-icons/pi";

import { FaDiscord, FaGithub, FaGitlab, FaLinkedin, FaXTwitter } from "react-icons/fa6";

import { IoWaterOutline } from "react-icons/io5";

import { 
  DiJava,
  DiPython,
  DiMysql,
  DiAndroid,
  DiDocker,
  DiJsBadge,
} from "react-icons/di";

const ClaudeIcon: IconType = ({ size = 24, color, ...rest }) => (
  <svg
    {...rest}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      stroke={color ?? "currentColor"}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2 12c0 5.523 4.477 10 10 10s10-4.477 10-10-4.477-10-10-10S2 6.477 2 12Z"
    />
    <circle cx="12" cy="12" r="3" fill={color ?? "currentColor"} />
    <path
      stroke={color ?? "currentColor"}
      strokeWidth={2}
      strokeLinecap="round"
      d="M12 6l2.5 2.5M12 6l-2.5 2.5"
    />
  </svg>
);

export const iconLibrary: Record<string, IconType> = {
  chevronUp: HiChevronUp,
  chevronDown: HiChevronDown,
  chevronRight: HiChevronRight,
  chevronLeft: HiChevronLeft,
  refresh: HiOutlineArrowPath,
  arrowUpRight: HiArrowUpRight,
  check: HiCheck,
  arrowRight: HiArrowRight,
  helpCircle: HiMiniQuestionMarkCircle,
  infoCircle: HiInformationCircle,
  warningTriangle: HiExclamationTriangle,
  errorCircle: HiExclamationCircle,
  checkCircle: HiCheckCircle,
  email: HiOutlineEnvelope,
  globe: HiMiniGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  close: HiMiniXMark,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  clipboard: HiClipboard,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  moon: HiMoon,
  sun: HiSun,
  document: HiOutlineDocument,
  project: HiOutlineBriefcase,
  contact: HiOutlineChatBubbleOvalLeft,
  water: IoWaterOutline,
  java: DiJava,
  python: DiPython,
  mysql: DiMysql,
  android: DiAndroid,
  docker: DiDocker,
  javascript: DiJsBadge,
  claude: ClaudeIcon,
  gitlab: FaGitlab,
  phone: HiOutlinePhone,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;