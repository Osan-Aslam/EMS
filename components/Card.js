export default function Card({ title, children }) {
  return (
    <div className="rounded-xl bg-surface border border-default shadow-soft">
      <div className="border-b border-default px-6 py-4">
        <h3 className="font-medium text-default">{title}</h3>
      </div>
      <div className="px-6 py-4">{children}</div>
    </div>
  );
}
