import Card from "../Card";

function Events({ events }) {
  return (
    <div>
      <Card title="📅 Recent Events">
        <ul className="space-y-2 text-sm text-muted">
          <li>Team Meeting — Today</li>
          <li>Project Deadline — Tomorrow</li>
          <li>Holiday Break — Next Week</li>
        </ul>
      </Card>
    </div>
  );
}

export default Events;
