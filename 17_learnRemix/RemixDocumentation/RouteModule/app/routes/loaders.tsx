import { json, useLoaderData } from "@remix-run/react";

export const loader = async () => {
  const response = await fetch("https://api.imgflip.com/get_memes");
  const data = await response.json();
  return json(data.data.memes);
};

interface Meme {
  id: number;
  url: string;
  name: string;
}

export default function MemesServer() {
  const memes = useLoaderData<typeof loader>();

  return (
    <div>
      <h1>Server Memes</h1>
      <ul>
        {memes.map((meme: Meme) => (
          <li key={meme.id}>
            <img src={meme.url} alt="meme" />
          </li>
        ))}
      </ul>
    </div>
  );
}
