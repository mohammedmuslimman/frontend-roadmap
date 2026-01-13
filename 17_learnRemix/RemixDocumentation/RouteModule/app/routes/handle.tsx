import { useMatches } from "@remix-run/react";

interface Handle {
  myName: string;
}

export default function Handles() {
  const matches = useMatches();

  const firstMatch = matches[0] as { handle: Handle };

  return <div>{firstMatch.handle?.myName}</div>;
}
