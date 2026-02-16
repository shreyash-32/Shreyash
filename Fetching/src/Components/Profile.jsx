// Profile.js (or any component)
import React, { useContext } from 'react';
import Mycontext from '../context/Mycontext';

const Profile = () => {
  const { data, loading, error } = useContext(Mycontext);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!data) {
    return <div>No data available</div>;
  }

  return (
    <div>
      <h2>Profile</h2>
      <img src={data.avatar_url} alt={data.name} width="100" />
      <p><strong>Name:</strong> {data.login}</p>
      <p><strong>Created at:</strong> {data.created_at}</p>
      <p><strong>Updated at:</strong> {data.updated_at}</p>
      <p><strong>Followers:</strong> {data.followers}</p>
      <p><strong>Public Repos:</strong> {data.public_repos}</p>
    </div>
  );
}

export default Profile;