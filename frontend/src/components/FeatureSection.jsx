import "./FeatureSection.css";
import featureimg from "../assets/images/featureimg.png";

function FeatureSection() {
  return (
    <section className="feature-section">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-5 mb-lg-0">

            <img
              src={featureimg}
              alt="Appointment"
              className="img-fluid feature-img"
            />

          </div>

          <div className="col-lg-6">

            <h2 className="feature-title">
              Streamline your appointment scheduling process with our easy-to-use package features
            </h2>

            <p className="feature-text">
              Our package allows clients and site administrators to schedule
              appointments directly with it, eliminating the need for phone
              calls or emails. With just a few clicks, you can book and
              manage appointments, saving you time and hassle.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FeatureSection;