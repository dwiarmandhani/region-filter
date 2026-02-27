import {
  useLoaderData,
  useSearchParams,
} from "react-router-dom";

/* =======================
   TYPES
======================= */

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

/* =======================
   LOADER (React Router v7)
======================= */

export async function loader(): Promise<LoaderData> {
  const provinces = await fetch("/data/provinces.json").then(res => res.json());
  const regencies = await fetch("/data/regencies.json").then(res => res.json());
  const districts = await fetch("/data/indonesia_regions.json").then(res => res.json());

  return { provinces, regencies, districts };
}

/* =======================
   PAGE
======================= */

export default function FilterPage() {
  const { provinces, regencies, districts } =
    useLoaderData() as LoaderData;

  const [searchParams, setSearchParams] = useSearchParams();

  const selectedProvince = searchParams.get("province");
  const selectedRegency = searchParams.get("regency");
  const selectedDistrict = searchParams.get("district");

  /* =======================
     FILTER LOGIC
  ======================= */

  const filteredRegencies = selectedProvince
    ? regencies.filter(
        r => r.province_id === Number(selectedProvince)
      )
    : [];

  const filteredDistricts = selectedRegency
    ? districts.filter(
        d => d.regency_id === Number(selectedRegency)
      )
    : [];

  const handleChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    if (key === "province") {
      params.delete("regency");
      params.delete("district");
    }

    if (key === "regency") {
      params.delete("district");
    }

    setSearchParams(params);
  };

  const handleReset = () => {
    setSearchParams({});
  };

  /* =======================
     SELECTED NAMES
  ======================= */

  const provinceName =
    provinces.find(p => p.id === Number(selectedProvince))?.name || "";

  const regencyName =
    regencies.find(r => r.id === Number(selectedRegency))?.name || "";

  const districtName =
    districts.find(d => d.id === Number(selectedDistrict))?.name || "";

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 bg-white p-6 shadow">
        <h2 className="text-lg font-semibold mb-6">
          Filter Wilayah
        </h2>

        <div className="space-y-4">
          {/* Province */}
          <select
            name="province"
            value={selectedProvince ?? ""}
            onChange={(e) =>
              handleChange("province", e.target.value)
            }
            className="w-full border rounded p-2"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map(p => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          {/* Regency */}
          <select
            name="regency"
            value={selectedRegency ?? ""}
            onChange={(e) =>
              handleChange("regency", e.target.value)
            }
            disabled={!selectedProvince}
            className="w-full border rounded p-2"
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {filteredRegencies.map(r => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>

          {/* District */}
          <select
            name="district"
            value={selectedDistrict ?? ""}
            onChange={(e) =>
              handleChange("district", e.target.value)
            }
            disabled={!selectedRegency}
            className="w-full border rounded p-2"
          >
            <option value="">Pilih Kecamatan</option>
            {filteredDistricts.map(d => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>

          <button
            onClick={handleReset}
            className="w-full border border-blue-500 text-blue-500 rounded p-2 hover:bg-blue-50"
          >
            Reset
          </button>
        </div>
      </aside>

      {/* Content */}
      <div className="flex-1 p-10">
        <nav className="breadcrumb text-sm text-gray-500 mb-6">
          Indonesia
          {provinceName && ` > ${provinceName}`}
          {regencyName && ` > ${regencyName}`}
          {districtName && ` > ${districtName}`}
        </nav>

        <main>
          {provinceName && (
            <h1 className="text-5xl font-bold mb-4">
              {provinceName}
            </h1>
          )}
          {regencyName && (
            <h2 className="text-4xl font-semibold mb-4">
              {regencyName}
            </h2>
          )}
          {districtName && (
            <h3 className="text-3xl font-medium">
              {districtName}
            </h3>
          )}
        </main>
      </div>
    </div>
  );
}