import NavigationBar from "./NavigationBar";

export default function Hero() {
  return (
    <div className="flex flex-col m-auto">
      <NavigationBar />
      <div className="flex flex-col items-center py-80 gap-2">
        <h2 className="text-blue-500 text-6xl">Your Event, Perfectly Planned and Seamlessly Booked</h2>
        <p>
          From conferences to community nights, we handle the details—so you can
          focus on moments that that matter. Book in minutes, manage in one
          place.
        </p>
        <button className="bg-blue-200 p-1">Get Started</button>
      </div>
    </div>
  );
}
