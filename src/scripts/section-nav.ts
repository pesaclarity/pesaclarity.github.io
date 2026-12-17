/*
 * Marks the section you are reading in the section bar
 * (components/SectionNav.astro), and keeps its link in view in the row that
 * scrolls on phones, without moving the page.
 */

function setUpSectionNav(nav: HTMLElement) {
  const list = nav.querySelector<HTMLElement>("ul");
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const pairs = links
    .map((a) => ({ a, section: document.getElementById(a.hash.slice(1)) }))
    .filter((p): p is { a: HTMLAnchorElement; section: HTMLElement } =>
      Boolean(p.section),
    );
  if (!list || !pairs.length) return;

  let current: HTMLAnchorElement | null = null;
  let queued = false;

  function update() {
    queued = false;
    const line = nav.getBoundingClientRect().bottom + 64;
    let active: HTMLAnchorElement | null = null;
    for (const { a, section } of pairs) {
      if (section.getBoundingClientRect().top <= line) active = a;
    }
    if (active === current) return;
    current?.removeAttribute("aria-current");
    current = active;
    if (!active) return;
    active.setAttribute("aria-current", "true");
    const left = active.offsetLeft - list!.offsetLeft;
    if (left < list!.scrollLeft + 16) list!.scrollLeft = left - 16;
    else if (
      left + active.offsetWidth >
      list!.scrollLeft + list!.clientWidth - 48
    )
      list!.scrollLeft = left + active.offsetWidth - list!.clientWidth + 48;
  }

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
}

document
  .querySelectorAll<HTMLElement>("[data-section-nav]")
  .forEach((nav) => setUpSectionNav(nav));
