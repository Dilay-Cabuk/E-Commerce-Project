# Bandage · E-Commerce Storefront

[Live demo](https://e-commerce-project-mu-sage.vercel.app/) · [Shop](https://e-commerce-project-mu-sage.vercel.app/shop) · [Türkçe](#türkçe)

I’m building this responsive storefront from a Figma design for my Workintech Full Stack Development project. The current version covers the home and shop pages.

- **Home** — A Swiper carousel, promotional sections and product cards adapt to different screen sizes.
- **Shop** — The shop shows category cards. Its product listing reuses the same [ProductCard](src/components/ProductCard.jsx) component as the home page, with a shop-specific layout.
- **Navigation** — [React Router](src/layout/PageContent.jsx) handles both routes. [Vercel rewrites](vercel.json) let visitors open or refresh the shop URL directly.

**In progress** · The catalog uses local sample data. Filtering, sorting and pagination are currently UI controls only. Checkout is outside the current demo.

## Türkçe

Workintech Full Stack Development bitirme projemde Figma tasarımını mobil öncelikli bir mağaza arayüzüne dönüştürüyorum. Şu an ana sayfa ve mağaza sayfası yayında.

- **Ana sayfa** — Swiper ile kampanya slaytları hazırladım. Ürün kartlarını ve kampanya alanlarını ekran boyutuna göre düzenledim.
- **Mağaza** — Kategori kartlarını ve ürün listesini oluşturdum. Ana sayfadaki ürün kartını mağazada farklı bir görünümle yeniden kullandım.
- **Yönlendirme** — React Router ile sayfa geçişlerini, Vercel yönlendirmeleriyle mağaza bağlantısının doğrudan açılmasını ve yenilenmesini sağladım.

**Devam ediyor** · Ürünler yerel örnek verilerden geliyor. Filtreleme, sıralama ve sayfalama kontrollerinin henüz yalnızca arayüzü hazır. Demo ödeme adımı içermiyor.

## Stack / Teknolojiler

React · JavaScript · Vite · Tailwind CSS v4 · React Router DOM v5 · Swiper · Lucide React · React Icons

## Run locally / Yerel kurulum

Use Node.js and npm. Run the following commands, then open the URL printed by Vite.  
Node.js ve npm kuruluysa aşağıdaki komutları çalıştırıp Vite’ın gösterdiği adresi aç.

~~~bash
git clone https://github.com/Dilay-Cabuk/E-Commerce-Project.git
cd E-Commerce-Project
npm ci
npm run dev
~~~

| Command | Purpose | Amaç |
| --- | --- | --- |
| `npm run lint` | Check source files with ESLint | Kaynak dosyalarını ESLint ile kontrol et |
| `npm run build` | Create a production build | Üretim sürümünü oluştur |
| `npm run preview` | Preview the build locally | Üretim sürümünü yerel ortamda incele |
