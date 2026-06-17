import { createFaculty, deleteRecord } from "@/app/(dashboard)/actions";
import { prisma } from "@/lib/prisma";

export default async function FacultyShowcasePage() {
  const faculties = await prisma.faculty.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Faculty Showcase</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Add Faculty</h2>
          <form action={createFaculty} className="flex flex-col gap-4 text-black">
            <input name="name" placeholder="Name" required className="border p-2 rounded" />
            <input name="designation" placeholder="Designation" required className="border p-2 rounded" />
            <input name="exp" placeholder="Experience (e.g., 5 Years)" required className="border p-2 rounded" />
            <input name="quals" placeholder="Qualifications" required className="border p-2 rounded" />
            <input name="imageFile" type="file" accept="image/*" className="border p-2 rounded bg-white text-sm" />
            <span className="text-xs text-gray-500 -mt-2">Or provide an image URL:</span>
            <input name="image" placeholder="Image URL (optional)" className="border p-2 rounded" />
            <button type="submit" className="bg-[#E31C22] text-white p-2 rounded font-medium hover:bg-[#c2181c] transition-colors">Add Faculty</button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Existing Faculties</h2>
          {faculties.length === 0 ? <p className="text-gray-500">No faculties found.</p> : (
            <ul className="flex flex-col gap-3">
              {faculties.map(f => (
                <li key={f.id} className="flex gap-4 items-center border-b border-gray-100 pb-3">
                  {f.image && (
                    <img src={f.image} alt={f.name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
                  )}
                  <div className="text-sm flex-1">
                    <strong>{f.name}</strong> - <span className="text-gray-500">{f.designation}</span>
                  </div>
                  <form action={async () => { "use server"; await deleteRecord("faculty", f.id, "/faculty-showcase"); }}>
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

