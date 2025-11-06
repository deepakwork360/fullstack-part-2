import SubNavbar from "@/components/mob-comp-navbar";

export default function MobilesComputersPage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <SubNavbar />
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          Mobiles, Tablets & More
        </h1>
        <p className="text-gray-600">
          Explore our wide range of mobiles, accessories, power baknks and more!
        </p>
      </div>
    </div>
  );
}
