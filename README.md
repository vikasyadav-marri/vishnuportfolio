# Vishnu Janumula — Portfolio

Personal portfolio for **Vishnu Janumula**, Full Stack Developer (MERN Stack) and B.Tech CSE student at JNTUH University College of Engineering, Manthani.

The site features an interactive hero scene with a draggable yo-yo, a scroll-driven descent through About, Selected Work, and Journey sections, project postcard modals, and a Dino runner mini-game in the footer.

Built with Next.js 16, React 19, TypeScript, CSS, and GSAP — no database or environment variables required.

## Run it locally

Requires Git, Node.js 20.9 or later, and npm.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). In Windows PowerShell, use `npm.cmd` if `npm` is blocked.

## Verification checks

```sh
npm run lint
npm run typecheck
npm run build
```

## Replacing placeholder assets

- Project previews currently use clearly marked neutral placeholders in [`public/images/projects/`](public/images/projects/). Add real screenshots and live/repository links in [`content/portfolio.ts`](content/portfolio.ts) when ready.

## Credits

Customized from the original [Sky Portfolio](https://github.com/aswin-panengal/sky-portfolio) template created by [Aswin Panengal](https://github.com/aswin-panengal).
