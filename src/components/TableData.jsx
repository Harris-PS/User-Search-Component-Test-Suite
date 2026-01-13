import {useEffect, useState, useMemo} from 'react'
import TableRow from './TableRow.jsx';

function TableData() {

  const [users,setUsers] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {
  fetch("https://randomuser.me/api/?results=1000")
    .then(res => res.json())
    .then(data => setUsers(data.results));
  }, []);

  const handleInput = (e)=>{
    setSearch(e.target.value)
  };

  const filteredUsers = useMemo (() =>{

    return users.filter((user) =>
    `${user.name.first} ${user.name.last}`
      .toLowerCase()
      .includes(search.toLowerCase())
    );
  },[users, search]);
  
  return (

    <div className='container'>
    <div className="search-container">
      <input placeholder='Enter the name' value = {search} onChange={handleInput}/>
    </div>
    <div className='table-container'>
      <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Country</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <TableRow key={user.email} user={user} />
            ))}
          </tbody>
        </table>
    </div>
    </div>
  )
}

export default TableData