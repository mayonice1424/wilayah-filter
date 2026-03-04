
type Region = {
  id: number;
  name: string;
  province_id?: number;
  regency_id?: number;
};

type SidebarProps = {
  provinces: Region[];
  regencies: Region[];
  districts: Region[];
  selectedProvince: number | null;
  selectedRegency: number | null;
  selectedDistrict: number | null;
  setSelectedProvince: (id: number | null) => void;
  setSelectedRegency: (id: number | null) => void;
  setSelectedDistrict: (id: number | null) => void;
};

const Sidebar = ({
  provinces,
  regencies,
  districts,
  selectedProvince,
  selectedRegency,
  selectedDistrict,
  setSelectedProvince,
  setSelectedRegency,
  setSelectedDistrict,
}: SidebarProps) => {
  const filteredRegencies = regencies.filter(
    (r) => r.province_id === selectedProvince
  );

  const filteredDistricts = districts.filter(
    (d) => d.regency_id === selectedRegency
  );

  const selectConfigs = [
    {
      label: "Provinsi",
      data: provinces,
      selected: selectedProvince,
      disabled: false,
      onChange: (value: number | null) => {
        setSelectedProvince(value);
        setSelectedRegency(null);
        setSelectedDistrict(null);
      },
    },
    {
      label: "Kota/Kabupaten",
      data: filteredRegencies,
      selected: selectedRegency,
      disabled: !selectedProvince,
      onChange: (value: number | null) => {
        setSelectedRegency(value);
        setSelectedDistrict(null);
      },
    },
    {
      label: "Kecamatan",
      data: filteredDistricts,
      selected: selectedDistrict,
      disabled: !selectedRegency,
      onChange: setSelectedDistrict,
    },
  ];

  return (
    <div className="w-80 bg-[#F9FAFC] border-r-2 border-gray-100 p-4 space-y-4 px-10">
      <div className="w-full flex justify-start items-center flex-row mb-10 gap-2">
        <div className="bg-gray-200 rounded-full p-1">
          <img src="/logo.png" alt="Logo" className="w-5 h-5" />
        </div>
        <h2 className="text-sm font-medium text-gray-600">Frontend Assessment</h2>
      </div>
      <div className="w-full">
        <h2 className="text-sm font-medium text-gray-600 mb-2">Filter Wilayah</h2>
      </div>
      {selectConfigs.map((config, index) => (
        <div key={index} className="w-full gap-3 flex flex-col">
          <label className="block text-sm text-gray-600 font-medium mb-1">
            {config.label}
          </label>

          <select
            className="w-full border text-sm py-2 px-5 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none disabled:bg-gray-200 disabled:text-gray-400"
            value={config.selected ?? ""}
            disabled={config.disabled}
            onChange={(e) =>
              config.onChange(
                e.target.value ? Number(e.target.value) : null
              )
            }
          >
            <option value="">{config.label}</option>
            {config.data.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button
        className="w-full hover:bg-blue-500 hover:text-white border-blue-500 border-2 bg-gray-100 text-blue-500 p-1 rounded-xl"
        onClick={() => {
          setSelectedProvince(null);
          setSelectedRegency(null);
          setSelectedDistrict(null);
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default Sidebar;