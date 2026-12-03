import { Button } from "@/registry/fenix-ui/ui/button";
import { Navbar, NavbarActions, NavbarBrand, NavbarContent, NavbarLink, NavbarLinks } from "@/registry/fenix-ui/ui/navbar";

export default function NavbarLiquid() {
  return (
    <div className="w-full p-3">
      <Navbar material="liquid" alwaysMaterial hideOnScroll={false} className="relative rounded-full">
        <NavbarContent className="px-4">
          <NavbarBrand href="#">Atlas</NavbarBrand>
          <NavbarLinks>
            <NavbarLink href="#" isActive className="text-foreground/80">
              Tours
            </NavbarLink>
            <NavbarLink href="#" className="text-foreground/80">
              Stays
            </NavbarLink>
            <NavbarLink href="#" className="text-foreground/80">
              Journal
            </NavbarLink>
          </NavbarLinks>
          <NavbarActions>
            <Button variant="glass" size="sm" shape="pill">
              Book
            </Button>
          </NavbarActions>
        </NavbarContent>
      </Navbar>
    </div>
  );
}
