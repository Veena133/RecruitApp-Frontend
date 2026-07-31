import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../services/api";
import { getLoggedInUser, isAdminUser, handleAdminAccessDenied } from "../utils/roleUtils";

function EditCandidate() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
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
    skills: ""
  });

  useEffect(() => {
    const user = getLoggedInUser();

    if (!user) {
      navigate("/login");
      return;
    }

    if (!isAdminUser()) {
      handleAdminAccessDenied({
        navigate,
        shouldRedirect: true,
        delay: 1800,
      });
      return;
    }

    getCandidate();
  }, [id, navigate]);

  async function getCandidate() {
    try {
      const response = await api.get(`/candidates/${id}`);

      setFormData({
        ...response.data,
        shortlisted: response.data.shortlisted ?? false,
        skills: Array.isArray(response.data.skills)
          ? response.data.skills.join(", ")
          : "",
      });
    } catch (error) {
      console.log(error);
      toast.error("Failed to load candidate details!");
    }
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isAdminUser()) {
      handleAdminAccessDenied({
        navigate,
        shouldRedirect: false,
        delay: 1800,
      });
      return;
    }

    try {
      const updatedCandidate = {
        ...formData,
        shortlisted: formData.shortlisted,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== ""),
      };

      await api.put(`/candidates/${id}`, updatedCandidate);

      toast.success("Candidate updated successfully!");

      setTimeout(() => {
        navigate("/candidates");
      }, 1500);
    } catch (error) {
      console.log(error);
      toast.error("Failed to update candidate!");
    }
  }

  return (
    <div className="form-page">
      <div className="form-card">

        <h1>Edit Candidate</h1>

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Candidate Name</label>
              <input
                type="text"
                name="name"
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
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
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
                value={formData.image}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full">
              <label>Description</label>
              <textarea
                name="description"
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
              <label>Shortlisted</label>

              <div className="toggle-wrapper">
                <label className="switch">
                  <input
                    type="checkbox"
                    name="shortlisted"
                    checked={!!formData.shortlisted}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        shortlisted: e.target.checked,
                      }))
                    }
                  />
                  <span className="slider"></span>
                </label>

                <span className="toggle-text">
                  {formData.shortlisted ? "Yes" : "No"}
                </span>
              </div>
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
              Update Candidate
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditCandidate;