const { loadData } = require('./modules/loadData');
const { compareIgnoringSpaces } = require('./modules/sortStrings');
const { createDir, writeFile, updateFile } = require('./modules/fileSystem');

async function main() {
  const users = loadData(process.env.USERS_URL || 'https://jsonplaceholder.typicode.com/users');
  console.log('isLoading:', users.isLoading);
  await users.promise;
  console.log('isLoading:', users.isLoading);

  if (users.error) {
    console.log('Ошибка:', users.error.message);
    return;
  }

  const sorted = [...users.data].sort((a, b) => compareIgnoringSpaces(a.name, b.name));

  createDir('users');
  updateFile('users/names.txt', '');
  updateFile('users/emails.txt', '');

  for (const user of sorted) {
    writeFile('users/names.txt', user.name + '\n');
    writeFile('users/emails.txt', user.email + '\n');
  }
  console.log('Готово: users/names.txt и users/emails.txt');
}

main();
