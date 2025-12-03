import React, { useState } from "react";
import "./Popup.css";

const Popup = ({ isOpen, onClose, movie }) => {
  const [showDetails, setShowDetails] = useState({
    cinemaLocation: "PVR Cinemas, Phoenix Mall",
    startTime: "",
    availableSeats: 120,
  });

  if (!isOpen) return null;
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: movie.Title,
      description: movie.Plot || "Description not available",
      duration: parseInt(movie.Runtime) || 120,
      genre: movie.Genre ? movie.Genre.split(", ") : ["Unknown"],
      language: movie.Language || "English",
      showdetails: [showDetails],
    };

    try {
      const response = await fetch(
        `${process.env.REACT_APP_MOVIES_SERVICE_API}/movies`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        onClose();
        alert("Movie show details added successfully!");
      } else {
        throw new Error("Failed to add movie show details");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add movie show details");
    }
  };

  const formatDateForInput = (isoString) => {
    if (!isoString) return "";
    return new Date(isoString).toISOString().slice(0, 16);
  };

  // const [showDetails, setShowDetails] = useState({
  //   cinemaLocation: "PVR Cinemas, Phoenix Mall",
  //   startTime: "",
  //   availableSeats: 120,
  // });

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-button" onClick={onClose}>
          ×
        </button>
        <h2>{movie.Title}</h2>
        <p>Year: {movie.Year}</p>
        <p>Type: {movie.Type}</p>
        <p>IMDB ID: {movie.imdbID}</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cinemaLocation">Cinema Location:</label>
            <input
              type="text"
              id="cinemaLocation"
              value={showDetails.cinemaLocation}
              onChange={(e) =>
                setShowDetails({
                  ...showDetails,
                  cinemaLocation: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="startTime">Start Time:</label>
            <input
              type="datetime-local"
              id="startTime"
              value={formatDateForInput(showDetails.startTime)}
              onChange={(e) =>
                setShowDetails({
                  ...showDetails,
                  startTime: new Date(e.target.value).toISOString(),
                })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="availableSeats">Available Seats:</label>
            <input
              type="number"
              id="availableSeats"
              value={showDetails.availableSeats}
              onChange={(e) =>
                setShowDetails({
                  ...showDetails,
                  availableSeats: parseInt(e.target.value),
                })
              }
              required
            />
          </div>

          <button type="submit" className="add-button">
            Add Show Details
          </button>
        </form>
      </div>
    </div>
  );
};

export default Popup;
