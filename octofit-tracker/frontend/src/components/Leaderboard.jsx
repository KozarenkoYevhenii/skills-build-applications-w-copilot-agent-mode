import ResourcePanel from './ResourcePanel';

function Leaderboard() {
  return (
    <ResourcePanel
      title="Leaderboard"
      resourceName="leaderboard"
      renderItem={(item) => (
        <div>
          <strong>{item.period}</strong>
          <div className="text-body-secondary">
            metric: {item.metric} · entries: {Array.isArray(item.entries) ? item.entries.length : 0}
          </div>
        </div>
      )}
    />
  );
}

export default Leaderboard;
