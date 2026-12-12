# Arcana

Security knowledge base and technical field archive maintained by [@0xachlys](https://github.com/0xachlys).

## Structure

- **Writeups (`/writeups`)**: Attack path walkthroughs, lab investigations, and Hack The Box writeups (Low, Medium, Hard, Insane).
- **Field Notes (`/notes`)**: Focused reference notes on Linux internals, web security, networking, Active Directory, cloud IAM, detection rules, and tooling.
- **Research (`/research`)**: Vulnerability studies, protocol testing, and threat modeling.
- **About (`/about`)**: Overview of the archive, taxonomy, and publishing setup.

## Stack

- **Framework**: Next.js 16 (App Router, static HTML export)
- **UI**: React 19, Tailwind CSS v4, Lucide Icons
- **Content**: Keystatic (local Markdoc collections under `content/`)

## Local Development

```bash
# Install dependencies
npm install

# Build search index and start dev server
npm run dev

# Type-check
npm run typecheck

# Build search index and static export
npm run build
```
