import { useLocation, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";
import Webcam from "react-webcam";

function Details() {

  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state;

  const webcamRef = useRef(null);
  const [showCamera, setShowCamera] = useState(false);

  if (!employee) {
    return <h2>No Data Found</h2>;
  }

  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    navigate("/photo", { state: imageSrc });
  };

 return (
  <div className="details-page">
    <div className="container">

      <h2>Employee Details</h2>

      <p><strong>ID:</strong> {employee[3]}</p>
      <p><strong>Name:</strong> {employee[0]}</p>
      <p><strong>Position:</strong> {employee[1]}</p>
      <p><strong>City:</strong> {employee[2]}</p>
      <p><strong>Joining Date:</strong> {employee[4]}</p>
      <p><strong>Salary:</strong> {employee[5]}</p>

      <br />

      {!showCamera && (
        <button onClick={() => setShowCamera(true)}>
          Capture Photo
        </button>
      )}

      {showCamera && (
        <>
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={300}
          />
          <br />
          <button onClick={capturePhoto}>
            Take Picture
          </button>
        </>
      )}

    </div>
  </div>
);
}

export default Details;