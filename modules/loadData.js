// Загрузка данных. Возвращает объект {data, isLoading, error}.
// Объект возвращается сразу (isLoading: true) и обновляется, когда запрос завершится.
// Свойство promise нужно, чтобы дождаться окончания загрузки через await.
function loadData(url) {
  const result = { data: [], isLoading: true, error: null, promise: null };

  result.promise = fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Ошибка запроса: ' + response.status);
      }
      return response.json();
    })
    .then((json) => {
      result.data = json;
    })
    .catch((error) => {
      result.error = error;
    })
    .finally(() => {
      result.isLoading = false;
    });

  return result;
}

module.exports = { loadData };
