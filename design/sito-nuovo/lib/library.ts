const counts = { components: 62, blocks: 161, effects: 124, templates: 6 };

const repository = "https://github.com/BenMousaAmine/Fenix-ui";

const commands = {
  init: "npx shadcn@latest init -d",
  registry: 'npx shadcn@latest registry add "@fenix-ui=https://raw.githubusercontent.com/BenMousaAmine/Fenix-ui/main/public/r/{name}.json"',
  base: "npx shadcn@latest add @fenix-ui/base @fenix-ui/button --overwrite",
  skill: "npx skills add BenMousaAmine/Fenix-ui --skill fenix-design",
};

const addCommand = (name: string) => `npx shadcn@latest add @fenix-ui/${name}`;

export { addCommand, commands, counts, repository };
