import { Avatar, AvatarFallback } from "@/registry/fenix-ui/ui/avatar";

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

export default function AvatarSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-end gap-3">
        {sizes.map((size) => (
          <Avatar key={size} size={size}>
            <AvatarFallback>AP</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <div className="flex items-end gap-3">
        {sizes.map((size) => (
          <Avatar key={size} size={size} shape="square">
            <AvatarFallback className="bg-fenix-green-4 text-fenix-green-11">FX</AvatarFallback>
          </Avatar>
        ))}
      </div>
    </div>
  );
}
