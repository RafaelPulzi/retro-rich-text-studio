import type { PropsWithChildren } from 'react';

export function AppShell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <div className="pixel-noise" aria-hidden="true" />
      {children}
    </div>
  );
}
