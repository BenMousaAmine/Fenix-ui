import { Pieces } from "@/components/showcase/landing/pieces";
import { TakeHome } from "@/components/showcase/landing/take-home";
import { Templates } from "@/components/showcase/landing/templates";
import { Trades } from "@/components/showcase/landing/trades";
import { scopeCss } from "@/components/showcase/landing/trades/scope";
import { worlds } from "@/components/showcase/landing/trades/worlds";
import { Wall } from "@/components/showcase/landing/wall";

const worldCss = worlds.map((world) => scopeCss(`.world-${world.id}`, world.theme)).join("\n");

export function Landing({ components, blocks }: { components: number; blocks: number }) {
  return (
    <div className="@container">
      <style dangerouslySetInnerHTML={{ __html: worldCss }} />
      <Wall components={components} blocks={blocks} />
      <Trades />
      <Pieces components={components} />
      <Templates />
      <TakeHome />
    </div>
  );
}
