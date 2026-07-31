import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import api from "../services/api";
import { addShortlisted } from "../features/shortlistedSlice";
import { getLoggedInUser, isAdminUser, handleAdminAccessDenied } from "../utils/roleUtils";

function CandidateCard({
  candidate,
  onDelete,
  isShortlisted = false,
  onRemove
}) {
  const user = getLoggedInUser();
  const isAdmin = isAdminUser();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  async function handleShortlist() {
    try {
      const response = await api.patch(`/candidates/${candidate.id}`, {
        shortlisted: true
      });

      dispatch(addShortlisted(response.data));
    } catch (error) {
      console.log(error);
      toast.error("Failed to update shortlist status.");
    }
  }

  return (

    <div className="candidate-card">

      <div className="card-top">

        <img
          src={candidate.image}
          alt={candidate.name}
        />

      </div>

      <div className="card-body">

        <h3>{candidate.name}</h3>

        <div className="info">

          <p>
            <strong>Position:</strong> {candidate.position}
          </p>

          <p>
            <strong>Location:</strong> {candidate.location}
          </p>

          <p>
            <strong>Experience:</strong> {candidate.experience}
          </p>

        </div>

        <div className="rating">
          ⭐ {candidate.rating}/5
        </div>

        <div
          className={`status ${candidate.status
            .toLowerCase()
            .replace(/\s+/g, "-")}`}
        >
          {candidate.status}
        </div>

        <div className="skills">

          {candidate.skills?.map((skill, index) => (

            <span
              key={index}
              className="skill"
            >
              {skill}
            </span>

          ))}

        </div>

        <div className="card-buttons">

          <Link
            to={`/candidates/${candidate.id}`}
            className="view-btn"
          >
            View
          </Link>

          {user && !isShortlisted && (
            <>
              {isAdmin && (
                <>
                  <Link
                    to={`/edit-candidate/${candidate.id}`}
                    className="edit-btn"
                  >
                    Edit
                  </Link>

                  <button
                    className="delete-btn"
                    onClick={() => {
                      if (!isAdmin) {
                        handleAdminAccessDenied({ navigate, shouldRedirect: false, delay: 1800 });
                        return;
                      }

                      onDelete(candidate.id);
                    }}
                  >
                    Delete
                  </button>
                </>
              )}

              <button
                className="shortlist-btn"
                onClick={handleShortlist}
              >
                Shortlist
              </button>
            </>
          )}

          {isShortlisted && (

            <button
              className="delete-btn"
              onClick={() =>
                onRemove(candidate.id)
              }
            >
              Remove
            </button>

          )}

        </div>

      </div>

    </div>

  );

}

export default CandidateCard;