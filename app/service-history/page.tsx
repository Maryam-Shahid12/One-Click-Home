
const pastServices = [
  {
    id: '1',
    service: 'Plumbing',
    provider: 'John Doe',
    date: '2023-10-26',
    status: 'Completed',
  },
  {
    id: '2',
    service: 'Electrical',
    provider: 'Jane Smith',
    date: '2023-10-20',
    status: 'Completed',
  },
  {
    id: '3',
    service: 'Carpentry',
    provider: 'Bob Johnson',
    date: '2023-10-15',
    status: 'Completed',
  },
];

export default function ServiceHistoryPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="container mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Service History</h2>
        <div className="bg-gray-900 p-8 rounded-lg shadow-lg">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-4">Service</th>
                <th className="py-4">Provider</th>
                <th className="py-4">Date</th>
                <th className="py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {pastServices.map((job) => (
                <tr key={job.id} className="border-b border-gray-700">
                  <td className="py-4">{job.service}</td>
                  <td className="py-4">{job.provider}</td>
                  <td className="py-4">{job.date}</td>
                  <td className="py-4">
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full">
                      {job.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
