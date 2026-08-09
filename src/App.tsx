import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import DashboardCards from "./components/DashboardCards";
import SearchFilter from "./components/SearchFilter";
import DistrictFilter from "./components/DistrictFilter";
import Map from "./components/Map";
import DamTable from "./components/DamTable";

function App() {
  const [dams, setDams] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("");

  useEffect(() => {
    fetch("/dams.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load dams.json");
        }
        return res.json();
      })
      .then((data) => setDams(data))
      .catch((err) => console.error(err));
  }, []);

  const districts = useMemo(() => {
    return [...new Set(dams.map((d) => d["District"]))].sort();
  }, [dams]);

  const filteredDams = useMemo(() => {
    return dams.filter((dam) => {
      const matchesSearch =
        dam["Name of Small Dam"]
          ?.toLowerCase()
          .includes(search.toLowerCase()) ?? false;

      const matchesDistrict =
        district === "" || dam["District"] === district;

      return matchesSearch && matchesDistrict;
    });
  }, [dams, search, district]);

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        background: "#eef3f8",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <Header />

      {/* Hero Banner */}
      <Hero />

      {/* Dashboard Cards */}
      <DashboardCards dams={filteredDams} />

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          margin: "20px 0",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <SearchFilter
          search={search}
          setSearch={setSearch}
        />

        <DistrictFilter
          districts={districts}
          district={district}
          setDistrict={setDistrict}
        />
      </div>

      {/* Map */}
      <Map dams={filteredDams} />

      {/* Table */}
      <div style={{ marginTop: "25px" }}>
        <DamTable dams={filteredDams} />
      </div>
    </div>
  );
}

export default App;