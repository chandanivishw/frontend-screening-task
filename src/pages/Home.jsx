import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";

function Home() {
    let [users, setUsers] = useState([]);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.log("Error", err));
    }, []);
    return (
        <div>
            <h1>Our User Lists</h1>
            <div className="container">
                {users.map((user) => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}

export default Home;
