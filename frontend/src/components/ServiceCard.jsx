// import React from "react";

// function ServiceCard({ service }) {
//   return (
//     <div className="container py-5">

//       <div className="row align-items-center">

//         <div className="col-md-6">

//           <img
//             src={service.image}
//             className="img-fluid rounded-4"
//             alt={service.title}
//           />

//         </div>

//         <div className="col-md-6">

//           <div className="card shadow p-4">

//             <h2>{service.title}</h2>

//             <p>{service.description}</p>

//             <hr />

//             <h5>{service.duration}</h5>

//             <h5>{service.price}</h5>

//             <button className="btn btn-dark w-100 mt-3">
//               Book Now
//             </button>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default ServiceCard;





import React from "react";
import "./ServiceCard.css";

function ServiceCard({ service }) {
  return (
    <div className="card service-card h-100 shadow">

      <img
        src={service.image}
        alt={service.title}
        className="service-image"
      />

      <div className="card-body">

        <h4>{service.title}</h4>

        <p className="text-muted">
          {service.description}
        </p>

        <div className="d-flex justify-content-between">

          <span>⏱ {service.duration}</span>

          <span className="fw-bold">
            {service.price}
          </span>

        </div>

        <button className="btn btn-dark w-100 mt-4">
          Book Now
        </button>

      </div>

    </div>
  );
}

export default ServiceCard;