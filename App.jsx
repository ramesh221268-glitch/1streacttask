import { useState, useEffect } from "react";
import axios from "axios";
import Apifetch from "./Apifetch";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      {/* <Apifetch /> */}

      <h2>User Search</h2>

      <input
        placeholder="Search name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {users
        .filter((user) =>
          (user.firstName + " " + user.lastName)
            .toLowerCase()
            .includes(search.toLowerCase())
        )
    .map((user) => (
  <div className="user-card" key={user.id}>
    <h3>
      {user.firstName} {user.lastName}
    </h3>

    Age: {user.age},
    Gender: {user.gender},
    Email: {user.email},
    Phone: {user.phone}
  </div>
))}
    </div>
  );
}

export default App;