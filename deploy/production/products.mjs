import { defaultProducts } from "../../prisma/default-products.mjs";

function publicProduct(product) {
  return {
    id: product.id,
    name: product.name,
    nameEn: product.name,
    slug: product.id,
    description: product.description,
    mainCategory: "blades",
    subCategory: product.category || "alloy-blades",
    image: product.image,
    specs: product.specs,
    applications: product.applications,
  };
}

export function handlePublicProducts(request) {
  const pathname = new URL(request.url).pathname.replace(/\/$/, "");
  if (pathname.toLowerCase() === "/api/products") {
    const data = defaultProducts
      .filter(product => product.isActive)
      .map(publicProduct);
    return Response.json({ success: true, data });
  }

  const rawId = pathname.slice("/api/products/".length);
  let id;
  try {
    id = decodeURIComponent(rawId);
  } catch {
    return Response.json(
      { success: false, message: `Failed to decode param '${rawId}'` },
      { status: 400 }
    );
  }
  const product = defaultProducts.find(product => product.id === id);
  if (!product) {
    return Response.json(
      { success: false, message: "Product not found" },
      { status: 404 }
    );
  }
  return Response.json({ success: true, data: publicProduct(product) });
}
