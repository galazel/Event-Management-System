import services from "../assets/services.json";

export default function Services() {
  return (
    <div className="flex flex-col m-auto items-center gap-10">
      <div>
        <h1>Services</h1>
      </div>
      <div className="grid grid-cols-3 grid-rows-2 gap-10">
        {
        services.map((item, index) => 
        {
          return (
            <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700" key={index}>
              <a href="#">
                <iframe className="rounded-t-lg" src={item.photo} alt="" />
              </a>
              <div className="p-5">
                <a href="#">
                  <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {item.title}
                  </h5>
                </a>
                <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
