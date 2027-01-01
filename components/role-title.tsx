"use client";

/** A job's title. Once the jobs are stacked, pressing one goes back to it. */
const RoleTitle = ({ children }: { children: string }) => {
  const goToRole = (event: React.MouseEvent<HTMLButtonElement>) => {
    const role = event.currentTarget.closest("li");
    const list = role?.parentElement;
    if (!role || !list) return;
    // A stuck panel reports where it is stuck, so add up the ones before it.
    let top = list.getBoundingClientRect().top + window.scrollY;
    for (const other of list.children) {
      if (other === role) break;
      top += (other as HTMLElement).offsetHeight;
    }
    const stuckAt = Number.parseFloat(getComputedStyle(role).top);
    const header = document.querySelector<HTMLElement>(".site-header");
    window.scrollTo({ top: top - (stuckAt || (header?.offsetHeight ?? 0)) });
  };

  return (
    <button type="button" onClick={goToRole}>
      {children}
    </button>
  );
};

export default RoleTitle;
