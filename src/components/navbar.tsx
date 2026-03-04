type NavbarProps = {
  selectedProvince: number | null;
  selectedRegency: number | null;
  selectedDistrict: number | null;
  provinces: any[];
  regencies: any[];
  districts: any[];
  className?: string;
};

const Navbar = ({
  className,
  selectedProvince,
  selectedRegency,
  selectedDistrict,
  provinces,
  regencies,
  districts,
}: NavbarProps) => {

  const provinceName =
    provinces.find((p) => p.id === selectedProvince)?.name || null;

  const regencyName =
    regencies.find((r) => r.id === selectedRegency)?.name  || null;

  const districtName = 
    districts.find((d) => d.id === selectedDistrict)?.name  || null;

  const breadcrumbItems = [
  "Indonesia",
  provinceName,
  regencyName,
  districtName,
].filter(Boolean);

  return (
    <nav className="breadcrumb text-gray-500 p-4 border-b-2 border-gray-100">
      <div className="mt-2">
       <span className="mr-4">
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            return (
              <span key={index}>
                <span className={isLast ? "text-blue-500 font-semibold" : ""}>
                  {item}
                </span>
                {!isLast && " > "}
              </span>
            );
          })}
      </span>
      </div>
    </nav>
  );
};

export default Navbar;