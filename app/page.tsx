export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f7f7f7",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          background: "white",
          borderRadius: "24px",
          padding: "50px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "20px"
          }}
        >
          Tudd meg, hol veszít vásárlókat a webshopod
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#666",
            marginBottom: "30px"
          }}
        >
          A LeakLens Audit megmutatja a webshopod
          szűk keresztmetszeteit és potenciális
          bevételkiesési pontjait.
        </p>

        <a href="/audit">
          <button
            style={{
              background: "black",
              color: "white",
              border: "none",
              borderRadius: "14px",
              padding: "18px 30px",
              fontSize: "18px",
              cursor: "pointer"
            }}
          >
            Audit indítása
          </button>
        </a>

        <div
          style={{
            marginTop: "60px",
            borderTop: "1px solid #eee",
            paddingTop: "20px",
            display: "flex",
            gap: "20px"
          }}
        >
          <a href="/aszf">ÁSZF</a>
          <a href="/adatkezeles">Adatkezelés</a>
          <a href="/impresszum">Impresszum</a>
        </div>
      </div>
    </main>
  );
}