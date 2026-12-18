import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24 text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
        Find Your Dream Job
      </h1>

      <p className="mt-6 text-gray-600 text-lg">
        Explore opportunities and take the next step in your career.
      </p>

      <Link
        to="/jobs"
        className="inline-block mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
      >
        Explore Jobs
      </Link>
    </section>
  );
}

export default Home;