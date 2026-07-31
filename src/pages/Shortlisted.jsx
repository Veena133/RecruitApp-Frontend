import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import api from "../services/api";
import { removeShortlisted } from "../features/shortlistedSlice";
import CandidateCard from "../components/CandidateCard";

function Shortlisted() {

  const dispatch = useDispatch();

  const shortlisted = useSelector(
    state => state.shortlisted
  );

  async function handleRemove(id) {
    try {
      await api.patch(`/candidates/${id}`, {
        shortlisted: false
      });

      dispatch(removeShortlisted(id));
    } catch (error) {
      console.log(error);
      toast.error("Failed to update shortlist status.");
    }
  }

  return (

    <div className="shortlisted-container">

      <h1 className="page-title">
        Shortlisted Candidates
      </h1>

      {
        shortlisted.length === 0 ? (

          <div className="empty-shortlisted">

            <h2>No Shortlisted Candidates</h2>

            <p>
              Add candidates from the Candidates page.
            </p>

          </div>

        ) : (

          <div className="shortlisted-grid">

            {shortlisted.map(candidate => (

              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                isShortlisted={true}
                onRemove={handleRemove}
              />

            ))}

          </div>

        )
      }

    </div>

  );

}

export default Shortlisted;