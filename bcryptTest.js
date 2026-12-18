const bcrypt = require('bcryptjs');

async function hashPasswords() {
  const passwords = [];
  for (let i = 1; i <= 13; i++) {
    passwords.push('password' + i);
  }

  const tasks = passwords.map(async (password) => {
    const start = Date.now();
    await bcrypt.hash(password, 10);
    const time = Date.now() - start;
    console.log('Пароль', password, 'зашифрован за', time, 'мс');
  });

  await Promise.all(tasks);
}

module.exports = { hashPasswords };

/*
ВЫВОД ПО ЛОГУ:
Все 13 хеширований запускаются одновременно, но Node.js выполняет JavaScript
в одном потоке, а bcryptjs написан на чистом JS (не в пуле потоков libuv).
Event Loop по очереди выполняет кусочки каждой задачи, поэтому все пароли
"идут параллельно" и заканчиваются почти одновременно, ближе к концу общего времени.
Из-за этого время у каждого пароля получается большим и примерно одинаковым
(разница всего в несколько мс), хотя один хеш выполнялся бы намного быстрее.
Общее время ≈ сумма времён всех 13 хешей.
У меня все 13 паролей зашифрованы за 1337–1404 мс в разных запусках
(общее время ≈ 1,6–1,8 с).
*/