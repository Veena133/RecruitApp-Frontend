import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import { isAdminUser } from "../utils/roleUtils";

function CandidateDetails() {

  const { id } = useParams();
  const isAdmin = isAdminUser();

  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    getCandidate();
  }, [id]);

  async function getCandidate() {
    try {

      const response = await api.get(`/candidates/${id}`);

      setCandidate(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  if (!candidate) {
    return <h2>Loading...</h2>;
  }

  const isShortlisted = candidate?.shortlisted === true || candidate?.shortlisted === "true";

  return (

    <div className="details-page">

      <div className="details-card">

        <div className="details-banner">

          <img
            src={candidate.image}
            alt={candidate.name}
          />

          <h1>{candidate.name}</h1>

          <p>{candidate.position}</p>

        </div>

        <div className="details-content">

          <div className="details-grid">

            <div className="detail-box">
              <h3>Email</h3>
              <p>{candidate.email}</p>
            </div>

            <div className="detail-box">
              <h3>Phone</h3>
              <p>{candidate.phone}</p>
            </div>

            <div className="detail-box">
              <h3>Experience</h3>
              <p>{candidate.experience}</p>
            </div>

            <div className="detail-box">
              <h3>Education</h3>
              <p>{candidate.education}</p>
            </div>

            <div className="detail-box">
              <h3>Location</h3>
              <p>{candidate.location}</p>
            </div>

            <div className="detail-box">
              <h3>Status</h3>
              <p>{candidate.status}</p>
            </div>

            <div className="detail-box">
              <h3>Expected Salary</h3>
              <p>₹ {candidate.expectedSalary}</p>
            </div>

            <div className="detail-box">
              <h3>Notice Period</h3>
              <p>{candidate.noticePeriod}</p>
            </div>

            <div className="detail-box">
              <h3>Rating</h3>
              <p>⭐ {candidate.rating}</p>
            </div>

            <div className="detail-box">
              <h3>Shortlisted</h3>
              <p>
                {isShortlisted ? "✅ Yes" : "✗ No"}
              </p>
            </div>

          </div>

          <div className="description">

            <h3>About Candidate</h3>

            <p>{candidate.description}</p>

          </div>

          <div className="skills-section">

            <h3>Skills</h3>

            <div className="skill-list">

              {candidate.skills.map((skill, index) => (

                <span
                  key={index}
                  className="skill"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

          <div className="details-buttons">

            <Link
              to="/candidates"
              className="back-btn"
            >
              ← Back
            </Link>

            {isAdmin && (
              <Link
                to={`/edit-candidate/${candidate.id}`}
                className="edit-btn"
              >
                Edit Candidate
              </Link>
            )}

          </div>

        </div>

      </div>

    </div>

  );

}

export default CandidateDetails;