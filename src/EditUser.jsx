import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const EditUser = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const url = "http://localhost:3000/users/" + id;

  useEffect(() => {
    getUserData();
  }, []);
  const getUserData = async () => {
    let response = await fetch(url);
    response = await response.json();
    console.log(response);
    setName(response.name);
    setAge(response.age);
    setEmail(response.email);
  };

  const updateData = async () => {  
    let response = await fetch(url, {
      body: JSON.stringify({name,age,email}),
      method:"put"
    });
    response = await response.json();
    console.log(response);
    if(response){
      alert("User Data Updated");
      navigate("/");
    }
  }
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Edit User Details</h1>
      <input
        type="text"
        placeholder="user name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="user email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />
      <input
        type="text"
        placeholder="user age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br />
      <br />
      <button onClick={updateData}>Update User </button>
    </div>
  );
};

export default EditUser;
