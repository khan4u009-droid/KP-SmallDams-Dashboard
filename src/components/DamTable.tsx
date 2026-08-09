interface Props {
  dams: any[];
}

export default function DamTable({ dams }: Props) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Dam Inventory</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white",
        }}
      >
        <thead>
          <tr style={{ background: "#1565c0", color: "white" }}>
            <th style={{ padding: "10px", textAlign: "center" }}>S.No</th>
            <th style={{ padding: "10px", textAlign: "center" }}>Dam Name</th>
            <th style={{ padding: "10px", textAlign: "center" }}>District</th>
            <th style={{ padding: "10px", textAlign: "center" }}>Status</th>
            <th style={{ padding: "10px", textAlign: "center" }}>Type</th>
            <th style={{ padding: "10px", textAlign: "center" }}>
              Storage Capacity (AF)
            </th>
            <th style={{ padding: "10px", textAlign: "center" }}>
              CCA (Acres)
            </th>
          </tr>
        </thead>

        <tbody>
          {dams.map((dam, index) => (
            <tr
              key={index}
              style={{
                backgroundColor: index % 2 === 0 ? "#ffffff" : "#f5f5f5",
              }}
            >
              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                }}
              >
                {dam["S.No"]}
              </td>

              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                }}
              >
                {dam["Name of Small Dam"]}
              </td>

              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                }}
              >
                {dam["District"]}
              </td>

              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                  fontWeight: "bold",
                  color:
                    dam["Status (Completed/Ongoing)"] === "Completed"
                      ? "#2e7d32"
                      : "#ef6c00",
                }}
              >
                {dam["Status (Completed/Ongoing)"]}
              </td>

              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                }}
              >
                {dam["Type of Small Dam (Concrete/Earthen)"]}
              </td>

              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                }}
              >
                {dam["Storage Capacity (AF)"] ?? "N/A"}
              </td>

              <td
                style={{
                  padding: "10px",
                  textAlign: "center",
                  border: "1px solid #ddd",
                }}
              >
                {dam["CCA (Acres)"] ?? "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}