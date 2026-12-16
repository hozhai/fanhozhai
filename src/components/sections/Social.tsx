import github from "../../assets/ascii/github.txt?raw";
import linkedin from "../../assets/ascii/linkedin.txt?raw";
import email from "../../assets/ascii/email.txt?raw";

export default function SocialSection() {
  let ref!: HTMLButtonElement;

  function copyEmail() {
    const email = "zhaihongmeng@gmail.com";
    window.navigator.clipboard.writeText(email);
    ref.innerHTML = "copied!";
    setTimeout(() => {
      ref.innerHTML = "↗";
    }, 2000);
  }

  return (
    <section class="page-section page-grid relative p-16 registration-marks-bottom">
      <div class="col-span-5 col-start-1 pt-2">
        <h1>&gt; Socials</h1>
        <p class="indent-4 mt-4">
          Curious on what I'm working on? Feel free to take a look around my
          socials!
        </p>
        <p class="indent-4 mt-4">
          I'm always happy to talk about tech and education! Feel free to
          explore my projects, reach out for a collaboration, or simply say
          hello!
        </p>
      </div>
      <div class="col-span-7 col-start-6 grid-rows-subgrid space-y-4">
        <div class="flex items-center justify-between row-start-2 row-span-1">
          <div class="flex items-center space-x-6">
            <pre class="text-[6px] leading-2.25">{github}</pre>
            <div class="flex items-center">
              <div>
                <p class="text-sm font-mono text-muted-foreground uppercase">
                  01 / PROJECTS
                </p>
                <h2>GitHub</h2>
                <p>Projects and source code.</p>
              </div>
            </div>
          </div>
          <a
            class="text-7xl align-middle hover:text-accent"
            href="https://github.com/hozhai"
            target="_blank"
          >
            ↗
          </a>
        </div>
        <hr />
        <div class="flex items-center justify-between row-start-2 row-span-1">
          <div class="flex items-center space-x-6">
            <pre class="text-[6px] leading-2.25">{linkedin}</pre>
            <div class="flex items-center">
              <div>
                <p class="text-sm font-mono text-muted-foreground uppercase">
                  02 / CONNECTIONS
                </p>
                <h2>LinkedIn</h2>
                <p>Networking and showcases.</p>
              </div>
            </div>
          </div>
          <a
            class="text-7xl align-middle hover:text-accent"
            href="https://linkedin.com/in/hozhai"
            target="_blank"
          >
            ↗
          </a>
        </div>
        <hr />
        <div class="flex items-center justify-between row-start-2 row-span-1">
          <div class="flex items-center space-x-6">
            <pre class="text-[6px] leading-2.25">{email}</pre>
            <div class="flex items-center">
              <div>
                <p class="text-sm font-mono text-muted-foreground uppercase">
                  03 / CONTACT
                </p>
                <h2>E-Mail</h2>
                <p>Questions and feedback.</p>
              </div>
            </div>
          </div>
          <button
            type="button"
            ref={ref}
            onClick={copyEmail}
            class="text-7xl align-middle hover:text-accent cursor-pointer"
          >
            ↗
          </button>
        </div>
      </div>

      <p class="absolute top-1 left-1 opacity-50 font-mono uppercase">
        4 / Socials
      </p>
    </section>
  );
}
