import { useState } from "react";

function Apply() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      position: "",
      message: "",
    });
  };

  return (
    <section className="max-w-xl mx-auto p-6 my-12 bg-white shadow rounded-xl">
      <h1 className="text-3xl font-bold mb-6">Job Application Form</h1>

      {submitted && (
        <p className="bg-green-100 text-green-700 p-3 rounded mb-4">
          Application submitted successfully!
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          required
          pattern="[0-9]{10}"
          title="Enter a 10-digit phone number"
          className="w-full border p-3 rounded"
        />

        <input
          name="position"
          value={form.position}
          onChange={handleChange}
          placeholder="Position Applying For"
          required
          className="w-full border p-3 rounded"
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Why should we hire you?"
          rows="4"
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
        >
          Submit Application
        </button>
      </form>
    </section>
  );
}

export default Apply;