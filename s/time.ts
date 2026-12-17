
export const seconds = (n: number) => (n * 1000)
export const minutes = (n: number) => (n * seconds(60))
export const hours = (n: number) => (n * minutes(60))
export const days = (n: number) => (n * hours(24))

export const pastSeconds = (n: number) => (Date.now() - seconds(n))
export const pastMinutes = (n: number) => (Date.now() - minutes(n))
export const pastHours = (n: number) => (Date.now() - hours(n))
export const pastDays = (n: number) => (Date.now() - days(n))

export const futureSeconds = (n: number) => (Date.now() + seconds(n))
export const futureMinutes = (n: number) => (Date.now() + minutes(n))
export const futureHours = (n: number) => (Date.now() + hours(n))
export const futureDays = (n: number) => (Date.now() + days(n))

