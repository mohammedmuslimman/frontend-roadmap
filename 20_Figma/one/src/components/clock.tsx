const Clock = () => {
  return (
    <article className="w-11 h-11 bg-black rounded-xl flex flex-col items-center">
      <div className="w-0.5 h-5 bg-white rounded-3xl translate-y-1 z-20"></div>
      <div className="bg-white opacity-50 w-5 h-0.5 rounded-3xl translate-x-1.5 z-10"></div>
    </article>
  );
};

export default Clock;
