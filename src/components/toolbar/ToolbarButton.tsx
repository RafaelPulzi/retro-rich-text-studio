import type { PropsWithChildren } from 'react';

type ToolbarButtonProps = PropsWithChildren<{
  label: string;
  title: string;
  isActive?: boolean;
  disabled?: boolean;
  onClick: () => void;
}>;

export function ToolbarButton({
  label,
  title,
  isActive = false,
  disabled = false,
  onClick,
  children,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      className={`toolbar-button ${isActive ? 'active' : ''}`}
      title={title}
      aria-label={title}
      aria-pressed={isActive}
      disabled={disabled}
      onClick={onClick}
    >
      {children ?? label}
    </button>
  );
}
