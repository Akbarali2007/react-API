import React from 'react'
import classes from '../App.css';
import { useEffect, useState } from 'react';
function Github() {
    const [username, setUsername] = useState("");
    const [inputValue, setInputValue] = useState("");
    const [userData, setUserData] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (username === "") return;

        fetch(`https://api.github.com/users/${username}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("User not found");
                }
                return response.json();
            })
            .then((data) => {
                setUserData(data);
                setError("");
            })
            .catch((err) => {
                setUserData(null);
                setError(err.message);
            });
    }, [username]);
    const handleSearch = () => {
        setUsername(inputValue);
    };

    return (
        <div className='main'>
            <div className='container'>
                <h2>GitHub Profile Search</h2>
                <hr/>

                <input
                    type="text"
                    placeholder="Enter GitHub username"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>

                {error && <p className='error'>{error}</p>}

                {userData && (
                    <div className='output'>
                        <div>
                            <img
                            src={userData.avatar_url}
                            alt="avatar"
                        />
                        </div>
                        <div>
                            <p><b>Name:</b> {userData.name}</p>
                        <p><b>Username:</b> {userData.login}</p>
                        <p><b>Followers:</b> {userData.followers}</p>
                        <p><b>Public Repos:</b> {userData.public_repos}</p>
                        </div>
                        
                        
                    </div>
                )}
            </div>
        </div>

    );
}



export default Github