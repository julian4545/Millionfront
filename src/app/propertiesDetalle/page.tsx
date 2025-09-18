"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { PropertyHomes } from "@/types/properyHomes";

const placeholderImages = [
  { src: "/images/properties/property1/property1.jpg" },
  { src: "/images/properties/property1/image-2.jpg" },
  { src: "/images/properties/property1/image-3.jpg" },
  { src: "/images/properties/property1/image-4.jpg" },
];

const mapApiItemToProperty = (item: any): PropertyHomes => {
  const priceVal = item.price ?? item.Price ?? item.rate ?? 0;
  const priceStr = typeof priceVal === "number" ? priceVal.toLocaleString("es-CO") : String(priceVal ?? "");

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
    ownerName: item.ownerName ?? item.OwnerName ?? item.IdOwner ?? "Sin propietario",
    images: item.images && Array.isArray(item.images) && item.images.length > 0
      ? item.images.map((img: any) =>
          typeof img === "string" ? { src: img } : { src: img?.src ?? "/images/properties/placeholder.jpg" }
        )
      : placeholderImages,
  };
};

const PropertyDetallePage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || "";

  const [property, setProperty] = useState<PropertyHomes | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  const fetchProperty = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5140/api/Properties/${id}`);
      if (!res.ok) throw new Error("Error al cargar propiedad");
      const data = await res.json();
      setProperty(mapApiItemToProperty(data));
    } catch (err) {
      console.error(err);
      setProperty(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperty();
  }, [id]);

  if (loading) return <p className="text-center text-gray-600 mt-10">Cargando propiedad...</p>;
  if (!property) return <p className="text-center text-gray-500 mt-10">Propiedad no encontrada.</p>;

  return (
    <div className="px-4 md:px-8 lg:px-12 mb-12" style={{marginTop:"10%"}}>
      {/* Layout principal: Galería + Información */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Galería de imágenes */}
        <div className="md:col-span-2">
          <Image
            src={property.images[selectedImage].src}
            alt={property.name}
            width={800}
            height={500}
            className="w-full h-96 object-cover rounded-lg shadow mb-4"
            unoptimized
          />
          <div className="flex gap-2">
            {property.images.map((img, idx) => (
              <div
                key={idx}
                className={`cursor-pointer rounded-lg overflow-hidden border-2 ${selectedImage === idx ? "border-green-600" : "border-transparent"}`}
                onClick={() => setSelectedImage(idx)}
              >
                <Image
                  src={img.src}
                  alt={property.name + "-" + idx}
                  width={150}
                  height={80}
                  className="w-full h-20 object-cover"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>

        {/* Información de la propiedad */}
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-gray-800">{property.name}</h1>
          <p className="text-gray-500">{property.location}</p>
          <p className="text-green-600 font-bold text-xl bg-green-50 inline-block px-3 py-1 rounded-full">${property.rate}</p>

          {/* Características */}
          <div className="flex flex-wrap gap-4 text-gray-700">
            <div className="flex items-center gap-1">
              <Icon icon={"solar:bed-linear"} width={20} height={20} />
              <span>{property.beds} Bedrooms</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon icon={"solar:bath-linear"} width={20} height={20} />
              <span>{property.baths} Bathrooms</span>
            </div>
            <div className="flex items-center gap-1">
              <Icon icon={"lineicons:arrow-all-direction"} width={20} height={20} />
              <span>{property.area} m²</span>
            </div>
          </div>

          {/* Propietario */}
          <div>
            <p className="text-gray-600">Propietario: {property.ownerName}</p>
          </div>
        </div>
      </div>

      {/* Descripción y detalles en grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {property.description && (
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-2">Descripción corta</h2>
            <p className="text-gray-700">{property.description}</p>
          </div>
        )}

        {property.longDescription && (
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-2">Descripción larga</h2>
            <p className="text-gray-700">{property.longDescription}</p>
          </div>
        )}

        {property.propertyDetails && (
          <div className="bg-white shadow-md rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-2">Detalles de la propiedad</h2>
            <p className="text-gray-700">{property.propertyDetails}</p>
          </div>
        )}
      </div>

      {/* Información adicional en grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white shadow-md rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-2">Información adicional</h2>
          <ul className="text-gray-700 list-disc list-inside">
            <li>Beds: {property.beds}</li>
            <li>Baths: {property.baths}</li>
            <li>Area: {property.area} m²</li>
            <li>Rate: ${property.rate}</li>
            <li>Location: {property.location}</li>
            <li>ID: {property.id}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetallePage;
