function CandidateFilters({

  search,
  setSearch,

  skill,
  setSkill,

  experience,
  setExperience,

  location,
  setLocation,

}) {

  return (

    <div className="filters-container">

      <h2>Filter Candidates</h2>

      <div className="filter-grid">

        {/* Search */}

        <div className="filter-group">

          <label>Search Candidate</label>

          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        {/* Skills */}

        <div className="filter-group">

          <label>Skills</label>

          <select
            value={skill}
            onChange={(e) =>
              setSkill(e.target.value)
            }
          >

            <option value="">
              All Skills
            </option>

            <option>React</option>

            <option>Java</option>

            <option>Python</option>

            <option>JavaScript</option>

            <option>Node.js</option>

            <option>Express.js</option>

            <option>MongoDB</option>

            <option>MySQL</option>

            <option>Spring Boot</option>

            <option>HTML</option>

            <option>CSS</option>

          </select>

        </div>

        {/* Experience */}

        <div className="filter-group">

          <label>Experience</label>

          <select
            value={experience}
            onChange={(e) =>
              setExperience(e.target.value)
            }
          >

            <option value="">
              All Experience
            </option>

            <option>0-1</option>

            <option>2-3</option>

            <option>4-5</option>

            <option>6+</option>

          </select>

        </div>

        {/* Location */}

        <div className="filter-group">

          <label>Location</label>

          <select
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          >

            <option value="">
              All Locations
            </option>

            <option>Hyderabad</option>

            <option>Bangalore</option>

            <option>Chennai</option>

            <option>Pune</option>

            <option>Delhi</option>

            <option>Noida</option>

          </select>

        </div>


        {/* Reset */}

        <div className="filter-group reset-group">

          <button
            className="reset-btn"
            onClick={() => {

              setSearch("");

              setSkill("");

              setExperience("");

              setLocation("");

            }}
          >

            Reset Filters

          </button>

        </div>

      </div>

    </div>

  );

}

export default CandidateFilters;