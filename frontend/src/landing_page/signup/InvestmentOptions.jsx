function InvestmentOptions() {
    return (
         <section className="py-5 text-center">
      <div className="container">
        <h2 style={{ fontWeight: "500" }}>
          Investment options with Zerodha demat account
        </h2>

        <div className="row mt-5">
          {[
            { title: "Stocks", desc: "Invest in exchange-listed securities" },
            { title: "Mutual Funds", desc: "Commission-free direct funds" },
            { title: "IPO", desc: "Apply instantly via UPI" },
            { title: "Futures & Options", desc: "Hedge market risk" },
          ].map((item, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div
                className="p-4"
                style={{
                  border: "1px solid #eee",
                  borderRadius: "6px",
                }}
              >
                <h5>{item.title}</h5>
                <p className="text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="btn mt-3"
          style={{ backgroundColor: "#387ed1", color: "white" }}
        >
          Explore Investments
        </button>
      </div>
    </section>
      );
}

export default InvestmentOptions;