export default function Home() {
  return (
    <div className="p-8 flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Welcome to Cambridge CMS</h1>
      <p className="text-zinc-600">
        Select a section from the sidebar to manage content.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {/* Dashboard quick stats placeholder */}
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm">
          <h3 className="text-sm font-medium text-zinc-500">Total Notices</h3>
          <p className="text-3xl font-semibold mt-2">12</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm">
          <h3 className="text-sm font-medium text-zinc-500">Pending Enquiries</h3>
          <p className="text-3xl font-semibold mt-2">5</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-zinc-200 shadow-sm">
          <h3 className="text-sm font-medium text-zinc-500">Gallery Items</h3>
          <p className="text-3xl font-semibold mt-2">48</p>
        </div>
      </div>
    </div>
  );
}
