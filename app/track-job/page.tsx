
export default function TrackJobPage() {
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="bg-gray-900 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Track Your Job</h2>
        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Plumbing Service</h3>
            <p className="text-orange-500">Job ID: 12345</p>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 h-full w-1 bg-orange-500"></div>
            <div className="ml-4">
              <div className="mb-4">
                <p className="font-bold">Pending</p>
                <p className="text-sm text-gray-400">Your request has been received.</p>
              </div>
              <div className="mb-4">
                <p className="font-bold">Confirmed</p>
                <p className="text-sm text-gray-400">A service provider has been assigned.</p>
              </div>
              <div className="mb-4">
                <p className="font-bold">In Progress</p>
                <p className="text-sm text-gray-400">The service provider is on the way.</p>
              </div>
              <div>
                <p className="font-bold">Completed</p>
                <p className="text-sm text-gray-400">The job has been completed.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
