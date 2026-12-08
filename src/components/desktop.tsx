interface DesktopProps {
  onBack: () => void;
}

export default function Desktop({ onBack }: DesktopProps) {
  return (
    <div>
      {/* You can now use onBack on a button inside Desktop */}
      <button onClick={onBack}>Back to Portfolio</button>
    </div>
  );
}
