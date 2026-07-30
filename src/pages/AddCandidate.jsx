import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function AddCandidate() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    education: "",
    location: "",
    status: "",
    expectedSalary: "",
    noticePeriod: "",
    rating: "",
    image: "",
    description: "",
    shortlisted: false,
    skills: "" // Changed from [] to ""
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {

      const candidateData = {
        ...formData,
        skills: formData.skills
          .split(",")
          .map(skill => skill.trim())
          .filter(skill => skill !== "")
      };

      await api.post(
        "/candidates",
        candidateData
      );

      toast.success("Candidate added successfully");
      navigate("/candidates");

    } catch (error) {

      console.log(error);

      toast.error("Something went wrong!");

    }
  }

  return (
    <div className="form-page">
      <div className="form-card">

        <h1>Add Candidate</h1>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Candidate Name</label>
              <input
                type="text"
                name="name"
                placeholder="Candidate Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Position</label>
              <input
                type="text"
                name="position"
                placeholder="Position"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Experience</label>
              <input
                type="text"
                name="experience"
                placeholder="Experience"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Education</label>
              <input
                type="text"
                name="education"
                placeholder="Education"
                value={formData.education}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <option value="">Select Status</option>
                <option>Applied</option>
                <option>Screening</option>
                <option>Interview</option>
                <option>Technical Round</option>
                <option>HR Round</option>
                <option>Selected</option>
                <option>Joined</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label>Expected Salary</label>
              <input
                type="number"
                name="expectedSalary"
                placeholder="Expected Salary"
                value={formData.expectedSalary}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Notice Period</label>
              <input
                type="text"
                name="noticePeriod"
                placeholder="Notice Period"
                value={formData.noticePeriod}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Rating</label>
              <input
                type="number"
                name="rating"
                min="0"
                max="5"
                step="0.1"
                placeholder="Rating"
                value={formData.rating}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full">
              <label>Image URL</label>
              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full">
              <label>Skills</label>
              <input
                type="text"
                name="skills"
                placeholder="React, Java, SQL..."
                value={formData.skills}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full">
              <label>
                <input
                  type="checkbox"
                  name="shortlisted"
                  checked={formData.shortlisted}
                  onChange={handleChange}
                />
                {" "}Shortlisted
              </label>
            </div>

          </div>

          <div className="form-buttons">

            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/candidates")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-btn"
            >
              Add Candidate
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddCandidate;