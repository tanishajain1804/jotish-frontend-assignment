import { useLocation } from "react-router-dom";

function PhotoResults() {

  const location = useLocation();
  const image = location.state;

  if (!image) {
    return <h2>No Image Captured</h2>;
  }

  return (
  <div className="photo-page">
    <div className="container" style={{ textAlign: "center" }}>

      <h2>Captured Photo</h2>

      <img
        src={image}
        alt="Captured"
        width="400"
        style={{
          borderRadius: "12px",
          marginTop: "20px"
        }}
      />

    </div>
  </div>
);
}

export default PhotoResults;