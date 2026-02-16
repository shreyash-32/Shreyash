import React from 'react'
import { useState, useEffect } from 'react'
import { createContext } from 'react'
import Mycontext from './Mycontext';

async function fetchProducts() {
  const response = await fetch('https://api.github.com/users/shreyash-32');
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data;
}

const Contextdata = (props) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await fetchProducts();
                setData(data);
                setLoading(false);
            } catch (error) {
                setError(error);
                setLoading(false);
            }
        }
        fetchData();
    }, []);
  return (
    <>
    <Mycontext.Provider value={{data, loading, error}}>
        {props.children} </Mycontext.Provider>
    </>
  );
}

export default Contextdata