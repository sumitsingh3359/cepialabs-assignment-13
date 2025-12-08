import { useState, useEffect } from 'react';
import type { User } from './types/User'; // Import the User interface as a type
import { fetchUsers } from './services/userService'; // Import the fetchUsers function

function App() {
  // State to store the list of users
  const [users, setUsers] = useState<User[]>([]);
  // State to manage loading status
  const [loading, setLoading] = useState<boolean>(true);
  // State to manage any errors during data fetching
  const [error, setError] = useState<string | null>(null);
  // State for the search input
  const [searchTerm, setSearchTerm] = useState<string>('');

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await fetchUsers(); // Use the imported fetchUsers function
        setUsers(data); // Store fetched users
      } catch (err) {
        // Handle and set error state
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred');
        }
      } finally {
        setLoading(false); // Set loading to false once data is fetched or an error occurs
      }
    };

    getUsers(); // Call the fetch function
  }, []); // Empty dependency array ensures this runs once on mount

  // Filter users based on the search term (case-insensitive)
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Display loading message
  if (loading) {
    return <div className="container">Loading users...</div>;
  }

  // Display error message
  if (error) {
    return <div className="container error">Error: {error}</div>;
  }

  return (
    <div className="container">
      <h1>User List</h1>
      {/* Search input field */}
      <input
        type="text"
        placeholder="Search by name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <div className="user-list">
        {/* Map through filtered users and display their information */}
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>City: {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
