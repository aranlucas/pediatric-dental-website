export default function Paw({ className, ...rest }: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" className={className} {...rest}>
      <ellipse cx="9" cy="21" rx="4.6" ry="6.4" transform="rotate(-24 9 21)" />
      <ellipse cx="18.5" cy="11.5" rx="4.8" ry="7" transform="rotate(-8 18.5 11.5)" />
      <ellipse cx="29.5" cy="11.5" rx="4.8" ry="7" transform="rotate(8 29.5 11.5)" />
      <ellipse cx="39" cy="21" rx="4.6" ry="6.4" transform="rotate(24 39 21)" />
      <path d="M24 22c6.5 0 13.5 8 13.5 14.5 0 4.6-3.4 6.5-6.8 6.5-2.7 0-4.4-1.3-6.7-1.3S20 43 17.3 43c-3.4 0-6.8-1.9-6.8-6.5C10.5 30 17.5 22 24 22Z" />
    </svg>
  )
}
