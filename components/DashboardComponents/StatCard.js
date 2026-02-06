export default function StatCard({ title, value }) {
  return (
    <div className="rounded-xl bg-surface border border-default shadow-soft p-6">
      <p className="text-sm text-muted">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-default">{value}</p>
    </div>
  );
}
