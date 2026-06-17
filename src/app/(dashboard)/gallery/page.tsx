import { createGalleryImage, deleteRecord } from "@/app/(dashboard)/actions";
import { prisma } from "@/lib/prisma";

export default async function GalleryPage() {
  const images = await prisma.galleryImage.findMany({ orderBy: { createdAt: "desc" } });

  
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Add Gallery Image</h2>
          <form action={createGalleryImage} className="flex flex-col gap-4 text-black">
            <input name="imageFile" type="file" accept="image/*" className="border p-2 rounded bg-white text-sm" />
            <span className="text-xs text-gray-500 -mt-2">Or provide an image URL:</span>
            <input name="imageUrl" placeholder="Image URL (optional)" className="border p-2 rounded" />
            <button type="submit" className="bg-[#E31C22] text-white p-2 rounded font-medium hover:bg-[#c2181c] transition-colors">Add Image</button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm self-start">
          <h2 className="text-xl font-semibold mb-4">Existing Images</h2>
          {images.length === 0 ? <p className="text-gray-500">No images found.</p> : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {images.map(img => (
                <div key={img.id} className="relative group rounded overflow-hidden">
                  <img src={img.imageUrl} alt="Gallery" className="w-full h-24 object-cover" />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <form action={async () => { "use server"; await deleteRecord("galleryImage", img.id, "/gallery"); }}>
                      <button type="submit" className="text-white bg-red-500 px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

