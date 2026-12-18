const os = require('os');

const BYTES_IN_GB = 1024 * 1024 * 1024;

function showOsInfo() {
  console.log('Платформа:', os.platform());
  console.log('Свободная память (байт):', os.freemem());
  console.log('Главная директория:', os.homedir());
  console.log('Имя компьютера:', os.hostname());
  console.log('Сетевые интерфейсы:', os.networkInterfaces());
}

function isFreeMemoryMoreThan4Gb() {
  return os.freemem() > 4 * BYTES_IN_GB;
}

function showOsInfoByAccess() {
  if (process.env.ACCESS_MODE === 'admin') {
    showOsInfo();
  } else {
    console.log('Доступ запрещён: режим', process.env.ACCESS_MODE);
  }
}

module.exports = { showOsInfo, isFreeMemoryMoreThan4Gb, showOsInfoByAccess };
