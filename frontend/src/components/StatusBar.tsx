interface StatusBarProps {
  message: string;
}

export default function StatusBar({ message }: StatusBarProps) {
  return (
    <footer className="statusbar">
      <span>{message}</span>
      <div className="statusbar__progress">
        <div className="statusbar__bar" />
      </div>
    </footer>
  );
}
