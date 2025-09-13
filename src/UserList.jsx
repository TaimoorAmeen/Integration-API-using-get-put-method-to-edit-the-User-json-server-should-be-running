import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useEffect, useState } from "react";
const UserList = () => {
  const[userData, setUserData] = useState([]);
  const[loading, setLoading] = useState(false);
  const navigate = useNavigate();//from react-router

  const url = "http://localhost:3000/users";

  useEffect(()=>{
    setLoading(true);
    getUserData();
  },[]);


  //get method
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

  const editUser = (id) => {
    navigate("/edit/"+id);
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
                <li>
                  <button onClick={()=> deleteUser(item.id)}>Delete</button>
                  <button onClick={()=> editUser(item.id)}>Edit</button>  
                </li>
            </ul>
          ))
          : <h1>Data Loading....</h1>
        }
    </div>
  );  
}

export default UserList;