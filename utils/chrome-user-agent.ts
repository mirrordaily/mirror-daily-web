// Chrome 核心瀏覽器：UA 含 Chrome/（Android Chrome、Samsung、Android in-app WebView 等），
// 以及 iOS 上的 Chrome（CriOS/）與 Edge（EdgiOS/）。這些瀏覽器不顯示手機廣告。
const CHROME_UA_PATTERN = /Chrome\/|CriOS\/|EdgiOS\//

export function isChromeUserAgent(userAgent: string) {
  return CHROME_UA_PATTERN.test(userAgent)
}
