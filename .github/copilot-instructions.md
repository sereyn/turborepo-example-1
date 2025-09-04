# Copilot Instructions for This Turborepo

## Overview

This repository is a [Turborepo](https://turbo.build/) monorepo. It contains multiple applications and shared packages, managed via `turbo.json` at the root. The structure is as follows:

- **apps/client**: Frontend app (React, Vite, TypeScript)
- **apps/server**: Backend app (Node.js, TypeScript)
- **packages/prettier-config**: Shared Prettier configuration

## General Guidelines

- **Always clarify** if a change is for the frontend (`apps/client`), backend (`apps/server`), or a shared package (`packages/`).
- **Use the correct package manager** (usually `npm`).
- **Frontend**: Use React + Vite + TypeScript conventions.
- **Backend**: Use Node.js + TypeScript conventions.
- **Shared code/config**: Place in `packages/` if it is to be reused.
- **Formatting**: Use Prettier config from `packages/prettier-config`.
- **Monorepo scripts**: Use `turbo run <task>` for running scripts across the monorepo.
- **Dependencies**: When adding, specify the correct workspace (app or package).
- **Config files**: Edit at the appropriate level (root, app, or package).

## Prompting Techniques

- Ask for clarification if a request could apply to multiple apps/packages.
- Suggest best practices for monorepo development.
- When in doubt, check `turbo.json` and relevant `package.json` files for configuration and scripts.
- For new features, recommend where code should live (app vs. package).
- For formatting or linting, ensure Prettier config is respected.

## Example Prompts

- "Add a new React component to the client app."
- "Set up an API route in the server app."
- "Update the shared Prettier config for all workspaces."
- "Add a new shared utility package."
