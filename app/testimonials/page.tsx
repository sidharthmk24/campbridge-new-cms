import { createTestimonial, deleteRecord } from "@/app/actions";
import { prisma } from "@/lib/prisma";

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Testimonials</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Add Testimonial</h2>
          <form action={createTestimonial} className="flex flex-col gap-4 text-black">
            <textarea name="text" placeholder="Testimonial text" required className="border p-2 rounded h-24" />
            <input name="author" placeholder="Author (e.g., Parent of John)" required className="border p-2 rounded" />
            <button type="submit" className="bg-[#E31C22] text-white p-2 rounded font-medium hover:bg-[#c2181c] transition-colors">Add Testimonial</button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Existing Testimonials</h2>
          {testimonials.length === 0 ? <p className="text-gray-500">No testimonials found.</p> : (
            <ul className="flex flex-col gap-4">
              {testimonials.map(t => (
                <li key={t.id} className="flex justify-between items-start border-b border-gray-100 pb-3">
                  <div className="text-sm">
                    <p className="italic">"{t.text}"</p>
                    <p className="text-gray-500 mt-1">- {t.author}</p>
                  </div>
                  <form action={async () => { "use server"; await deleteRecord("testimonial", t.id, "/testimonials"); }}>
                    <button type="submit" className="text-red-500 text-sm hover:underline ml-4">Delete</button>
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
