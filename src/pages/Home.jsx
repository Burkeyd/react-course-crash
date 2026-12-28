import React, { useEffect, useState } from "react";
// import axios from "axios";
import User from "../components/User.jsx";
import { Link } from "react-router-dom";

function Home() {
  const [users, setUsers] = useState([]);

  async function fetchUsers() {
    // console.log(await axios.get("https://jsonplaceholder.typicode.com/users"))
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setUsers(data);
    console.log(data);
  }
  useEffect(() => {
      fetchUsers();    
  }, []);
  
  return (    
    <div>
      {users.map((user) => (
        <Link to={`/users/${user.id}`} key={user.id}>
          <User
            id={user.id}
            name={user.name}
            email={user.email}
            username={user.username}
          />
        </Link>        
      ))}
    </div>
  );
}

export default Home;
