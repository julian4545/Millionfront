"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";

type Property = {
  id: string;
  name: string;
  address: string;
  price: number;
  codeInternal: string;
  year: number;
  description: string;
  longDescription: string;
  bathrooms: number;
  bedrooms: number;
  area: number;
  propertyDetails: string;
  idOwner: string;
  enabled: boolean;
};

type Owner = {
  id: string;
  name: string;
};

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);
  const [formData, setFormData] = useState<any>({});

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5140/api/Properties");
      const data = await res.json();
      setProperties(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOwners = async () => {
    try {
      const res = await fetch("http://localhost:5140/api/Owners");
      const data = await res.json();
      setOwners(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProperties();
    fetchOwners();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("¿Seguro que deseas eliminar esta propiedad?")) return;
    await fetch(`http://localhost:5140/api/Properties/${id}`, {
      method: "DELETE",
    });
    fetchProperties();
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const method = editing ? "PUT" : "POST";
    const url = editing
      ? `http://localhost:5140/api/Properties/${editing.id}`
      : "http://localhost:5140/api/Properties";

    // aseguramos que se envíe el id del owner, no el nombre
    const dataToSend = { ...formData, idOwner: formData.idOwner };

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dataToSend),
    });

    setModalOpen(false);
    setEditing(null);
    fetchProperties();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner elegante con degradado exacto */}
      <section className="relative bg-gradient-to-b from-[#80b2f7] to-[#cfe1ef] text-white py-16 px-8 rounded-b-3xl shadow-md">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-sm uppercase font-semibold tracking-wide text-blue-100">
             Gestión de propiedades
            </span>
            <h1 className="text-4xl font-extrabold mb-4 leading-tight">
              Administra fácilmente tu inventario inmobiliario con nuestras herramientas inteligentes.
            
            </h1>
            <p className="text-blue-50 text-lg mb-6">
              Agrega, edita o elimina propiedades en segundos y mantén tu catálogo siempre actualizado.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/images/properties/property1/property1.jpg"
              alt="Property 1"
              width={400}
              height={250}
              className="rounded-2xl shadow-lg object-cover"
            />
            <Image
              src="/images/properties/property1/image-2.jpg"
              alt="Property 2"
              width={400}
              height={250}
              className="rounded-2xl shadow-lg object-cover"
            />
            <Image
              src="/images/properties/property1/image-3.jpg"
              alt="Property 3"
              width={400}
              height={250}
              className="rounded-2xl shadow-lg object-cover"
            />
            <Image
              src="/images/properties/property1/image-4.jpg"
              alt="Property 4"
              width={400}
              height={250}
              className="rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Contenedor principal */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Lista de Propiedades
          </h2>
          <button
            onClick={() => {
              setEditing(null);
              setFormData({});
              setModalOpen(true);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
          >
            <Icon icon="solar:add-circle-bold" className="inline mr-2" />
            Agregar Propiedad
          </button>
        </div>

        {/* Tabla estilizada */}
        <div className="overflow-x-auto rounded-2xl shadow "style={{background:"#2b3f6;!important"}}>
          <table className="w-full text-left border-collapse" style={{background:"#2b3f6;!important"}}>
            <thead>
              <tr className="bg-blue-600 text-white"  style={{background:"#2b3f6;!important"}}>
                <th className="p-3">Nombre</th>
                <th className="p-3">Dirección</th>
                <th className="p-3">Precio</th>
    
                <th className="p-3">Baños</th>
                <th className="p-3">Habitaciones</th>
                <th className="p-3">Área</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={8} className="text-center p-4 text-gray-500">
                    Cargando propiedades...
                  </td>
                </tr>
              ) : properties.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center p-4 text-gray-500">
                    No hay propiedades registradas
                  </td>
                </tr>
              ) : (
                properties.map((p, idx) => (
                  <tr
                    key={p.id}
                    className={`${
                      idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50 transition`}
                  >
                    <td className="p-3 font-medium">{p.name}</td>
                    <td className="p-3">{p.address}</td>
                    <td className="p-3 text-blue-700 font-semibold">
                      ${p.price.toLocaleString("es-CO")}
                    </td>
                  
                    <td className="p-3">{p.bathrooms}</td>
                    <td className="p-3">{p.bedrooms}</td>
                    <td className="p-3">{p.area} m²</td>
                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => {
                          setEditing(p);
                          setFormData(p);
                          setModalOpen(true);
                        }}
                        className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6 relative">
            <h2 className="text-xl font-bold mb-4">
              {editing ? "Editar Propiedad" : "Agregar Propiedad"}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              {[
                "name",
                "address",
                "price",
                "codeInternal",
                "year",
                "description",
                "longDescription",
                "bathrooms",
                "bedrooms",
                "area",
                "propertyDetails",
              ].map((field) => (
                <input
                  key={field}
                  type={
                    ["price", "year", "bathrooms", "bedrooms", "area"].includes(
                      field
                    )
                      ? "number"
                      : "text"
                  }
                  placeholder={field}
                  value={formData[field] ?? ""}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                  className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
                />
              ))}

              {/* Select de Owners */}
              <select
                value={formData.idOwner ?? ""}
                onChange={(e) =>
                  setFormData({ ...formData, idOwner: e.target.value })
                }
                className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 col-span-2"
              >
                <option value="">Seleccione un propietario</option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name}
                  </option>
                ))}
              </select>

              <div className="col-span-2 flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
