const adBlockFragments = [
  "ad",
  "adchoice",
  "advert",
  "affiliate",
  "affil",
  "banner",
  "billboard",
  "campaign",
  "click",
  "commercial",
  "coupon",
  "dfp",
  "cookie",
  "consent",
  "doubleclick",
  "gpt",
  "headerbidding",
  "impression",
  "leaderboard",
  "marketing",
  "monetiz",
  "native",
  "offer",
  "outbrain",
  "partner",
  "pixel",
  "placement",
  "popup",
  "popunder",
  "prebid",
  "promo",
  "recommend",
  "reklam",
  "retarget",
  "sponsor",
  "taboola",
  "targeting",
  "teaser",
  "vast",
  "vpaid",
  "webpush",
  "zone",
  "analytics",
  "beacon",
  "gdpr",
  "metric",
  "newsletter",
  "subscribe",
  "telemetry",
  "tracking",
  "tracker",
  "utm",
  "yandex",
]

const isAdBlockSensitiveName = (key: string) => {
  const normalizedKey = key.toLowerCase()
  return adBlockFragments.some((fragment) => normalizedKey.includes(fragment))
}

const classGenerator = () => {
  // All characters are one byte in UTF-8 and valid after the `--` prefix of a
  // CSS custom property. Other punctuation requires escaping or is invalid.
  const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-"
  let currentLength = 1
  const usedKeys = new Set<string>()
  const rejectedKeys = new Set<string>()

  return () => {
    while (true) {
      if (usedKeys.size + rejectedKeys.size === Math.pow(characters.length, currentLength)) {
        currentLength++
        usedKeys.clear()
        rejectedKeys.clear()
      }

      let key = ""
      while (true) {
        for (let i = 0; i < currentLength; i++) {
          const randomIndex = Math.floor(Math.random() * characters.length)
          key += characters[randomIndex]
        }

        if (isAdBlockSensitiveName(key)) {
          rejectedKeys.add(key)
          key = ""
          continue
        }

        if (!usedKeys.has(key)) {
          usedKeys.add(key)
          return key
        }

        key = ""
      }
    }
  }
}

export default classGenerator
