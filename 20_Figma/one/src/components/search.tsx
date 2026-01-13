const Search = () => {
  return (
    <article className="w-full h-6 bg-gray-500 rounded-lg flex justify-evenly items-center">
      <div className="border-4 border-red-600 w-5 h-5 rounded-4xl">
        <div className="w-3 h-1.5 translate-x-1 translate-y-0.5 bg-gray-500"></div>
        <div className="w-3 h-0.5 translate-x-1  bg-red-600"></div>
      </div>
      <p className="opacity-30 text-white">searching . . .</p>
      <div className="bg-transparent w-3 h-3 border-2 border-blue-600 rounded-4xl  z-50">
        {" "}
        <div className="w-2.5 h-0.5 translate-x-1.5 translate-y-2 rotate-45  bg-blue-600 rounded-2xl  -z-10"></div>
      </div>
    </article>
  );
};

export default Search;
