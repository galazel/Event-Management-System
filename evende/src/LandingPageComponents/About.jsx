import about from "../assets/about.json";

export default function About() {
  return (
    <div className="flex flex-col m-auto items-center gap-10">
      <div>
        <h1>What we do?</h1>
      </div>

      <div className="flex flex-row gap-2">
        {
        about.map((item, index) => 
        {
          return (
            <a
              key={index}  
            href="#"
              className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <img
                className="object-cover w-full rounded-t-lg h-96 md:h-auto md:w-48 md:rounded-none md:rounded-s-lg"
                src={item.photo}
                alt=""
              ></img>
              <div className="flex flex-col justify-between p-4 leading-normal">
                <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  Noteworthy technology acquisitions 2021
                </h5>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            </a>
          );
        })}
      </div>
      <div>
        <p className="w-300 text-center">
          At Evende, we help people discover, book, and create events—all in one
          place. Whethere you're someone looking to attend a seminar, workshop,
          or conference, or you're an organizer ready to host your own event, we
          provide tools to make it happen—easily and efficiently
        </p>
      </div>
    </div>
  );
}
