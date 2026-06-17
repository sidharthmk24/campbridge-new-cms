import { prisma } from "@/lib/prisma";

export default async function AdmissionEnquiriesPage() {
  const enquiries = await prisma.admissionEnquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Admission Enquiries</h1>
      <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-50 border-b border-zinc-200 text-zinc-600 font-medium">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Message</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {enquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500">
                    No admission enquiries found.
                  </td>
                </tr>
              ) : (
                enquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="hover:bg-zinc-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-zinc-900">{enquiry.name}</td>
                    <td className="px-6 py-4 text-zinc-600">{enquiry.email}</td>
                    <td className="px-6 py-4 text-zinc-600">{enquiry.phone}</td>
                    <td className="px-6 py-4 text-zinc-600">{enquiry.subject}</td>
                    <td className="px-6 py-4 text-zinc-600 max-w-[300px] truncate" title={enquiry.message}>
                      {enquiry.message}
                    </td>
                    <td className="px-6 py-4 text-zinc-600">
                      {new Date(enquiry.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
