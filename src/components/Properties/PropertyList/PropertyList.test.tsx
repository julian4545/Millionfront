import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import PropertiesListing from ".";


// Mock de fetch
global.fetch = jest.fn();

const mockProperties = [
  {
    id: "1",
    name: "Casa Bonita",
    location: "Calle Falsa 123",
    rate: "500000",
    beds: 3,
    baths: 2,
    area: 120,
    description: "Hermosa casa",
    longDescription: "",
    propertyDetails: "",
    ownerName: "Juan Perez",
    images: [{ src: "/images/properties/property1/property1.jpg" }],
  },
  {
    id: "2",
    name: "Apartamento Moderno",
    location: "Av. Siempre Viva 456",
    rate: "800000",
    beds: 2,
    baths: 1,
    area: 80,
    description: "Apartamento céntrico",
    longDescription: "",
    propertyDetails: "",
    ownerName: "Maria Gomez",
    images: [{ src: "/images/properties/property1/image-2.jpg" }],
  },
];

describe("PropertiesListing", () => {
  beforeEach(() => {
    (fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => mockProperties,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders header and filter button", () => {
    render(<PropertiesListing />);
    expect(screen.getByText("Propiedades")).toBeInTheDocument();
    expect(screen.getByText("Filtros")).toBeInTheDocument();
  });

  it("fetches and displays properties", async () => {
    render(<PropertiesListing />);
    
    // Espera a que las propiedades se rendericen
    await waitFor(() => {
      expect(screen.getByText("Casa Bonita")).toBeInTheDocument();
      expect(screen.getByText("Apartamento Moderno")).toBeInTheDocument();
    });
  });

  it("toggles filter panel when button is clicked", () => {
    render(<PropertiesListing />);
    const button = screen.getByText("Filtros");
    fireEvent.click(button);
    expect(screen.getByPlaceholderText("Nombre")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Dirección")).toBeInTheDocument();

    fireEvent.click(button);
    expect(screen.queryByPlaceholderText("Nombre")).not.toBeInTheDocument();
  });
});
