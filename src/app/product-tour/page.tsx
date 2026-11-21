import { ProductTour } from "@/components/product-tour";

export const metadata = {
  title: "Interactive product tour",
  description:
    "Explore an isolated Kordex product tour with clearly labeled fictional infrastructure sample data.",
  alternates: { canonical: "/product-tour" },
  openGraph: { url: "/product-tour" },
};
export default function ProductTourPage() {
  return <ProductTour />;
}
