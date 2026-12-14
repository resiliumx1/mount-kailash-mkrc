/** Thin-stroke line icons, drawn for this direction. All decorative unless given a title. */
type P = { size?: number; className?: string; stroke?: string; sw?: number };
const S = ({ size = 20, className, stroke = "currentColor", sw = 1.6, children }: P & { children: React.ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" className={className}>{children}</svg>
);

export const IArrow = (p: P) => <S {...p}><path d="M4 12h15M13 6l6 6-6 6" /></S>;
export const IArrowLeft = (p: P) => <S {...p}><path d="M20 12H5M11 6l-6 6 6 6" /></S>;
export const IArrowUpRight = (p: P) => <S {...p}><path d="M7 17L17 7M8 7h9v9" /></S>;
export const IChevron = (p: P) => <S {...p}><path d="M6 9l6 6 6-6" /></S>;
export const IChevronRight = (p: P) => <S {...p}><path d="M9 6l6 6-6 6" /></S>;
export const IChevronLeft = (p: P) => <S {...p}><path d="M15 6l-6 6 6 6" /></S>;
export const ISearch = (p: P) => <S {...p}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></S>;
export const IBag = (p: P) => <S {...p}><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6.5a3 3 0 016 0V8" /></S>;
export const IUser = (p: P) => <S {...p}><circle cx="12" cy="8.5" r="3.6" /><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4" /></S>;
export const IMenu = (p: P) => <S {...p}><path d="M4 8h16M4 16h16" /></S>;
export const IClose = (p: P) => <S {...p}><path d="M6 6l12 12M18 6L6 18" /></S>;
export const IPlus = (p: P) => <S {...p}><path d="M12 5v14M5 12h14" /></S>;
export const IMinus = (p: P) => <S {...p}><path d="M5 12h14" /></S>;
export const ICheck = (p: P) => <S {...p}><path d="M5 12.5l4.2 4.2L19 7" /></S>;
export const ILeaf = (p: P) => <S {...p}><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l7-7" /></S>;
export const IFlame = (p: P) => <S {...p}><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.6 2.8-5.4 3.6-8.8 2.4 1.5 3 3.6 2.9 5.2 1-.6 1.8-1.8 2-3.2 2 1.7 4.5 4 4.5 6.9 0 3.5-2.6 6.1-6.5 6.1z" /></S>;
export const IClock = (p: P) => <S {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></S>;
export const IVideo = (p: P) => <S {...p}><rect x="3" y="6.5" width="12.5" height="11" rx="2.5" /><path d="M15.5 10.5l5-3v9l-5-3" /></S>;
export const IPin = (p: P) => <S {...p}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></S>;
export const ITruck = (p: P) => <S {...p}><path d="M3 7h12v10H3zM15 10h4l2 3v4h-6" /><circle cx="7" cy="18" r="1.6" /><circle cx="18" cy="18" r="1.6" /></S>;
export const IShield = (p: P) => <S {...p}><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" /><path d="M9 12l2 2 4-4" /></S>;
export const ILock = (p: P) => <S {...p}><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5" /></S>;
export const IPlay = (p: P) => <S {...p}><path d="M8 5.5l11 6.5-11 6.5z" /></S>;
export const IMail = (p: P) => <S {...p}><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M4 7l8 6 8-6" /></S>;
export const IPhone = (p: P) => <S {...p}><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 006 6l1.5-2 4 1.5v3a2 2 0 01-2 2C10 19.5 4.5 14 4.5 5.5a2 2 0 012-2z" /></S>;
export const ICalendar = (p: P) => <S {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></S>;
export const ITrash = (p: P) => <S {...p}><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13" /></S>;
export const IScale = (p: P) => <S {...p}><path d="M12 4v16M6 20h12M5 8h14M5 8l-2.5 6a3 3 0 005 0zM19 8l-2.5 6a3 3 0 005 0z" /></S>;
export const ISpark = (p: P) => <S {...p}><path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" /></S>;
export const IGlobe = (p: P) => <S {...p}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.6 2.6 3.5 5.4 3.5 8.5s-.9 5.9-3.5 8.5c-2.6-2.6-3.5-5.4-3.5-8.5s.9-5.9 3.5-8.5z" /></S>;
export const IStar = ({ filled, size = 16 }: { filled?: boolean; size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#E8A36B" : "none"} stroke="#E8A36B" strokeWidth={1.4}><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z" /></svg>
);
export const IWhatsApp = ({ size = 22, className }: { size?: number; className?: string }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor"><path d="M12 2.5a9.4 9.4 0 00-8.1 14.2L2.6 21.5l4.9-1.3A9.4 9.4 0 1012 2.5zm0 17.1c-1.5 0-3-.4-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3a7.7 7.7 0 1114.5-3.9A7.7 7.7 0 0112 19.6zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a6.3 6.3 0 01-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 00-.7.3 2.8 2.8 0 00-.9 2.1 4.9 4.9 0 001 2.6 11.2 11.2 0 004.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 001.7-1.2 2.1 2.1 0 00.1-1.2c0-.1-.2-.2-.4-.3z" /></svg>
);
export const IInstagram = ({ size = 20 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" /></svg>
);
export const IYouTube = ({ size = 20 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.2l5 2.8-5 2.8z" fill="currentColor" /></svg>
);
