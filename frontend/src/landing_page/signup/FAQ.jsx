function FAQ() {
    return ( 
        <section
      className="py-5"
      style={{ backgroundColor: "#fafafa" }}
    >
      <div className="container">
        <h2 className="text-center" style={{ fontWeight: "500" }}>
          FAQs
        </h2>

        <div className="mt-4">
          <div className="border-bottom py-3">
            What is a Zerodha account?
          </div>
          <div className="border-bottom py-3">
            Is account opening free?
          </div>
          <div className="border-bottom py-3">
            Are there maintenance charges?
          </div>
          <div className="border-bottom py-3">
            Can I open without bank account?
          </div>
        </div>
      </div>
    </section>
     );
}

export default FAQ;