// components/Properties/PropertyList.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { PropertyHomes } from "@/types/properyHomes";
import { Bed, Bath, Ruler, SlidersHorizontal } from "lucide-react";

interface Props {
  initialProperties?: PropertyHomes[];
}

const placeholderImages = [
  { src: "/images/properties/property1/property1.jpg" },
  { src: "/images/properties/property1/image-2.jpg" },
  { src: "/images/properties/property1/image-3.jpg" },
  { src: "/images/properties/property1/image-4.jpg" },
];

const mapApiItemToProperty = (item: any): PropertyHomes => {
  const priceVal = item.price ?? item.rate ?? 0;
  const priceStr =
    typeof priceVal === "number"
      ? priceVal.toLocaleString("es-CO")
      : String(priceVal ?? "");

  const imagesArray =
    item.images && Array.isArray(item.images) && item.images.length > 0
      ? item.images.map((img: any) =>
          typeof img === "string"
            ? { src: img }
            : { src: img?.src ?? "/images/properties/placeholder.jpg" }
        )
      : placeholderImages;

  return {
    id: item.id ?? item._id ?? String(Math.random()),
    name: item.name ?? item.Name ?? "Sin nombre",
    location: item.address ?? item.Address ?? "",
    rate: priceStr,
    beds: item.bedrooms ?? item.Bedrooms ?? item.beds ?? 0,
    baths: item.bathrooms ?? item.Bathrooms ?? item.baths ?? 0,
    area: Number(item.area ?? item.Area ?? 0),
    description: item.description ?? item.Description ?? "",
    longDescription: item.longDescription ?? item.LongDescription ?? "",
    propertyDetails: item.propertyDetails ?? item.PropertyDetails ?? "",
    ownerName: item.ownerName ?? item.OwnerName ?? "Sin propietario",
    images: imagesArray,
  };
};


const PropertiesListing = ({ initialProperties = [] }: Props) => {
  const [properties, setProperties] = useState<PropertyHomes[]>(initialProperties);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000000);

  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 10;

  const indexOfLast = currentPage * propertiesPerPage;
  const indexOfFirst = indexOfLast - propertiesPerPage;
  const currentProperties = properties.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(properties.length / propertiesPerPage);

  const fetchProperties = async (applyFilters = false) => {
    setLoading(true);
    try {
      let url = "http://localhost:5140/api/Properties";
      if (applyFilters) {
        const params = new URLSearchParams();
        if (name) params.append("name", name);
        if (address) params.append("address", address);
        if (minPrice > 0) params.append("minPrice", String(minPrice));
        if (maxPrice < 1000000) params.append("maxPrice", String(maxPrice));
        url = `http://localhost:5140/api/Properties/filter?${params.toString()}`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error("Error al cargar propiedades");
      const data = await res.json();

      const mapped: PropertyHomes[] = Array.isArray(data)
        ? data.map((it: any) => mapApiItemToProperty(it))
        : [];

      setProperties(mapped);
      setCurrentPage(1);
    } catch (err) {
      console.error("fetchProperties error:", err);
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(false);
  }, []);

  return (
    <div className="px-4 md:px-8 lg:px-12 mb-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-800">Propiedades</h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          <SlidersHorizontal size={18} />
          Filtros
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white shadow-md rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              placeholder="Nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              placeholder="Dirección"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium text-gray-700">Rango de precios</label>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">${minPrice}</span>
              <input
                type="range"
                min={0}
                max={1000000}
                step={10000}
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-full accent-green-600"
              />
              <input
                type="range"
                min={0}
                max={1000000}
                step={10000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-green-600"
              />
              <span className="text-sm text-gray-600">${maxPrice}</span>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => fetchProperties(true)}
              className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition"
            >
              Aplicar filtros
            </button>
          </div>
        </div>
      )}

      {loading && <p className="text-center text-gray-600">Cargando propiedades...</p>}
      {!loading && properties.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No hay propiedades para los filtros aplicados.</p>
      )}

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-10">
        {currentProperties.map((p) => {
          const imageSrc = p.images && p.images.length > 0
            ? p.images[0].src
            : "/images/properties/placeholder.jpg";

          return (
            <Link key={p.id} href={`/propertiesDetalle?id=${p.id}`}>
              <div className="rounded-2xl overflow-hidden bg-white shadow hover:shadow-lg transition cursor-pointer">
                <img
                  src={p.images && p.images.length > 0 ? p.images[0].src : "/images/properties/placeholder.jpg"}
                  alt={p.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-800">{p.name}</h2>
                      <p className="text-gray-500 text-sm">{p.location}</p>
                    </div>
                    <p className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full text-sm">${p.rate}</p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Paginator */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 space-x-2">
          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Anterior
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={`px-3 py-1 border rounded ${currentPage === i + 1 ? "bg-green-600 text-white" : "hover:bg-gray-100"}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="px-3 py-1 border rounded disabled:opacity-50"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
};

export default PropertiesListing;
