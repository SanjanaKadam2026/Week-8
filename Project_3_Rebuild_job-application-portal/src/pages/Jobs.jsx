import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(
          "https://www.arbeitnow.com/api/job-board-api"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch jobs");
        }

        const result = await response.json();
        setJobs(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.location} ${job.company_name}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <p className="text-center mt-20">Loading jobs...</p>;
  }

  if (error) {
    return <p className="text-center mt-20 text-red-600">{error}</p>;
  }

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Available Jobs</h1>

      <input
        type="text"
        placeholder="Search job title, company or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-3 mb-8"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {filteredJobs.map((job) => (
          <div key={job.slug} className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold">{job.title}</h2>

            <p className="text-gray-600 mt-2">
              {job.company_name}
            </p>

            <p className="text-gray-500 mt-2">
              {job.location || "Location not specified"}
            </p>

            <p className="text-sm text-blue-600 mt-2">
              {job.remote ? "Remote" : "On-site / Location-based"}
            </p>

            <Link
              to={`/jobs/${encodeURIComponent(job.slug)}`}
              state={{ job }}
              className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No jobs found.
        </p>
      )}
    </section>
  );
}

export default Jobs;