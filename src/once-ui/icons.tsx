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

import { SiClaude } from "react-icons/si";

import { 
  DiJava,
  DiPython,
  DiMysql,
  DiAndroid,
  DiDocker,
  DiJsBadge,
} from "react-icons/di";

import { GenIcon } from "react-icons";

export const SmalltalkIcon = GenIcon({
  tag: "svg",
  attr: { viewBox: "0 0 24 24" },
  child: [
    { tag: "path", attr: { d: "M3 2h12a2 2 0 0 1 2 2v5h-6a3 3 0 0 0-3 3v2H7l-4 3v-3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" }, child: [] },
    { tag: "path", attr: { d: "M11 10h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z" }, child: [] },
  ],
});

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
  claude: SiClaude,
  smalltalk: SmalltalkIcon,
  gitlab: FaGitlab,
  phone: HiOutlinePhone,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;