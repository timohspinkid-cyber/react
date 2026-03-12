import React, { useState } from 'react'

const ThirdComponent = () => {
// INITIALIZE OUR USE STATE HOOK
    const[number,SetNumber]=useState(10)
    const[mark,SetMark]=useState(90)
    const[county,SetCounty]=useState("Nairobi")
    const[nationality,SetNationality]=useState("KENYAN")


  return (
    <div>
        <h1>welcome to my third component</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus doloremque animi, dolor officiis architecto ullam voluptatibus quam commodi corporis eligendi consectetur. Reprehenderit doloremque fugit harum, in dicta eius error est.</p>
        <h2>current number:{number}</h2>
     {/* update the current number to 100 */ }
     <button onClick={()=>SetNumber(number+100)}>Update Number</button>

     <h2>current mark:{mark}</h2>
     <button onClick={()=>SetMark(mark+10)}>upadate Mark</button>

     <h2>current county:{county}</h2>
     <button onClick={()=>SetCounty("kisumu")}>update county</button>
      <h2>current nationality:{nationality}</h2>
      <button onClick={()=>SetNationality("Tanzanian")}>update nationality</button>



    </div>
  )
}

export default ThirdComponent