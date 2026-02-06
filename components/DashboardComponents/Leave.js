import Card from "../Card";

function Leave({ leaves }) {
  return (
    <div>
      {/* Leave Summary */}
      <Card title="Leave Summary">
        <ul className="space-y-2 text-sm">
          {leaves
            .filter((e) => e.leaves > 0)
            .map((emp) => (
              <li key={emp.id} className="flex justify-between">
                <span>{emp.name}</span>
                <span className="font-medium">{emp.leaves} days</span>
              </li>
            ))}
        </ul>
      </Card>
    </div>
  );
}

export default Leave;
