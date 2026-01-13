import { json, useLoaderData } from "@remix-run/react";

export const clientLoader = async () => {
  const response = await fetch("https://api.imgflip.com/get_memes");
  const data = await response.json();
  return json(data.data.memes);
};
interface Meme {
  id: number;
  url: string;
  name: string;
}
export default function MemesClient() {
  const memes = useLoaderData<typeof clientLoader>();
  return (
    <>
      <h1>Client Memes</h1>
      <ul>
        {memes.map((meme: Meme) => (
          <li key={meme.id}>
            <img src={meme.url} alt={meme.name} />
          </li>
        ))}
      </ul>
    </>
  );
}
