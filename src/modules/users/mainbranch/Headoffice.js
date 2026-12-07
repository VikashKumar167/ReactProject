import React, { useEffect, useState} from "react";
import Delhibranch from "./Delhibranch";
import Upbranch from "./Upbranch";

function Headoffice() {
  // const username = "ravi singh";
  // const msg = ()=>{
  //     alert("wecome to props");
  // }

  // const users=[
  //     {name:"kumar",age:20,course:"java"},
  //     {name:"kumar1",age:200,course:"mern"},
  //     {name:"kumar1",age:100,course:"phy"},
  //     {name:"kumar3",age:80,course:"excel"},
  // ]

  // localStorage.setItem("mylocal",JSON.stringify(users));
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.posts);
      });
  }, []);

  return (
    // <div className='border'>
    //     <h1>Headoffice</h1>
    //     <div className='border'>
    //         <Delhibranch xyz={username} abc="ppppppp" mymsg ={msg}></Delhibranch>
    //     </div>

    //      <div className='border p-3 bg-info'>
    //         <Upbranch msg={msg} userlist={users}></Upbranch>
    //         </div>
    // </div>
    <div className="container mt-4">
      <h1 className="text-center mb-4">Head Office</h1>

      <div className="row">
        <div className="col-md-6">
          <Delhibranch posts={posts} />
        </div>

        <div className="col-md-6">
          <Upbranch posts={posts} />
        </div>
      </div>
    </div>
  );
}

export default Headoffice;

// import React, { useEffect, useState } from "react";
// import Delhibranch from "./Delhibranch";
// import Upbranch from "./Upbranch";

// function Headoffice() {

//   return (
//     <div className="containermt-4">
//       <h1>Head Office</h1>

//       <Delhibranch posts={posts} />
//       <Upbranch posts={posts} />
//     </div>
//   );
// }

// export default Headoffice;
