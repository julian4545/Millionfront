import HeroSub from "@/components/shared/HeroSub";
import PropertiesListing from "@/components/Properties/PropertyList";
import { Metadata } from "next";
import { getProperties } from "@/components/Home/Services/properties"; // 👈 importa el servicio

export const metadata: Metadata = {
  title: "Propiedades",
};

// 👇 Ojo: esta función ahora es async
const Page = async () => {
  // 🔑 Traer las propiedades desde el backend
  const properties = await getProperties();

  return (
    <>
      <HeroSub
        title="Descubra casas diseñadas con inspiración."
        description="Experimente la elegancia y la comodidad con nuestras exclusivas villas de lujo, diseñadas para una vida sofisticada."
        badge="Nuestras propiedades "
      />

      {/* 👇 Pasamos las propiedades al componente */}
      <PropertiesListing properties={properties} />
    </>
  );
};

export default Page;
