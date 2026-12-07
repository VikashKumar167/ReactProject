import React from "react";
import Graph from "./Graph.js"

export default function MainDashboard() {
  return (
    <div className="container-fluid p-3 bg-light">
      <div className="row g-3">

        <div className="col-9">
          <div className="row g-3">

            <div className="col-8">
              <div className="row g-3">
                <div className="col-6">
                  <div className="bg-white rounded-4 p-3" style={{ minHeight: 200 }}>Stats</div>
                </div>
                <div className="col-6">
                  <div className="bg-white rounded-4 p-3" style={{ minHeight: 200 }}>Calendar</div>
                </div>
                <div className="col-12">
                  <div className="bg-white rounded-4 p-3" style={{ minHeight: 280 }}>
					<Graph/>
				  </div>
                </div>
              </div>
            </div>

            <div className="col-4">
              <div className="row g-3">
                <div className="col-12">
                  <div className="bg-white rounded-4 p-3" style={{ minHeight: 130 }}>Progress Bars</div>
                </div>
                <div className="col-12">
                  <div className="bg-white rounded-4 p-3" style={{ minHeight: 350 }}>75% Donut</div>
                </div>
              </div>
            </div>

            {/* Bottom  */}
            <div className="col-6">
              <div className="bg-white rounded-4 p-3" style={{ minHeight: 200 }}>Stacked Bars</div>
            </div>
            <div className="col-6">
              <div className="bg-white rounded-4 p-3" style={{ minHeight: 200 }}>Bar Chart</div>
            </div>

          </div>
        </div>

        {/* Right side */}
        <div className="col-3">
          <div className="d-flex flex-column gap-3">
            <input className="form-control rounded-pill" placeholder="Search..." />
            <div className="bg-white rounded-4 p-3" style={{ minHeight: 250 }}>Commodo</div>
            <div className="bg-white rounded-4 p-3" style={{ minHeight: 100 }}>Delenit augue</div>
            <div className="bg-white rounded-4 p-3" style={{ minHeight: 250 }}>Consectetuer</div>
          </div>
        </div>

      </div>
    </div>
  );
}
// import React from "react";

// export default function MainDashboard() {
//   return (
//     <div>
//       <div className="row border">
//         <div className="col col-9 border">
//           <div className="row">
//             <div className="col col-12 border">
//               <div className="row border">
//                 <div className="col col-8 border">Bottem</div>

//                 <div className="col col-4 border">Bottem</div>
//               </div>
//             </div>
//           </div>
//           <div className="row ">
//             <div className="col col-6 border">Bottem Left</div>
//             <div className="col col-6 border" >Bottem Right</div>
//           </div>
//         </div>
//         <div className="col col-3" >
// 			<input placeholder="Search..."></input>
// 			<div>col 1</div>
// 			<div>col 1</div>
// 			<div>col 1</div>
// 		</div>
//       </div>
//     </div>
//   );
// }
