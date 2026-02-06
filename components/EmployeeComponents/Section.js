export const Section = ({ title, children }) => (
  <div className="space-y-4">
    <h2 className="text-sm font-semibold text-muted uppercase tracking-wide">
      {title}
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">{children}</div>
  </div>
);
