import { mockProducts } from '@/app/data/products';
import Header from '@/app/components/Header';
import ProductView from './ProductView';

export async function generateStaticParams() {
  return mockProducts.map((product) => ({
    id: String(product.id),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = mockProducts.find(p => p.id === parseInt(resolvedParams.id));
  return {
    title: product ? `${product.name} — DripDrop` : 'Product Not Found — DripDrop',
    description: product?.description || 'Premium sneaker from DripDrop marketplace.',
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = mockProducts.find(p => p.id === parseInt(resolvedParams.id));

  if (!product) {
    return (
      <>
        <Header />
        <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-black text-gray-950 uppercase">Product Not Found</h1>
          <p className="text-gray-500 mt-3">The sneaker you&apos;re looking for doesn&apos;t exist.</p>
        </main>
      </>
    );
  }

  // Get related products from the same category, excluding current product
  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <ProductView product={product} relatedProducts={relatedProducts} />
      </main>
    </>
  );
}