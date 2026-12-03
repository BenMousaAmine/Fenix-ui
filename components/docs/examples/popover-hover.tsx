import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/registry/fenix-ui/ui/popover";

export default function PopoverHover() {
  return (
    <p className="text-body-sm text-muted-foreground">
      Reviewed by{" "}
      <Popover>
        <PopoverTrigger openOnHover delay={200} className="font-medium text-foreground underline underline-offset-4">
          Ada Park
        </PopoverTrigger>
        <PopoverContent side="top" className="w-64">
          <PopoverHeader>
            <PopoverTitle>Ada Park</PopoverTitle>
            <PopoverDescription>Design lead. Reviews every release before it ships.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>{" "}
      two hours ago.
    </p>
  );
}
