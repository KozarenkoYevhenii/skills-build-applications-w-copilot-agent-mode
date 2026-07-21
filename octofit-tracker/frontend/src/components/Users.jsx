import ResourcePanel from './ResourcePanel';

function Users() {
  return (
    <ResourcePanel
      title="Users"
      resourceName="users"
      renderItem={(item) => (
        <div>
          <strong>{item.name}</strong>
          <div className="text-body-secondary">
            {item.email} · level: {item.level}
          </div>
        </div>
      )}
    />
  );
}

export default Users;
