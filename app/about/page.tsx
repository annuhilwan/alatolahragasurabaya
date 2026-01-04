import Header from '@/components/header';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-4">Tentang Kami</h1>
        <p className="mb-4 text-gray-700">Alat Olahraga Surabaya adalah toko spesialis alat fitness yang berlokasi di Surabaya. Kami menyediakan produk import dan lokal untuk kebutuhan gym profesional maupun home gym.</p>
        <section className="mt-8 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-2">Misi kami</h2>
          <p className="text-gray-700">Memberikan produk berkualitas dan layanan purna jual yang dapat dipercaya oleh komunitas olahraga di Surabaya dan sekitarnya.</p>
        </section>
      </main>
    </div>
  );
}
