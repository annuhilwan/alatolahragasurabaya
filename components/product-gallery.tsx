import fs from 'fs';
import path from 'path';
import React from "react";

function getGalleryImages() {
  const dir = path.join(process.cwd(), 'public', 'products');
  try {
    const files = fs.readdirSync(dir);
    return files
      .filter((f) => /\.png$/i.test(f))
      .sort()
      .map((f) => ({ src: `/products/${f}`, alt: f.replace(/[-_]/g, ' ').replace(/\.png$/i, '') }));
  } catch (err) {
    return [];
  }
}

export default function ProductGallery() {
  const products = getGalleryImages();

  return (
    <section id="galeri" className="max-w-6xl mx-auto px-6 py-12">
      <h3 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Galeri</h3>

      {products.length === 0 ? (
        <div className="text-sm text-gray-600 bg-purple-50 p-6 rounded-xl border-2 border-purple-200">Belum ada file <code className="bg-purple-200 px-2 py-1 rounded">*.png</code> di folder <code className="bg-purple-200 px-2 py-1 rounded">/public/products</code>.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <figure
              key={p.src}
              className="bg-gradient-to-br from-white via-purple-50 to-blue-50 rounded-2xl shadow-lg border-2 border-purple-100 overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl hover:border-purple-300"
            >
              <div className="relative w-full h-56 md:h-48 lg:h-44 overflow-hidden bg-gradient-to-br from-purple-100 to-blue-100">
                <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-full object-cover animate-float-slow" />
              </div>
              <figcaption className="p-4 flex items-center justify-between">
                <span className="font-semibold text-gray-800">{p.alt}</span>
                <a
                  href="https://wa.me/628113402009"
                  target="_blank"
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg"
                >
                  Beli
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
