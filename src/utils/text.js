// "Impresión DTF" -> "impresión DTF", but keeps acronyms: "DTF por metro" stays as is.
export const lowerFirst = (s) => (/^\p{Lu}\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
