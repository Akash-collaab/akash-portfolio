interface DraftMarkerProps {
  label?: string;
}

export function DraftMarker({ label = 'Placeholder' }: DraftMarkerProps) {
  return (
    <span className="inline-flex items-center rounded border border-draft-border bg-draft-bg px-1.5 py-0.5 text-[11px] font-medium leading-tight text-draft-ink">
      {label}
    </span>
  );
}
