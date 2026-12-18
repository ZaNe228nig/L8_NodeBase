// Сравнение двух строк без учёта пробелов
function compareIgnoringSpaces(a, b) {
  return a.replaceAll(' ', '').localeCompare(b.replaceAll(' ', ''));
}

// Сортировка массива строк без учёта пробелов (исходный массив не меняется)
function sortStrings(strings) {
  return [...strings].sort(compareIgnoringSpaces);
}

module.exports = { sortStrings, compareIgnoringSpaces };
