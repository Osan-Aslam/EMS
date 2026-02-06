export const Textarea = ({ label, rows = 3, ...props }) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-default">{label}</label>
    <textarea
      rows={rows}
      className="w-full rounded-md border border-default bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      {...props}
    />
  </div>
);
