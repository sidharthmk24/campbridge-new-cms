import { createNotice, deleteRecord } from "@/app/(dashboard)/actions";
import { prisma } from "@/lib/prisma";

export default async function NoticeBoardPage() {
  const notices = await prisma.notice.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Notice Board</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Add New Notice</h2>
          <form action={createNotice} className="flex flex-col gap-4 text-black">
            <input name="title" placeholder="Notice Title" required className="border p-2 rounded" />
            <input name="date" placeholder="Date (e.g., Apr 2026)" required className="border p-2 rounded" />
            <input name="imageFile" type="file" accept="image/*" className="border p-2 rounded bg-white text-sm" />
            <span className="text-xs text-gray-500 -mt-2">Or provide an image URL:</span>
            <input name="image" placeholder="Image URL (optional)" className="border p-2 rounded" />
            <button type="submit" className="bg-[#E31C22] text-white p-2 rounded font-medium hover:bg-[#c2181c] transition-colors">Add Notice</button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Existing Notices</h2>
          {notices.length === 0 ? <p className="text-gray-500">No notices found.</p> : (
            <ul className="flex flex-col gap-3">
              {notices.map(notice => (
                <li key={notice.id} className="flex gap-4 items-center border-b border-gray-100 pb-3">
                  {notice.image && (
                    <img src={notice.image} alt={notice.title} className="w-16 h-12 rounded object-cover border border-gray-200" />
                  )}
                  <div className="text-sm flex-1">
                    <strong>{notice.title}</strong> <br/><span className="text-gray-500">{notice.date}</span>
                  </div>
                  <form action={async () => { "use server"; await deleteRecord("notice", notice.id, "/notice-board"); }}>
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

