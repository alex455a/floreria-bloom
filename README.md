# BLOOM — The Art of Flowers

Web cinematográfica de florería (demo para reel, no es tienda real).
Stack: Next.js (App Router) · React · TypeScript · Tailwind · GSAP (ScrollTrigger) · Lenis.

## Secciones
1. **Intro + Hero**: capullo que se abre en el logo, ramo flotante y 6 universos florales con transición "tormenta de pétalos" (flechas, teclado, arrastre/swipe).
2. **Scroll bloom + historia**: rosa fijada que florece con el scroll y se cierra al volver.
3. **Galería horizontal**: "Six flowers. Infinite feelings."
4. **Ocasiones, lluvia de pétalos, campaña final y footer.**

## Imágenes
Generadas con Higgsfield. Las URLs están en `lib/flowers.ts`.
Para usar archivos locales, ponlos en `public/assets/` y cambia las URLs por `/assets/...`.

Pendiente: flores sueltas (4), hojas de pétalos (6) y secuencia del capullo (5) → constructor de ramos y envoltura.

## Ejecutar en tu PC
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Publicación
Cada `git push` a `main` publica en GitHub Pages (workflow en `.github/workflows/deploy.yml`).
Activa Pages en el repo: Settings → Pages → Source: **GitHub Actions**.
