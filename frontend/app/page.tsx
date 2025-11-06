import Image from "next/image";
import { stripe } from "@/lib/stripe";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Carousel } from "@/components/carousel";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { ProductCard } from "@/components/product-card";
import Stripe from "stripe";
import ClothingBanner from "@/components/ClothingBanner";

export default async function Home() {

  
  // Stripe product IDs you want to show in the banner
  const bannerIds = [
    "prod_TJs1K9aL0KknVg",
    "prod_TJruXipqPgu0JQ",
    "prod_TJrxmZ4MJ6EH6M",
  ];

  // Fetch those exact products from Stripe
  const bannerProducts = await Promise.all(
    bannerIds.map(async (id) => {
      const product = await stripe.products.retrieve(id, {
        expand: ["default_price"],
      });

      // Ensure price is number | undefined (convert null -> undefined)
      const price =
        typeof product.default_price === "object" &&
        product.default_price !== null
          ? ((product.default_price as Stripe.Price).unit_amount ?? undefined)
          : undefined;

      return {
        id: product.id,
        name: product.name,
        price,
        image: product.images?.[0] ?? "/placeholder.jpg", // fallback if missing
      };
    })
  );

  // Get all products for rest of the sections
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 100,
  });

  const topPicks = products.data.filter(
    (p) => p.metadata?.category1 === "top-picks"
  );
  const deals = products.data.filter(
    (p) => p.metadata?.category2 === "deals"
  );
  const accessories = products.data.filter(
    (p) => p.metadata?.category3 === "accessories"
  );
  const Clothing = products.data.filter(
    (p) => p.metadata?.category4 === "clothing"
  );

  const Section = ({
    title,
    items,
  }: {
    title: string;
    items: Stripe.Product[];
  }) => (
    <section className="my-12">
      <h2 className="text-2xl font-semibold mb-4 px-6">{title}</h2>
      <div className="overflow-x-auto px-6">
        <div className="flex gap-6 pb-4">
          {items.length > 0 ? (
            items.map((product) => (
              <div key={product.id} className="min-w-[220px]">
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <p className="text-gray-500">Loading products...</p>
          )}
        </div>
      </div>
    </section>
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="rounded bg-neutral-100 py-8 sm:py-12">
        <div className="mx-auto grid grid-cols-1 items-center justify-items-center gap-8 px-8 sm:px-16 md:grid-cols-2">
          <div className="max-w-md space-y-4">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Welcome to My Ecommerce 
            </h2>
            <p className="text-neutral-600">
              Discover the latest products at the best prices.
            </p>
            <Button
              asChild
              variant="default"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-black text-white"
            >
              <Link href="/products">Browse All Products</Link>
            </Button>
          </div>
          {products.data[0]?.images?.[0] && (
            <Image
              alt="Hero Image"
              src={products.data[0].images[0]}
              className="rounded"
              width={450}
              height={450}
            />
          )}
        </div>
      </section>

      {/* Carousel */}
      <section className="py-8">
        <Carousel products={products.data} />
      </section>

      {/* Product Sections */}
      <Section title="Top Picks For You" items={topPicks} />
      <Section title="Deals You Might Like" items={deals} />
      <Section title="Computer Accessories" items={accessories} />
      <Section title="Recommended For You" items={products.data.slice(0, 10)} />

      {/* 🖤 Stripe product banners */}
      <ClothingBanner banners={bannerProducts} />

      <Section title="Clothing" items={Clothing} />

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-gray-300 pt-12 pb-6 px-6 md:px-16 mt-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">MyEcommerce</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your one-stop destination for the best products at unbeatable
              prices. Shop smart, live better.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Contact</h2>
            <ul className="space-y-2 text-sm">
              <li>📞 <span className="text-gray-400">+91 8178050588</span></li>
              <li>
                📧{" "}
                <a
                  href="mailto:deepakwork360@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  deepakwork360@gmail.com
                </a>
              </li>
              <li>
                📍{" "}
                <span className="text-gray-400">Dwarka Sector 5, New Delhi</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Follow Us</h2>
            <div className="flex space-x-4 items-center">
              <Image
                src="/deepakpfp.jpg"
                alt="Bordered avatar"
                width={40}
                height={40}
                className="rounded-full"
              />
              <a
                href="https://www.instagram.com/s1mplefl0w360"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition-colors"
              >
                <FaInstagram size={28} />
              </a>
              <a
                href="https://github.com/deepakwork360"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-600 hover:text-green-800"
              >
                <FaGithub size={28} />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Legal</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 my-6" />
        <div className="text-center text-gray-500 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">MyEcommerce</span>. All
          rights reserved.
        </div>
      </footer>
    </div>
  );
}
