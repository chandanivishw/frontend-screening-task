import React from 'react'

function UserCard({user}) {
  return (
    <>
      <div className="card">
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <p>{user.address.city}</p>
            <button>View</button>
        </div>
    </>
  )
}

export default UserCard
