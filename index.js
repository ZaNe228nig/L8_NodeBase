const dotenv = require('dotenv');

const mode = process.argv[2];

dotenv.config({ path: '.env.' + mode });
dotenv.config();

const { showOsInfoByAccess, isFreeMemoryMoreThan4Gb } = require('./os');
const { showMode } = require('./modeInfo');
const { hashPasswords } = require('./bcryptTest');

console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.NUMBER);

showMode();

console.log('Свободной памяти больше 4 ГБ:', isFreeMemoryMoreThan4Gb());
showOsInfoByAccess();

hashPasswords();
