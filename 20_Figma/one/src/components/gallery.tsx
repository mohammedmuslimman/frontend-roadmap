const Gallery = () => {
  return (
    <article className="w-11 h-11 bg-red-600 rounded-xl overflow-hidden">
      <div className="w-2 h-2 bg-yellow-400 rounded-4xl translate-1.5"></div>
      <div className="bg-white opacity-35 w-11 h-11 rounded-4xl translate-5 z-20"></div>
      <div className="bg-white opacity-30 w-28 h-28 rounded-4xl -translate-y-9 translate-x-2 z-10"></div>
    </article>
  );
};

export default Gallery;
