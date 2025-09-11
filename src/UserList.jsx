import React from 'react';
import { Link } from 'react-router';
import { useEffect, useState } from "react";
const UserList = () => {
  const[userData, setUserData] = useState([]);
  const[loading, setLoading] = useState(false);
  const url = "http://localhost:3000/users";

  useEffect(()=>{
    setLoading(true);
    getUserData();
  },[]);

  const getUserData = async() => {
      let response = await fetch(url);
      response = await response.json();
      setUserData(response);
      setLoading(false);
  }

  const deleteUser = async(id) => {
      console.log(id);
      let response = await fetch(url+"/"+id,{
        method: "delete"
      });
      response = await response.json();
      if(response){
        alert("record deleted");
        getUserData();
      }
  }

  return (
    <div>

        <ul className="user-list user-list-head">
          <li>Name</li>
          <li>Age</li>
          <li>Email</li>
          <li>Actions</li>
        </ul>
        {
          !loading ?
          userData.map((item,index) => (
            <ul key={index} className="user-list">
                <li>{item.name}</li>
                <li>{item.age}</li>
                <li>{item.email}</li>
                <li><button onClick={()=> deleteUser(item.id)}>Delete</button></li>
            </ul>
          ))
          : <h1>Data Loading....</h1>
        }
    </div>
  );  
}

export default UserList;