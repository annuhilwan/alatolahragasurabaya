import ProductGallery from '@/components/product-gallery';
import Header from '@/components/header';

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-6">Galeri</h1>
        <p className="mb-6 text-gray-700">Temukan berbagai alat fitness berkualitas, dari treadmill, dumbbells, hingga sepeda statis.</p>
        <ProductGallery />
      </main>
    </div>
  );
}
