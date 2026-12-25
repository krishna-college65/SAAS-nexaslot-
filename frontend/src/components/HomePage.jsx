import Header from "../components/Header";
import "../App.css";
import homepage from "../assets/images/homepage.png";

function HomePage() {
  return (
    <>
      <section className="hero-section container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h1 className="display-2 fw-bold">
              Manage Appointments <br />
              with Ease
            </h1>

            <p className="lead mt-4">
              NexaSlot helps businesses manage bookings, appointments, customers
              and schedules in one smart platform.
            </p>
          </div>

          <div className="col-lg-6 text-center">
            <img src={homepage} className="img-fluid" alt="Hero" />
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
