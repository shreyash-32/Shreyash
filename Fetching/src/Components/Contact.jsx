import React, { useContext } from "react";
import imgcontact from "../Images/contact.png";
import Mycontext from "../context/Mycontext";

const Contact = () => {
  const { data, loading, error } = useContext(Mycontext);

  if (loading) return <p>Loading user data...</p>;
  if (error) return <p>Error loading data</p>;

  return (
    <div>
      <h2>Contact</h2>
      <p>Welcome, {data?.name || "Guest"}!</p>
      <a href={data.html_url}>
        Visit GitHub Profile
      </a>{" "}
      <img src={imgcontact} alt={data?.name} />
    </div>
  );
};

export default Contact;
