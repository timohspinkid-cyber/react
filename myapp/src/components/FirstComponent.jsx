import React from 'react'

const FirstComponent = () => {
  return (
    <div>
        <h1>My first react app</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum accusamus optio ratione sequi id, ex quod voluptatum nulla ipsam eaque, pariatur tempore eius itaque accusantium modi nemo dolores eligendi natus?</p>

        <h1>React is fun</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque voluptate ullam officiis libero consectetur? Totam, repudiandae amet, veniam dolor corporis ex voluptatum tempore reprehenderit quaerat iure quo quia ipsa? Quam.</p>
{/* A list hobies */}
     <h3>my hobies</h3>
<ol>
  <li>SWIMMING</li>
  <li>Dancing</li>
  <li>watching movies</li>
  <li>playing football</li>
  <li>ridding</li>
</ol>
<table width={900} border={1}>
  <tr>
    <th>Name</th>
    <th>Age</th>
    <th>marks</th>
  </tr>
  <tr>
    <td>Mary</td>
    <td>15</td>
    <td rowSpan={2}>300</td>
  </tr>
  <tr>
    <td>Jane</td>
    <td>20</td>
    <td></td>
  </tr>




</table>

    </div>
  )
}

export default FirstComponent