import { Coffee, DoorOpen, CalendarCheck } from "lucide-react";
import type { ReactNode } from "react";
import { Alert, AlertActions, AlertDescription, AlertTitle } from "@/registry/fenix-ui/ui/alert";
import { Button } from "@/registry/fenix-ui/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/registry/fenix-ui/ui/empty";
import { BalanceLoader } from "@/registry/fenix-ui/loaders/balance-loader";
import { CalendarLoader } from "@/registry/fenix-ui/loaders/calendar-loader";
import { ParcelLoader } from "@/registry/fenix-ui/loaders/parcel-loader";
import type { World, WorldId } from "@/components/showcase/landing/trades/worlds";

const icons: Record<WorldId, ReactNode> = { roastery: <Coffee />, clinic: <CalendarCheck />, flats: <DoorOpen /> };

const loaders = { roastery: ParcelLoader, clinic: CalendarLoader, flats: BalanceLoader };

function WorldEmpty({ world }: { world: World }) {
  return (
    <Empty className="m-5">
      <EmptyHeader>
        <EmptyMedia aria-hidden="true">{icons[world.id]}</EmptyMedia>
        <EmptyTitle>{world.empty.title}</EmptyTitle>
        <EmptyDescription>{world.empty.text}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

function WorldWaiting({ world }: { world: World }) {
  const Loader = loaders[world.id];
  return (
    <div className="flex flex-1 items-center justify-center p-5">
      <Loader label={world.waiting} />
    </div>
  );
}

function WorldFailed({ world, onRetry }: { world: World; onRetry: () => void }) {
  return (
    <div className="flex flex-1 items-center justify-center p-5">
      <Alert tone="danger" appearance="outline" className="max-w-md">
        <AlertTitle>{world.failed.title}</AlertTitle>
        <AlertDescription>{world.failed.text}</AlertDescription>
        <AlertActions>
          <Button size="sm" onClick={onRetry}>
            Try again
          </Button>
        </AlertActions>
      </Alert>
    </div>
  );
}

export { WorldEmpty, WorldFailed, WorldWaiting };
