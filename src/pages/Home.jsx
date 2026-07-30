import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

import {
  FaUsers,
  FaUserCheck,
  FaClipboardCheck,
  FaCheckCircle,
  FaArrowRight,
  FaUserTie,
  FaPlus,
  FaList,
  FaStar
} from "react-icons/fa";

function Home() {

  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    getCandidates();
  }, []);

  async function getCandidates() {

    try {

      const response = await api.get("/candidates");

      setCandidates(response.data);

    }

    catch (error) {

      console.log(error);

    }

  }

  /* ===========================
      Dashboard Statistics
  ============================ */

  const totalCandidates = candidates.length;

  const shortlisted = candidates.filter(
    candidate => candidate.shortlisted
  ).length;

  const interview = candidates.filter(candidate =>
    candidate.status === "Interview" ||
    candidate.status === "Technical Round" ||
    candidate.status === "HR Round"
  ).length;

  const selected = candidates.filter(
    candidate => candidate.status === "Selected"
  ).length;

  const applied = candidates.filter(
    candidate => candidate.status === "Applied"
  ).length;

  return (

    <div className="home">

      {/* Banner */}

      <section className="dashboard-banner">

        <div className="banner-content">

          <span className="dashboard-tag">
            Recruitment Management System
          </span>

          <h1>
            Welcome Back,
            <br />
            Recruiter 👋
          </h1>

          <p>
            Manage candidates, interviews and hiring
            from one powerful recruitment dashboard.
          </p>

          <div className="hero-buttons">

            <Link
              to="/candidates"
              className="primary-btn"
            >
              View Candidates
            </Link>

            <Link
              to="/add-candidate"
              className="secondary-btn"
            >
              Add Candidate
            </Link>

          </div>

        </div>

        <div className="banner-image">

          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
            alt="Recruitment Dashboard"
          />

        </div>

      </section>

      {/* Dashboard Statistics */}

      <section className="dashboard-stats">

        <div className="dashboard-card">

          <FaUsers className="dashboard-icon" />

          <h2>{totalCandidates}</h2>

          <p>Total Candidates</p>

        </div>

        <div className="dashboard-card">

          <FaUserCheck className="dashboard-icon" />

          <h2>{shortlisted}</h2>

          <p>Shortlisted</p>

        </div>

        <div className="dashboard-card">

          <FaClipboardCheck className="dashboard-icon" />

          <h2>{interview}</h2>

          <p>Interview Round</p>

        </div>

        <div className="dashboard-card">

          <FaCheckCircle className="dashboard-icon" />

          <h2>{selected}</h2>

          <p>Selected</p>

        </div>

      </section>

      {/* Dashboard Content */}

      <section className="dashboard-content">

        {/* Hiring Pipeline */}

        <div className="pipeline-card">

          <h2>Hiring Pipeline</h2>

          <div className="pipeline-item">

            <span>Applied</span>

            <div className="progress">

              <div
                className="progress-bar"
                style={{
                  width: `${totalCandidates ? (applied / totalCandidates) * 100 : 0}%`
                }}
              ></div>

            </div>

            <span>{applied}</span>

          </div>

          <div className="pipeline-item">

            <span>Interview</span>

            <div className="progress">

              <div
                className="progress-bar interview"
                style={{
                  width: `${totalCandidates ? (interview / totalCandidates) * 100 : 0}%`
                }}
              ></div>

            </div>

            <span>{interview}</span>

          </div>

          <div className="pipeline-item">

            <span>Selected</span>

            <div className="progress">

              <div
                className="progress-bar selected"
                style={{
                  width: `${totalCandidates ? (selected / totalCandidates) * 100 : 0}%`
                }}
              ></div>

            </div>

            <span>{selected}</span>

          </div>

        </div>

        {/* Recent Candidates */}

        <div className="recent-card">

          <h2>Recent Candidates</h2>

          {candidates
            .slice(-3)
            .reverse()
            .map(candidate => (

              <div
                className="candidate-item"
                key={candidate.id}
              >

                <FaUserTie />

                <div>

                  <h4>{candidate.name}</h4>

                  <p>{candidate.position}</p>

                </div>

              </div>

            ))}

          <Link
            to="/candidates"
            className="view-all"
          >

            View All

            <FaArrowRight />

          </Link>

        </div>

      </section>

      {/* Quick Actions */}

      <section className="quick-actions">

        <h2>Quick Actions</h2>

        <div className="action-grid">

          <Link
            to="/add-candidate"
            className="action-card"
          >

            <FaPlus />

            <h3>Add Candidate</h3>

          </Link>

          <Link
            to="/candidates"
            className="action-card"
          >

            <FaList />

            <h3>Manage Candidates</h3>

          </Link>

          <Link
            to="/shortlisted"
            className="action-card"
          >

            <FaStar />

            <h3>Shortlisted</h3>

          </Link>

        </div>

      </section>

    </div>

  );

}

export default Home;