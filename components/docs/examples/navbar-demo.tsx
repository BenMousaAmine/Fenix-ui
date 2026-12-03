import { Button } from "@/registry/fenix-ui/ui/button";
import { Navbar, NavbarActions, NavbarBrand, NavbarContent, NavbarLink, NavbarLinks, NavbarMobileMenu } from "@/registry/fenix-ui/ui/navbar";

const links = ["Product", "Pricing", "Customers", "Blog"];

export default function NavbarDemo() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border bg-background">
      <Navbar alwaysMaterial hideOnScroll={false} className="relative">
        <NavbarContent>
          <NavbarBrand href="#">
            Fenix <span className="text-primary">UI</span>
          </NavbarBrand>
          <NavbarLinks>
            {links.map((link, index) => (
              <NavbarLink key={link} href="#" isActive={index === 0}>
                {link}
              </NavbarLink>
            ))}
          </NavbarLinks>
          <NavbarActions>
            <Button variant="ghost" size="sm" className="max-sm:hidden">
              Sign in
            </Button>
            <Button size="sm">Try for free</Button>
            <NavbarMobileMenu>
              {links.map((link) => (
                <a key={link} href="#">
                  {link}
                </a>
              ))}
            </NavbarMobileMenu>
          </NavbarActions>
        </NavbarContent>
      </Navbar>
      <div className="h-32" />
    </div>
  );
}
