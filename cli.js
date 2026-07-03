#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { encrypt, decrypt } = require('./lib/crypto');

function printUsage() {
  console.log(`
Usage:
  qbook encrypt <input-file> [output-file]
  qbook decrypt <input-file> [output-file]

Examples:
  qbook encrypt mydoc.md mydoc.qbook
  qbook decrypt mydoc.qbook mydoc_decoded.md

If output-file is omitted, the result is printed to stdout (for text).
`);
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || !['encrypt', 'decrypt'].includes(command)) {
    printUsage();
    process.exit(1);
  }

  const inputFile = args[1];
  const outputFile = args[2]; // optional

  if (!inputFile) {
    console.error('Error: missing input file.');
    printUsage();
    process.exit(1);
  }

  try {
    const inputBuffer = fs.readFileSync(inputFile);

    if (command === 'encrypt') {
      // Input should be text (UTF-8)
      const plaintext = inputBuffer.toString('utf-8');
      const encryptedBuffer = encrypt(plaintext);
      if (outputFile) {
        fs.writeFileSync(outputFile, encryptedBuffer);
        console.log(`Encrypted: ${inputFile} -> ${outputFile}`);
      } else {
        process.stdout.write(encryptedBuffer);
      }
    } else {
      // decrypt
      const decryptedText = decrypt(inputBuffer);
      if (outputFile) {
        fs.writeFileSync(outputFile, decryptedText, 'utf-8');
        console.log(`Decrypted: ${inputFile} -> ${outputFile}`);
      } else {
        process.stdout.write(decryptedText);
      }
    }
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

main();