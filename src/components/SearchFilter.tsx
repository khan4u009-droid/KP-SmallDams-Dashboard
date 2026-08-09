interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchFilter({ search, setSearch }: Props) {
  return (
    <div
      style={{
        marginBottom: "20px",
        display: "flex",
        gap: "10px",
        alignItems: "center",
      }}
    >
      <label><b>Search Dam:</b></label>

      <input
        type="text"
        placeholder="Type dam name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "300px",
          padding: "8px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}