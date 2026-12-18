function compareIgnoringSpaces(a, b) {
  return a.replaceAll(' ', '').localeCompare(b.replaceAll(' ', ''));
}

function sortStrings(strings) {
  return [...strings].sort(compareIgnoringSpaces);
}

module.exports = { sortStrings, compareIgnoringSpaces };
