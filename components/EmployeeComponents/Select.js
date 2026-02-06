export const Select = ({ label, options, ...props }) => (
  <div className="space-y-1">
    <label className="text-sm font-medium text-default">{label}</label>
    <select
      className="w-full rounded-md border border-default bg-surface px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      {...props}
    >
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  </div>
);
