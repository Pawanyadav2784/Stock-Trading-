function AccountTypesSection() {
    return ( 
        <section className="py-5 text-center">
      <div className="container">
        <h2 style={{ fontWeight: "500" }}>
          Explore different account types
        </h2>

        <div className="row mt-5">
          {[
            "Individual Account",
            "HUF Account",
            "NRI Account",
            "Corporate / LLP",
          ].map((type, index) => (
            <div className="col-md-6 mb-4" key={index}>
              <div
                className="p-4"
                style={{
                  border: "1px solid #eee",
                  borderRadius: "6px",
                }}
              >
                {type}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
     );
}

export default AccountTypesSection;