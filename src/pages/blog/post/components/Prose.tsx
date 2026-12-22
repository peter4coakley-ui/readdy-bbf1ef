import type { ReactNode } from "react";

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2
      id={id}
      className="font-display scroll-mt-[100px] border-t border-foreground-950/10 pt-8 text-[27px] leading-[1.05] text-foreground-950 md:text-[34px]"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display mt-8 text-[19px] leading-tight text-foreground-950 md:text-[22px]">
      <span className="mr-2 inline-block align-middle text-[13px] text-primary-600">/</span>
      {children}
    </h3>
  );
}

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-[720px] text-[15px] leading-[1.8] text-foreground-700">{children}</p>
  );
}

export function Lead({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[780px] text-[17px] leading-[1.72] text-foreground-800 md:text-[19px]">
      {children}
    </p>
  );
}