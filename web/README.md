# Portfolio website

One page: the journey, the skills and how to get in touch.

## Run it

You need Node.js 22.12 or newer. Open a terminal in this `web` folder, then:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>.

## Add your details

Change your name, introduction and links in `src/data/profile.ts`. The "Draft" notice disappears when
your name and at least one link are there.

## Add a skill

Add it at the right step in `src/data/skills.ts` after you have really used it, with one line of proof and the project.

## Check it

```sh
npm test
npm run lint
npm run build
```
