import * as React from "react"

export function FlightsIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M3.5 14.25 11 11l-2-7 2.5-1 3.5 6 5-2 1.5 2.6-5.5 2.4-.5 7.6L12 17l-4.5 2.6.5-7.6-4.5 1.9z" />
      <path d="M12 17v4" />
    </svg>
  )
}

export function HotelsIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M4 20V8.5A2.5 2.5 0 0 1 6.5 6h5A2.5 2.5 0 0 1 14 8.5V20" />
      <path d="M4 12h16" />
      <path d="M18 20V9.5A2.5 2.5 0 0 0 15.5 7H14" />
      <path d="M2 20h20" />
      <path d="M9 20v-5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V20" />
      <path d="M8 9.5h.01" />
      <path d="M12 9.5h.01" />
      <path d="M16 9.5h.01" />
    </svg>
  )
}

export function UmrahIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M4 9 12 4l8 5v7l-8 5-8-5z" />
      <path d="m8 11 4 2 4-2" />
      <path d="M8 15.5 12 18l4-2.5" />
    </svg>
  )
}

export function PackagesIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21 3.5 16.5z" />
      <path d="m12 21 .03-9" />
      <path d="M12 12 3.5 7.5" />
      <path d="m12 12 8.5-4.5" />
      <path d="m7.5 5 9 4.5" />
    </svg>
  )
}
