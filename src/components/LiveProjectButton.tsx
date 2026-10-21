interface LiveProjectButtonProps {
  className?: string;
  href: string;
}

export default function LiveProjectButton({
  className = '',
  href,
}: LiveProjectButtonProps) {
  const handleClick = () => {
    console.log('Live Project clicked:', href);
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`
        relative z-50
        inline-flex cursor-pointer
        items-center justify-center
        rounded-full
        border-2 border-[#D7E2EA]
        px-8 py-3
        text-sm sm:px-10 sm:py-3.5 sm:text-base
        font-medium uppercase tracking-widest
        text-[#D7E2EA]
        transition-colors duration-200
        hover:bg-[#D7E2EA]/10
        whitespace-nowrap
        pointer-events-auto
        ${className}
      `}
    >
      Live Project
    </a>
  );
}