import { createAchievement, deleteRecord } from "@/app/(dashboard)/actions";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { ImageUploadZone } from "@/components/ImageUploadZone";

export default async function StudentAchievementPage() {
  const achievements = await prisma.achievement.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-1">Student Achievement</h1>
      <p className="text-slate-500 text-sm mb-8">Add and manage student achievements shown on the website.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ── Add Form ── */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-5 text-slate-800">Add Achievement</h2>
          <form action={createAchievement} className="flex flex-col gap-4">

            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">Title <span className="text-red-500">*</span></label>
              <input
                name="title"
                placeholder="e.g. National Science Olympiad Winner"
                required
                className="border border-slate-200 bg-slate-50 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#E31C22] focus:ring-2 focus:ring-[#E31C22]/10 transition-all"
              />
            </div>

            {/* Image Upload (Visual Feedback Component) */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-600">Achievement Image</label>

              <ImageUploadZone name="imageFile" />

              {/* Fallback URL */}
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-[11px] text-slate-400 uppercase tracking-wider">or use URL</span>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <input
                name="image"
                placeholder="https://example.com/image.jpg"
                className="border border-slate-200 bg-slate-50 rounded-lg px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#E31C22] focus:ring-2 focus:ring-[#E31C22]/10 transition-all"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-1 w-full bg-[#E31C22] hover:bg-[#c2181c] active:bg-[#a01015] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={16} height={16}>
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Achievement
            </button>
          </form>
        </div>

        {/* ── Existing List ── */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className="text-lg font-semibold mb-5 text-slate-800">
            Existing Achievements
            <span className="ml-2 text-sm font-normal text-slate-400">({achievements.length})</span>
          </h2>

          {achievements.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <svg className="w-7 h-7 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-500">No achievements yet</p>
              <p className="text-xs text-slate-400 mt-1">Add your first achievement using the form.</p>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {achievements.map(ach => (
                <li key={ach.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all">
                  {/* Thumbnail */}
                  {ach.image && (
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0 relative">
                      <Image
                        src={ach.image}
                        alt={ach.title}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0 flex items-center">
                    <p className="text-sm font-semibold text-slate-800 truncate">{ach.title}</p>
                  </div>

                  {/* Delete */}
                  <form action={async () => { "use server"; await deleteRecord("achievement", ach.id, "/student-achievement"); }}>
                    <button
                      type="submit"
                      className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                      title="Delete"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15}>
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}
