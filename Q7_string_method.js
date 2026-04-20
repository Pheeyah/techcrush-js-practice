function formatName(firstName, lastName) {
  let first = firstName.trim()
  let last = lastName.trim()

  let formattedLast = last.toUpperCase()

  let formattedFirst =
    first.charAt(0).toUpperCase() + first.slice(1).toLowerCase()
  return formattedLast + ", " + formattedFirst
}

console.log(formatName("  Rofiat  ", "  Tiamiyu  "))