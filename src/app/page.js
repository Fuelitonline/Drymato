import HomeClient from "./HomeClient";

const title =
  "Premium Dehydrated Vegetables, Fruits & Food Ingredients manufacturer in India";

const description =
  "Discover premium dehydrated vegetables, fruits, spices, herbal powders and customized seasoning blends at Drymato Foods India. Explore onion, garlic, tomato products, vegetable flakes, powders and more. Your trusted partner for quality food ingredients, bulk supply and customized food solutions.";

const socialImage = {
  url: "/tomatoDry-spreadoutside.png",
  width: 1200,
  height: 630,
  alt: "Drymato Foods India dehydrated tomato products",
};

export const metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Drymato Foods India",
    "dehydrated vegetable manufacturer in India",
    "dehydrated fruits",
    "bulk food ingredients",
    "vegetable flakes and powders",
    "dehydrated onion",
    "dehydrated garlic",
    "dehydrated tomato products",
    "spices and herbal powders",
    "customized seasoning blends",
  ],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Drymato Foods India",
    locale: "en_IN",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

export default function Home() {
  return <HomeClient />;
}