import { createTestimonial, deleteRecord } from "@/app/(dashboard)/actions";
import { prisma } from "@/lib/prisma";
import { StarRatingPicker } from "@/components/StarRatingPicker";

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Testimonials</h1>
      <p className="text-slate-500 text-sm mb-8">Add and manage testimonials displayed on the website.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ── Add Form ── */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-5 text-slate-800">Add Testimonial</h2>
          <form action={createTestimonial} className="flex flex-col gap-4">

            {/* Testimonial text */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">
                Testimonial Text <span className="text-red-500">*</span>
              </label>
              <textarea
                name="text"
                placeholder="What did they say about Cambridge?"
                required
                rows={4}
                className="border border-slate-200 bg-slate-50 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#E31C22] focus:ring-2 focus:ring-[#E31C22]/10 transition-all resize-none"
              />
            </div>

            {/* Author */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">
                Author <span className="text-red-500">*</span>
              </label>
              <input
                name="author"
                placeholder="e.g. Parent of Aron, Class 8"
                required
                className="border border-slate-200 bg-slate-50 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#E31C22] focus:ring-2 focus:ring-[#E31C22]/10 transition-all"
              />
            </div>

            {/* Star Rating Picker (client component) */}
            <StarRatingPicker />

            {/* Submit */}
            <button
              type="submit"
              className="mt-1 w-full bg-[#E31C22] hover:bg-[#c2181c] active:bg-[#a01015] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Testimonial
            </button>
          </form>
        </div>

        {/* ── Existing List ── */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-5 text-slate-800">
            Existing Testimonials
            <span className="ml-2 text-sm font-normal text-slate-400">({testimonials.length})</span>
          </h2>

          {testimonials.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <svg className="w-7 h-7 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-500">No testimonials yet</p>
              <p className="text-xs text-slate-400 mt-1">Add your first testimonial using the form.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {testimonials.map((t) => (
                <li key={t.id} className="p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all">
                  {/* Stars row */}
                  <div className="flex gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg key={star} viewBox="0 0 24 24" width={16} height={16}>
                        <path
                          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                          fill={star <= (t.rating ?? 5) ? "#F97316" : "none"}
                          stroke={star <= (t.rating ?? 5) ? "#F97316" : "#CBD5E1"}
                          strokeWidth={1.5}
                          strokeLinejoin="round"
                        />
                      </svg>
                    ))}
                    <span className="ml-1.5 text-xs text-slate-400 font-medium">{t.rating ?? 5}/5</span>
                  </div>

                  {/* Text & author */}
                  <p className="text-sm text-slate-700 leading-relaxed italic mb-1.5">"{t.text}"</p>
                  <p className="text-xs text-slate-500 font-medium">— {t.author}</p>

                  {/* Delete */}
                  <div className="flex justify-end mt-3">
                    <form action={async () => { "use server"; await deleteRecord("testimonial", t.id, "/testimonials"); }}>
                      <button
                        type="submit"
                        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-red-500 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-all"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={13} height={13}>
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                        </svg>
                        Delete
                      </button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}
