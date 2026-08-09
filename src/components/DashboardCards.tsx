interface DashboardCardsProps {
  dams: any[];
}

export default function DashboardCards({ dams }: DashboardCardsProps) {
  const total = dams.length;

  const completed = dams.filter(
    (d) => d["Status (Completed/Ongoing)"] === "Completed"
  ).length;

  const ongoing = dams.filter(
    (d) => d["Status (Completed/Ongoing)"] === "Ongoing"
  ).length;

  const concrete = dams.filter((d) => {
    const type =
      d["Type of Small Dam (Concrete/Earthen)"] ||
      d["Type of Small Dam (Concrete/Earthen/other)"] ||
      "";

    return type.toLowerCase().includes("concrete");
  }).length;

  const earthen = dams.filter((d) => {
    const type =
      d["Type of Small Dam (Concrete/Earthen)"] ||
      d["Type of Small Dam (Concrete/Earthen/other)"] ||
      "";

    return type.toLowerCase().includes("earthen");
  }).length;

  // Total Storage Capacity (AF)
  const totalStorage = dams.reduce(
    (sum, dam) => sum + (Number(dam["Storage Capacity (AF)"]) || 0),
    0
  );

  // Total CCA (Acres)
  const totalCCA = dams.reduce(
    (sum, dam) => sum + (Number(dam["CCA (Acres)"]) || 0),
    0
  );

  const cards = [
    {
      title: "Total Dams",
      value: total,
      color: "#1976d2",
    },
    {
      title: "Completed",
      value: completed,
      color: "#2e7d32",
    },
    {
      title: "Ongoing",
      value: ongoing,
      color: "#f57c00",
    },
    {
      title: "Concrete",
      value: concrete,
      color: "#757575",
    },
    {
      title: "Earthen",
      value: earthen,
      color: "#4e7f73",
    },
    {
      title: "Total Storage (AF)",
      value: totalStorage.toLocaleString(),
      color: "#6a1b9a",
    },
    {
      title: "Total CCA (Acres)",
      value: totalCCA.toLocaleString(),
      color: "#00897b",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(170px, 190px))",
        justifyContent: "center",
        gap: "15px",
        marginBottom: "20px",
      }}
    >
      {cards.map((card, index) => (
        <div
          key={index}
          style={{
            background: card.color,
            color: "white",
            padding: "12px",
            borderRadius: "8px",
            textAlign: "center",
            boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "30px",
              lineHeight: "1.1",
            }}
          >
            {card.value}
          </h1>

          <h3
            style={{
              marginTop: "8px",
              marginBottom: 0,
              fontSize: "15px",
              fontWeight: "bold",
            }}
          >
            {card.title}
          </h3>
        </div>
      ))}
    </div>
  );
}