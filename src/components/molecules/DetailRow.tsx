export default function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <b>{label}:</b> {value}
    </p>
  );
}
