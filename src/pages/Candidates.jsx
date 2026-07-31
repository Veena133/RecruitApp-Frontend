import { useEffect, useState } from "react";
import api from "../services/api";
import CandidateCard from "../components/CandidateCard";
import CandidateFilters from "../components/CandidateFilters";
import { Link } from "react-router-dom";
import { isAdminUser } from "../utils/roleUtils";

function Candidates() {

  const [candidates, setCandidates] = useState([]);

  const [search, setSearch] = useState("");
  const [skill, setSkill] = useState("");
  const [experience, setExperience] = useState("");
  const [location, setLocation] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const candidatesPerPage = 6;
  const isAdmin = isAdminUser();

  useEffect(() => {
    getCandidates();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, skill, experience, location]);

  async function getCandidates() {
    try {
      const response = await api.get("/candidates");
      setCandidates(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteCandidate(id) {
    try {

      await api.delete(`/candidates/${id}`);

      setCandidates(
        candidates.filter(
          candidate => candidate.id !== id
        )
      );

    } catch (error) {
      console.log(error);
    }
  }

  const filteredCandidates = candidates.filter(candidate => {

    const matchSearch =
      candidate.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchSkill =
      skill === "" ||
      candidate.skills?.includes(skill);

    const years = parseInt(candidate.experience);

    let matchExperience = true;

    if (experience === "0-1") {
      matchExperience = years >= 0 && years <= 1;
    }

    else if (experience === "2-3") {
      matchExperience = years >= 2 && years <= 3;
    }

    else if (experience === "4-5") {
      matchExperience = years >= 4 && years <= 5;
    }

    else if (experience === "6+") {
      matchExperience = years >= 6;
    }

    const matchLocation =
      location === "" ||
      candidate.location === location;

    return (

      matchSearch &&
      matchSkill &&
      matchExperience &&
      matchLocation

    );

  });

  // Pagination Logic

  const indexOfLastCandidate =
    currentPage * candidatesPerPage;

  const indexOfFirstCandidate =
    indexOfLastCandidate - candidatesPerPage;

  const currentCandidates =
    filteredCandidates.slice(
      indexOfFirstCandidate,
      indexOfLastCandidate
    );

  const totalPages =
    Math.ceil(
      filteredCandidates.length /
      candidatesPerPage
    );

  return (

    <div className="candidates-page">

      <div className="candidates-header">

        <div>

          <h1>All Candidates</h1>

          <p>
            Manage and track your recruitment pipeline.
          </p>

        </div>

        {isAdmin && (
          <Link
            to="/add-candidate"
            className="primary-btn"
          >
            + Add Candidate
          </Link>
        )}

      </div>

      <CandidateFilters

        search={search}
        setSearch={setSearch}

        skill={skill}
        setSkill={setSkill}

        experience={experience}
        setExperience={setExperience}

        location={location}
        setLocation={setLocation}

      />

      {filteredCandidates.length === 0 ? (

        <div className="no-data">

          <h2>No Candidates Found</h2>

          <p>
            Try changing your filters.
          </p>

        </div>

      ) : (

        <>

          <div className="candidate-grid">

            {currentCandidates.map(candidate => (

              <CandidateCard

                key={candidate.id}

                candidate={candidate}

                onDelete={deleteCandidate}

              />

            ))}

          </div>

          {totalPages > 1 && (

            <div className="pagination">

              <button

                disabled={currentPage === 1}

                onClick={() =>
                  setCurrentPage(currentPage - 1)
                }

              >
                Previous
              </button>

              {[...Array(totalPages)].map((_, index) => (

                <button

                  key={index}

                  className={
                    currentPage === index + 1
                      ? "active-page"
                      : ""
                  }

                  onClick={() =>
                    setCurrentPage(index + 1)
                  }

                >
                  {index + 1}
                </button>

              ))}

              <button

                disabled={
                  currentPage === totalPages
                }

                onClick={() =>
                  setCurrentPage(currentPage + 1)
                }

              >
                Next
              </button>

            </div>

          )}

        </>

      )}

    </div>

  );

}

export default Candidates;