const registryUrl = "https://raw.githubusercontent.com/BenMousaAmine/Fenix-ui/main/public/r/{name}.json";

const repository = "https://github.com/BenMousaAmine/Fenix-ui";

const site = "https://fenix-ui.aminehub.com";

const linkedin = "https://www.linkedin.com/in/benmoussa-amine";

const commands = {
  init: "npx shadcn@latest init -d",
  registry: `npx shadcn@latest registry add "@fenix-ui=${registryUrl}"`,
  base: "npx shadcn@latest add @fenix-ui/base @fenix-ui/button --overwrite",
  skill: "npx skills add BenMousaAmine/Fenix-ui --skill fenix-design",
};

const addCommand = (...names: ReadonlyArray<string>) => `npx shadcn@latest add ${names.map((name) => `@fenix-ui/${name}`).join(" ")}`;

export { addCommand, commands, linkedin, repository, site };
