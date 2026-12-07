// import React from 'react'

// function Noidadis(props) {
//   return (
//     <div className='border bg-warning p-3'>
//         <h2>Noidadis</h2>
//         <select>
//             {props.studentlist.map((d)=>{
//                 return(
//                     <option>{d.age}</option>
//                 )
//             })}

//         </select>
//     </div>
//   )
// }

// export default Noidadis

import React from "react";

function Noidadis(props) {
  return (
    <div className="container bg-warning p-3 mt-3">
      <h3>Noida District</h3>

      {props.posts.map((post) => {
        return (
          <div className="card p-3 mb-3" key={post.id}>
            <h5>{post.title}</h5>
            <p>{post.body}</p>
            <p>
              <b>User ID:</b> {post.userId}
            </p>
            <p>
              <b>Likes:</b> {post.reactions.likes}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default Noidadis;
