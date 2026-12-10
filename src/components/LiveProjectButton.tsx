type LiveProjectButtonProps = {
  label: string;
  href?: string;
};

/**
 * Ghost pill. Renders a link when a project has a real destination, and a
 * plain status pill otherwise  -  no dead buttons.
 */
export default function LiveProjectButton({
  label,
  href,
}: LiveProjectButtonProps) {
  const className =
    'inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base';

  if (href) {
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  }

  return <span className={className}>{label}</span>;
}
