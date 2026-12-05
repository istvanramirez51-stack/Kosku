interface FilterTabProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export default function FilterTab({ label, active, onClick }: FilterTabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-200 ease-out ${
        active
          ? 'bg-primary text-white'
          : 'bg-black/5 text-ink hover:bg-black/10'
      }`}
    >
      {label}
    </button>
  );
}