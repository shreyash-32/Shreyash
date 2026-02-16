// Products.js
import React, { useContext } from 'react';
import Mycontext from '../context/Mycontext';
import Product from '../Images/products.png'

const Products = () => {
  const { data, loading, error } = useContext(Mycontext);

  if (loading) return <p>Loading user data...</p>;
  if (error) return <p>Error loading data</p>;

  return (
    <div>
      <h2>Products</h2>
      <p>Welcome, {data?.name || 'Guest'}!</p>
      <p>Followers: {data?.followers || 'N/A'}</p>
      <p>Public Repos: {data?.public_repos || 'N/A'}</p>
      <img src={Product} alt={data?.name} />
    </div>
  );
}

export default Products;