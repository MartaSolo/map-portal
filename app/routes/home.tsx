export function meta() {
  return [
    { title: "Map Portal" },
    {
      name: "description",
      content:
        "Explore spatial data from multiple sources on an interactive map.",
    },
  ];
}

export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center">
      <h1 className="text-2xl font-semibold">Map Portal</h1>
    </main>
  );
}
