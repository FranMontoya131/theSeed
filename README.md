<div align="center">

<img src="public/favicon.svg" width="96" alt="Logo de Javier Montoya" />

# 👋 Hola, soy Javi

### Construyo productos web, y aquí cuento cómo.

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Cloudflare](https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

[🐙 GitHub](https://github.com/FranMontoya131)

</div>

## 🎯 Propósito

Este es el código de mi sitio personal, una landing page hecha con Astro. Aquí documento mis proyectos: qué problema resuelven, cómo los construí y qué aprendí.

El código es abierto para que veas cómo trabajo, no solo el resultado final.

## 🧭 Qué encontrarás

- 🛠️ **Proyectos:** el problema, las decisiones y el resultado
- ✍️ **Blog:** lo que aprendo, incluidos los errores (desactivado por ahora; se activa con `BLOG_ENABLED` en `src/site.ts`)
- 📄 **CV:** en web y en PDF
- 🔗 **Contacto:** LinkedIn y redes

## 📏 Las reglas de este sitio

- ⚡ 95 o más en Lighthouse
- ♿ Accesible desde el primer día
- 🪶 JavaScript solo donde aporta algo

## 🗺️ Roadmap

- [ ] Primer deploy en Cloudflare
- [ ] Dominio propio
- [ ] Diseño base y modo oscuro
- [ ] Sección de proyectos
- [ ] Blog
- [ ] CV descargable
- [ ] Primer proyecto y primer artículo

## 🚀 Correrlo en local

```bash
npx yarn@1.22.22 install
npx yarn@1.22.22 dev
```

Abre `http://localhost:4321` en tu navegador.

## 🔎 SEO y vista previa al compartir

Escribe la URL pública en `SITE.url` (`src/site.ts`). Con ella, cada compilación genera las URLs canónicas, el sitemap, los datos estructurados y una imagen de 1200x630 por página (`src/pages/og/`).

## 🌿 Cómo trabajo

`main` siempre refleja lo que está publicado. Cada cambio nace en una rama corta y llega por pull request:

| Rama       | Uso                   |
| ---------- | --------------------- |
| `feat/`    | Funciones nuevas      |
| `fix/`     | Correcciones          |
| `content/` | Artículos y proyectos |
| `chore/`   | Configuración         |

---

<div align="center">
<sub>Hecho en El Salvador 🇸🇻 con café ☕ y muchos commits</sub>
</div>
