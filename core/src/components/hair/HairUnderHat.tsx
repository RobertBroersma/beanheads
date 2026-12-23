import React from 'react'

// Under a hat, tall hair keeps only what the hat leaves showing: everything
// above the hairline is the hat's. Like BunHair dropping its bun under a hat.
const HAIRLINE = 'M0,300 H1000 V990 H0 Z'

export const HairUnderHat = ({
  hasHat = false,
  children,
}: {
  hasHat?: boolean
  children: React.ReactNode
}) =>
  hasHat ? (
    <>
      <clipPath id="hair-under-hat">
        <path d={HAIRLINE} />
      </clipPath>
      <g clipPath="url(#hair-under-hat)">{children}</g>
    </>
  ) : (
    <>{children}</>
  )
