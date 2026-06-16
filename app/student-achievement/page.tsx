import { createAchievement, deleteRecord } from "@/app/actions";
import { prisma } from "@/lib/prisma";

export default async function StudentAchievementPage() {
  const achievements = await prisma.achievement.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Student Achievement</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Add Achievement</h2>
          <form action={createAchievement} className="flex flex-col gap-4 text-black">
            <input name="title" placeholder="Title" required className="border p-2 rounded" />
            <textarea name="description" placeholder="Description" required className="border p-2 rounded h-24" />
            <input name="image" placeholder="Image URL (optional)" className="border p-2 rounded" />
            <button type="submit" className="bg-[#E31C22] text-white p-2 rounded font-medium hover:bg-[#c2181c] transition-colors">Add Achievement</button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Existing Achievements</h2>
          {achievements.length === 0 ? <p className="text-gray-500">No achievements found.</p> : (
            <ul className="flex flex-col gap-3">
              {achievements.map(ach => (
                <li key={ach.id} className="flex justify-between items-center border-b border-gray-100 pb-2">
                  <div className="text-sm"><strong>{ach.title}</strong></div>
                  <form action={async () => { "use server"; await deleteRecord("achievement", ach.id, "/student-achievement"); }}>
                    <button type="submit" className="text-red-500 text-sm hover:underline">Delete</button>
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
