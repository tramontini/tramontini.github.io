/** Match English language tags, including regional variants. */
export const isEnglish = lang => /^en(-|$)/i.test(lang || '')
