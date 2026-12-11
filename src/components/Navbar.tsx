import { JSX } from "@solidjs/web";
import { paths } from "../router";

interface NavbarLinkProps {
  href: string;
  children: JSX.Element;
}

function NavbarLink(props: NavbarLinkProps) {
  return (
    <li>
      <a href={props.href} class="hover:italic hover:text-accent px-2 py-1">
        {props.children}
      </a>
    </li>
  );
}

export default function Navbar() {
  return (
    <nav class="lg:w-[65vw] px-4 border-border sticky mt-16">
      <div class="border border-border py-4">
        <ul class="list-none flex justify-evenly items-center uppercase font-display text-lg tracking-widest">
          <NavbarLink href={paths()}>home</NavbarLink>
          <NavbarLink href={paths.projects()}>projects</NavbarLink>
          <NavbarLink href={paths.blogs()}>blogs</NavbarLink>
        </ul>
      </div>
    </nav>
  );
}
