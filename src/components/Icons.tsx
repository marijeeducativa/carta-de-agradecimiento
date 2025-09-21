import React from 'react';

type IconProps = {
  className?: string;
};

export const LockClosedIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
  </svg>
);

export const LockOpenIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5V6.75a4.5 4.5 0 0 1 9 0v3.75" />
  </svg>
);

export const Cog6ToothIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-.962a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288.001a8.977 8.977 0 0 1-2.592-.516c-.527-.263-1.03-.684-1.488-1.144m3.288-.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288.001a8.977 8.977 0 0 1-2.592.516c-.527-.263-1.03-.684-1.488-1.144m-1.488 11.056c.09.542.56 1.007 1.11.962a8.977 8.977 0 0 1 2.592-.516c.527-.263 1.03-.684 1.488-1.144m-3.288-.001a8.977 8.977 0 0 1 2.592-.516c.527.263 1.03.684 1.488-1.144m-3.288-.001a8.977 8.977 0 0 1-2.592.516c-.527.263-1.03.684-1.488 1.144m3.288-.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488-1.144m-3.288-.001a8.977 8.977 0 0 1-2.592.516c-.527.263-1.03.684-1.488-1.144m-12.288-6.112c.09-.542.56-1.007 1.11-.962a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288.001a8.977 8.977 0 0 1-2.592-.516c-.527-.263-1.03-.684-1.488-1.144m3.288-.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288.001a8.977 8.977 0 0 1-2.592.516c-.527.263-1.03.684-1.488-1.144m12.288 6.112a8.977 8.977 0 0 1 2.592-.516c.527-.263 1.03-.684 1.488-1.144m-3.288-.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488-1.144m-3.288-.001a8.977 8.977 0 0 1-2.592.516c-.527.263-1.03.684-1.488 1.144m3.288-.001a8.977 8.977 0 0 1 2.592.516c.527.263 1.03.684 1.488 1.144m-3.288-.001a8.977 8.977 0 0 1-2.592.516c-.527.263-1.03.684-1.488-1.144M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

export const ArrowUturnLeftIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
    </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
);
  
export const XMarkIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" />
    </svg>
);

export const ClipboardDocumentListIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 5.25 6h.008a2.25 2.25 0 0 1 2.242 2.135 48.422 48.422 0 0 1-.581 2.148.5.5 0 0 1-.497.365 2.25 2.25 0 0 1-2.25-2.25V6.834c0-.66.26-1.265.732-1.702" />
    </svg>
);

export const LightBulbIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.311a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m1.5-1.5a.375.375 0 0 1 .375.375V18a.375.375 0 0 1-.375.375h-1.5a.375.375 0 0 1-.375-.375v-1.125c0-.207.168-.375.375-.375h1.5Zm-2.25 0a.375.375 0 0 0-.375.375v1.125c0 .207.168.375.375.375H9.75a.375.375 0 0 0 .375-.375V15c0-.207-.168-.375-.375-.375H7.5Zm-1.5 3a.375.375 0 0 0-.375.375v1.125c0 .207.168.375.375.375h1.5a.375.375 0 0 0 .375-.375v-1.125a.375.375 0 0 0-.375-.375h-1.5Z" />
    </svg>
);
