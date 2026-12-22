'use client'

import { useEffect, useState } from 'react'
import FullScreenAd from './full-screen-ad'
import { NonDesktopGptAd } from './non-desktop-gpt-ad'
import { isChromeUserAgent } from '@/utils/chrome-user-agent'

export default function IncoverWaterfall() {
  // null：尚未在瀏覽器端判斷 UA，此時不請求任何 incover 廣告
  const [isChrome, setIsChrome] = useState<boolean | null>(null)
  const [showFallback, setShowFallback] = useState(false)

  useEffect(() => {
    setIsChrome(isChromeUserAgent(window.navigator.userAgent))
  }, [])

  if (isChrome === null) return null

  // Chrome 核心瀏覽器：整個跳過 incover，直接請求 incover_AD2
  // 非 Chrome：先請求 incover，無填充時才 fallback 到 incover_AD2
  const shouldShowFallback = isChrome || showFallback

  return (
    <>
      {!isChrome && (
        <FullScreenAd
          slotKey="homepage_mw"
          onEmpty={() => setShowFallback(true)}
        />
      )}
      {shouldShowFallback && (
        <NonDesktopGptAd
          mode="normal"
          slotKey="mirrordaily_home_MW_1x1_incover_AD2"
          customClasses="!w-px !min-h-px overflow-visible"
        />
      )}
    </>
  )
}
