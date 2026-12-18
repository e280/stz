
export const seconds = (n: number) => (n * 1000)
export const minutes = (n: number) => (n * seconds(60))
export const hours = (n: number) => (n * minutes(60))
export const days = (n: number) => (n * hours(24))

export const secondsAgo = (n: number) => (Date.now() - seconds(n))
export const minutesAgo = (n: number) => (Date.now() - minutes(n))
export const hoursAgo = (n: number) => (Date.now() - hours(n))
export const daysAgo = (n: number) => (Date.now() - days(n))

export const secondsAhead = (n: number) => (Date.now() + seconds(n))
export const minutesAhead = (n: number) => (Date.now() + minutes(n))
export const hoursAhead = (n: number) => (Date.now() + hours(n))
export const daysAhead = (n: number) => (Date.now() + days(n))

/** @deprecated use {@link secondsAgo} instead */
export const pastSeconds = secondsAgo

/** @deprecated use {@link minutesAgo} instead */
export const pastMinutes = minutesAgo

/** @deprecated use {@link hoursAgo} instead */
export const pastHours = hoursAgo

/** @deprecated use {@link daysAgo} instead */
export const pastDays = daysAgo

/** @deprecated use {@link secondsAhead} instead */
export const futureSeconds = secondsAhead

/** @deprecated use {@link minutesAhead} instead */
export const futureMinutes = minutesAhead

/** @deprecated use {@link hoursAhead} instead */
export const futureHours = hoursAhead

/** @deprecated use {@link daysAhead} instead */
export const futureDays = daysAhead

