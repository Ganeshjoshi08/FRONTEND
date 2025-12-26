import { useState } from "react";

export function Feedback() {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    feedback: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Feedback submitted:", formData);
    // Reset form
    setFormData({ firstName: "", email: "", feedback: "" });
  };

  return (
    <section className="container mx-auto px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-3xl bg-blue-600 px-8 py-12 md:px-16">
        <h2 className="mb-8 text-center text-white">Give Feedback</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <input
              type="text"
              placeholder="First name"
              value={formData.firstName}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
              className="rounded-lg border-2 border-white/30 bg-transparent px-4 py-3 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="rounded-lg border-2 border-white/30 bg-transparent px-4 py-3 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
              required
            />
          </div>

          <textarea
            placeholder="Feedback"
            value={formData.feedback}
            onChange={(e) =>
              setFormData({ ...formData, feedback: e.target.value })
            }
            rows={5}
            className="w-full rounded-lg border-2 border-white/30 bg-transparent px-4 py-3 text-white placeholder:text-white/70 focus:border-white focus:outline-none"
            required
          />

          <div className="flex justify-center">
            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-8 py-3 text-white transition-colors hover:bg-gray-800"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
