import { useDispatch, useSelector } from "react-redux";
import { removeShortlisted } from "../features/shortlistedSlice";
import CandidateCard from "../components/CandidateCard";

function Shortlisted() {

  const dispatch = useDispatch();

  const shortlisted = useSelector(
    state => state.shortlisted
  );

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
                onRemove={(id) =>
                  dispatch(removeShortlisted(id))
                }
              />

            ))}

          </div>

        )
      }

    </div>

  );

}

export default Shortlisted;