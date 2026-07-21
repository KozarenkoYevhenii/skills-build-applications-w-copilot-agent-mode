import ResourcePanel from './ResourcePanel';

function Teams() {
  return (
    <ResourcePanel
      title="Teams"
      resourceName="teams"
      renderItem={(item) => (
        <div>
          <strong>{item.name}</strong>
          <div className="text-body-secondary">
            {item.city} · members: {item.membersCount}
          </div>
        </div>
      )}
    />
  );
}

export default Teams;
