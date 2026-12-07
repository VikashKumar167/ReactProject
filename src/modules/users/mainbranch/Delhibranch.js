// import React from 'react'

// function Delhibranch(props) {
//   return (
//     <div>
//         <h3>Delhibranch</h3>
//         <h4> {props.xyz}</h4>
//          <h4> {props.abc}</h4>
//          <input type="button" value="show message" onClick={props.mymsg}/>

//     </div>
//   )
// }

// export default Delhibranch

import React from "react";

function Delhibranch(props) {
  return (
    <div className="container bg-light p-3 mt-3">
      <h2>Delhi Branch</h2>
      {props.posts.map((post) => {
        return (
          <div className="card p-3 mb-3" key={post.id}>
            <h5 className="bg-secondary ">{post.title}</h5>

            <p>{post.body}</p>

            <p>
              <b>Views:</b> {post.views}
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default Delhibranch;
