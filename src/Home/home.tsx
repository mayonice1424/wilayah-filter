import { useOutletContext } from "react-router-dom";

type OutletContextType = {
  selectedProvince: number | null;
  selectedRegency: number | null;
  selectedDistrict: number | null;
  provinces: any[];
  regencies: any[];
  districts: any[];
};

const Home = () => {
  const {
    selectedProvince,
    selectedRegency,
    selectedDistrict,
    provinces,
    regencies,
    districts,
  } = useOutletContext<OutletContextType>();

    const provinceName =
    provinces.find((p) => p.id === selectedProvince)?.name || "-";

  const regencyName =
    regencies.find((r) => r.id === selectedRegency)?.name || "-";

  const districtName = 
    districts.find((d) => d.id === selectedDistrict)?.name || "-";
  const locationData = [
    { label: "PROVINSI", value: provinceName },
    { label: "KOTA / KABUPATEN", value: regencyName },
    { label: "KECAMATAN", value: districtName },
  ];

  return (
    <main className="w-full h-full flex justify-evenly flex-col text-center items-center">
      {locationData.map((item, index) => (
        <div key={index} className="text-sm font-light mb-4 tracking-widest">
          <div className="text-blue-400 font-medium">
            {item.label}
          </div>
          <div className="text-6xl mt-2 font-bold">
            {item.value}
          </div>
        </div>
      ))}
    </main>
  );
};

export default Home;