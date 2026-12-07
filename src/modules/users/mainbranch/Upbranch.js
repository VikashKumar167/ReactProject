// import React from 'react'
// import Noidadis from './Noidadis'

// function Upbranch(props) {
//   return (
//     <div>
//         <h1>Upbranch</h1>
//         <button onClick={props.msg} className='btn btn-outline btn-danger'> alert</button>
//         <select>
//             {props.userlist.map((d)=>{
//                 return(
//                     <option>{d.name}</option>
//                 )
//             })}
            
//         </select>
//         <Noidadis studentlist={props.userlist}></Noidadis>
//         </div>
//   )
// }

// export default Upbranch

import React from 'react'
import Noidadis from './Noidadis'
function Upbranch(props) {

    return (
        <div className='container bg-info p-3 mt-3'>

            <h2>UP Branch</h2>
            <h3>Other Districts are under construction</h3>
            <Noidadis posts={props.posts} />
        </div>
    )
}

export default Upbranch
