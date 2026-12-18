const fs = require('fs');
const path = require('path');

const SERVICE_NAMES = ['node_modules', '.git', '.gitignore', 'package.json', 'package-lock.json'];

function isService(name) {
  return SERVICE_NAMES.includes(name) || name.startsWith('.env');
}


function writeFile(filePath, text) {
  fs.appendFileSync(filePath, text);
}

function readFile(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function updateFile(filePath, text) {
  fs.writeFileSync(filePath, text);
}

function clearFile(filePath) {
  fs.writeFileSync(filePath, '');
}

function removeNoise(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const digits = '0123456789';
  let result = '';
  for (const char of text) {
    if (!digits.includes(char)) {
      result += char;
    }
  }
  fs.writeFileSync(filePath, result.toLowerCase());
}

function copyFile(fromPath, toPath) {
  fs.copyFileSync(fromPath, toPath);
}

function createDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function removeDir(dirPath) {
  fs.rmSync(dirPath, { recursive: true, force: true });
}

function getAllFiles(dirPath = process.cwd()) {
  let files = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (isService(entry.name)) {
      continue;
    }
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(getAllFiles(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

function removeAll(dirPath = process.cwd()) {
  for (const entry of fs.readdirSync(dirPath)) {
    if (!isService(entry)) {
      fs.rmSync(path.join(dirPath, entry), { recursive: true, force: true });
    }
  }
}


async function writeFileAsync(filePath, text) {
  await fs.promises.appendFile(filePath, text);
}

async function readFileAsync(filePath) {
  return await fs.promises.readFile(filePath, 'utf8');
}

async function updateFileAsync(filePath, text) {
  await fs.promises.writeFile(filePath, text);
}

async function clearFileAsync(filePath) {
  await fs.promises.writeFile(filePath, '');
}

async function removeNoiseAsync(filePath) {
  const text = await fs.promises.readFile(filePath, 'utf8');
  const digits = '0123456789';
  let result = '';
  for (const char of text) {
    if (!digits.includes(char)) {
      result += char;
    }
  }
  await fs.promises.writeFile(filePath, result.toLowerCase());
}

async function copyFileAsync(fromPath, toPath) {
  await fs.promises.copyFile(fromPath, toPath);
}

async function createDirAsync(dirPath) {
  await fs.promises.mkdir(dirPath, { recursive: true });
}

async function removeDirAsync(dirPath) {
  await fs.promises.rm(dirPath, { recursive: true, force: true });
}

async function getAllFilesAsync(dirPath = process.cwd()) {
  let files = [];
  const entries = await fs.promises.readdir(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (isService(entry.name)) {
      continue;
    }
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(await getAllFilesAsync(fullPath));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

async function removeAllAsync(dirPath = process.cwd()) {
  const entries = await fs.promises.readdir(dirPath);
  for (const entry of entries) {
    if (!isService(entry)) {
      await fs.promises.rm(path.join(dirPath, entry), { recursive: true, force: true });
    }
  }
}

module.exports = {
  writeFile, readFile, updateFile, clearFile, removeNoise,
  copyFile, createDir, removeDir, getAllFiles, removeAll,
  writeFileAsync, readFileAsync, updateFileAsync, clearFileAsync, removeNoiseAsync,
  copyFileAsync, createDirAsync, removeDirAsync, getAllFilesAsync, removeAllAsync,
};
