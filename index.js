const dotenv = require('dotenv');

// Режим приходит аргументом из package.json: development | production | domain
const mode = process.argv[2];

// Загружаем файл режима (.env.development / .env.production / .env.domain) и общий .env
dotenv.config({ path: '.env.' + mode });
dotenv.config();

const { showOsInfoByAccess, isFreeMemoryMoreThan4Gb } = require('./os');
const { showMode } = require('./modeInfo');
const { hashPasswords } = require('./bcryptTest');

// Первые шаги: вывод данных из .env через process
console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.NUMBER);

showMode();

// Операционная система
console.log('Свободной памяти больше 4 ГБ:', isFreeMemoryMoreThan4Gb());
showOsInfoByAccess();

// bcrypt
hashPasswords();
