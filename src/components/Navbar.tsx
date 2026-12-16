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
    <nav class="mx-auto w-full max-w-full lg:w-[clamp(56rem,65vw,72rem)] bg-canvas mt-16 sticky z-50 top-0">
      <div class="relative border-2 border-border py-4 registration-marks-bottom registration-marks-top">
        <ul class="list-none flex justify-evenly items-center uppercase font-display text-lg tracking-widest">
          <NavbarLink href={paths()}>home</NavbarLink>
          <NavbarLink href={paths.projects()}>projects</NavbarLink>
          <NavbarLink href={paths.blogs()}>blogs</NavbarLink>
        </ul>
      </div>

      <p class="absolute top-1 left-1 opacity-30 font-mono uppercase">
        0 / Navbar
      </p>
    </nav>
  );
}
