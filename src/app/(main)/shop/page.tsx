import ShopContent from "@/components/ShopContent";

type ShopPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category = "" } = await searchParams;

  return <ShopContent key={category} initialCategory={category} />;
}
