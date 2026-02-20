function Brokerage() {
    return ( 
        <div className="container">
            <div className="row mt-5 p-5  border-top">
                <div className="col-6">
                    <h1 className="fs-5 "> <a href="" style={{textDecoration:"none",marginLeft:"4%"}}>Brokerage calculator</a></h1>
                    <ul>
                        <li>Brokerage: ₹0 (FREE)</li>
                        <li>STT/CTT: 0.1% (Buy + Sell)</li>
                        <li>Exchange Charges: ~0.00325%</li>
                        <li>SEBI Charges: ₹10 / crore</li>
                        <li>Stamp Duty: 0.015% (Buy side only)</li>
                        <li>GST: 18% (Brokerage + Exchange charges par)</li>
                    </ul>
                </div>
                <div className="col-6">
                    <h1 className="fs-5"> <a href="" style={{marginLeft:"4%",textDecoration:"none"}}> List of charge</a></h1>
                    <ul>
                        <li>List of charge</li>
                        <li>Equity Futures: ₹20 per order</li>
                        <li>Equity Options: ₹20 per order</li>
                        <li>Currency: 0.03% or ₹20</li>
                        <li>Commodity: 0.03% or ₹20</li>
                        <li>Equity Intraday: 0.03% or ₹20 per order (whichever is lower)</li>
                    </ul>
                </div>
            </div>
        </div>
     );
}

export default Brokerage;