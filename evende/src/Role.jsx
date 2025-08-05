export default function Role() {
  return (
    <div className="flex flex-col gap-8 items-center justify-center min-h-screen p-6">
      <h1 className="text-3xl font-bold">Who are you?</h1>

      <div className="flex flex-col md:flex-row gap-10 justify-center">
        {/* Client Card */}
        <div className="w-72 bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col items-center justify-center p-6 gap-5">
          <img
            src="/public/client.png"
            alt="Client image"
          />
          <a
            href="#"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300"
          >
            Client
          </a>
        </div>

        {/* Organizer Card */}
        <div className="w-72 bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col items-center justify-center p-6  gap-5">
          <img
            src="/public/organizer.png"
            alt="Organizer image"
          />
          <a
            href="#"
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300"
          >
            Organizer
          </a>
        </div>
      </div>
    </div>
  );
}
