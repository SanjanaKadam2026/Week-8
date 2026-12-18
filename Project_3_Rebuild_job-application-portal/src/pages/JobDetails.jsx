import { useLocation, useParams, Link } from "react-router-dom";

function JobDetails() {
  const { slug } = useParams();
  const location = useLocation();

  const job = location.state?.job;

  if (!job || job.slug !== slug) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold">Job details unavailable</h2>
        <Link to="/jobs" className="text-blue-600 underline">
          Back to Jobs
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-4xl mx-auto p-6 mt-10 bg-white rounded-xl shadow">
      <h1 className="text-3xl font-bold">{job.title}</h1>

      <p className="text-gray-600 mt-3">{job.company_name}</p>

      <p className="mt-2">{job.location}</p>

      <div
        className="prose max-w-none mt-8"
        dangerouslySetInnerHTML={{ __html: job.description }}
      />

      <Link
        to="/apply"
        className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Apply Now
      </Link>
    </section>
  );
}

export default JobDetails;