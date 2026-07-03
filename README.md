# qbook-tool

CLI tool to encrypt/decrypt `.qbook` files used by the Socratopia application.

## Installation

```bash

git clone <this-repo>

cd qbook-tool

pnpm install   # (no external dependencies needed)

npm link      # makes qbook available globally

Or run directly with `node cli.js`.

```

## Usage

### Encrypt a markdown file into .qbook format

```bash

qbook encrypt document.md document.qbook

```
### Decrypt a .qbook file back to markdown

```bash

qbook decrypt document.qbook document_decoded.md

```

If you omit the output file, the result will be written to stdout:

```bash

qbook decrypt document.qbook > restored.md

```
## Notes

- The encryption uses AES-256-CBC with a hardcoded password and salt derived from the Socratopia application. This is **not secure** for production use; it's meant only for interoperability with existing `.qbook` files.
- Only works with Node.js v12+ (uses `crypto.pbkdf2Sync`).

## License

MIT