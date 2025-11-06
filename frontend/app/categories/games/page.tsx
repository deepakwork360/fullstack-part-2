import SubNavbar from "@/components/games-navbar";

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <SubNavbar />
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          Gaming Console and More!
        </h1>
        <p className="text-gray-600">
          Explore our wide range of clothing, t-shirts, jeans, watches and more!
        </p>
      </div>
    </div>
  );
}
