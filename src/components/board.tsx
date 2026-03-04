import { Outlet } from "react-router-dom";
import { useLoaderData } from "react-router-dom";
import Sidebar from "./sidebar";
import { useState } from "react";
import Navbar from "./navbar";

const Layout = () => {
  const [selectedProvince, setSelectedProvince] = useState<number | null>(null);
  const [selectedRegency, setSelectedRegency] = useState<number | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);

  const { provinces, regencies, districts } = useLoaderData() as any;
  return (
    <main className="bg-red-500 min-h-screen flex flex-row">
      <Sidebar provinces={provinces} regencies={regencies} districts={districts} selectedProvince={selectedProvince} selectedRegency={selectedRegency} selectedDistrict={selectedDistrict} setSelectedProvince={setSelectedProvince} setSelectedRegency={setSelectedRegency} setSelectedDistrict={setSelectedDistrict}  />

      <div className="w-full flex flex-col bg-[#FEFEFE]">
      <Navbar
        className="breadcrumb text-gray-500 p-4 border-b-2 border-gray-100"
        selectedProvince={selectedProvince}
        selectedRegency={selectedRegency}
        selectedDistrict={selectedDistrict}
        provinces={provinces}
        regencies={regencies}
        districts={districts}
      />

        <div className="flex-grow  bg-[#F9FAFC]">
          <Outlet
            context={{
              selectedProvince,
              selectedRegency,
              selectedDistrict,
              provinces,
              regencies,
              districts
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default Layout;