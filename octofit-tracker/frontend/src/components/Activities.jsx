import ResourcePanel from './ResourcePanel';

function Activities() {
  return (
    <ResourcePanel
      title="Activities"
      resourceName="activities"
      renderItem={(item) => (
        <div>
          <strong>{item.type}</strong>
          <div className="text-body-secondary">
            {item.durationMinutes} min · {item.caloriesBurned} kcal
            {item.distanceKm ? ` · ${item.distanceKm} km` : ''}
          </div>
        </div>
      )}
    />
  );
}

export default Activities;
