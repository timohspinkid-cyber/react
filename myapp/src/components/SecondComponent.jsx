import React from 'react'

const SecondComponent = () => {

    // local variables
    let message="I love programming"
    const age=30
    let weight=50
    const height=1.5
  return (
    <div>
        <h1>Welcome to second component</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Autem quae soluta ratione sed minima nihil sapiente. Ea velit earum nam voluptas suscipit! Asperiores vitae fugit, at corporis distinctio rerum recusandae.</p>

        {/* binding variables */}
        <h3>My name is Timothy,{message} and i am {age} years old</h3>
        <h3>My weight is {weight}kg and i am {height}m tall</h3>
    </div>
  )
}

export default SecondComponent