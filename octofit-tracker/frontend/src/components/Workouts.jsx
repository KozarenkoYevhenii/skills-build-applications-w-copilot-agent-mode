import ResourcePanel from './ResourcePanel';

function Workouts() {
  return (
    <ResourcePanel
      title="Workouts"
      resourceName="workouts"
      renderItem={(item) => (
        <div>
          <strong>{item.title}</strong>
          <div className="text-body-secondary">
            {item.focusArea} · {item.difficulty} · {item.durationMinutes} min
          </div>
        </div>
      )}
    />
  );
}

export default Workouts;
