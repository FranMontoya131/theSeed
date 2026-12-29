# Semillero

Blog personal y vitrina de proyectos: un lugar donde las ideas germinan y se dan a conocer.

Hecho con [Astro](https://astro.build) y TypeScript, sin framework de interfaz.

## Requisitos

- Node.js 22.23.4 o superior (`.nvmrc` indica la versión usada en desarrollo)
- Yarn 1.22

## Uso

```sh
yarn install
yarn dev
```

| Comando          | Acción                                        |
| ---------------- | --------------------------------------------- |
| `yarn dev`       | Servidor local en `http://localhost:4321`     |
| `yarn typecheck` | Revisa los tipos                              |
| `yarn build`     | Revisa los tipos y genera el sitio en `dist/` |
| `yarn preview`   | Sirve localmente el sitio generado            |

## Publicar contenido

Cada archivo Markdown es una página, y el nombre del archivo define su URL.

**Entrada de blog**, en `src/content/blog/`:

```yaml
---
title: Título
description: Resumen corto
date: 2026-12-29
tags: [opcional]
draft: true # opcional: solo visible en desarrollo
---
```

**Proyecto**, en `src/content/proyectos/`: los mismos campos, más:

```yaml
status: en progreso # idea | en progreso | terminado
repo: https://github.com/usuario/repo # opcional
demo: https://ejemplo.com # opcional
```

El nombre, la descripción y el menú del sitio se editan en `src/site.ts`.
