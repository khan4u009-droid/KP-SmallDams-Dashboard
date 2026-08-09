interface Props {
  districts: string[];
  district: string;
  setDistrict: (value: string) => void;
}

export default function DistrictFilter({
  districts,
  district,
  setDistrict,
}: Props) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <label><b>District:</b></label>

      <select
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
        style={{
          marginLeft: "10px",
          padding: "8px",
        }}
      >
        <option value="">All Districts</option>

        {districts.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
    </div>
  );
}