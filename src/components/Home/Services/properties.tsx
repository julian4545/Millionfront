import { PropertyHomes } from "@/types/properyHomes";

export async function getProperties(): Promise<PropertyHomes[]> {
  try {
    const res = await fetch("http://localhost:3000/api/properties", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Error fetching properties");
    }

    const data = await res.json();

    // 🔑 Convertir al formato que espera PropertyListing
    const mapped: PropertyHomes[] = data.map((p: any) => ({
      name: p.name,
      slug: p.id ?? p.name.toLowerCase().replace(/\s+/g, "-"),
      location: p.address,
      rate: p.price.toString(),
      beds: p.bedrooms,
      baths: p.bathrooms,
      area: p.area,
      images: [
        { src: "/images/properties/property1/property1.jpg" } // placeholder
      ]
    }));

    return mapped;
  } catch (error) {
    console.error("Error fetching properties:", error);
    return [];
  }
}
