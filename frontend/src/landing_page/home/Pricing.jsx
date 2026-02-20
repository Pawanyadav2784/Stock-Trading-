function Pricing() {
    return (
       <div className="container p-4">
        <div className=" row">
            <div className="col-4 ">
                <h1>Unbeatable pricing</h1>
                <p>We pioneered the concept of 
                    discount broking and price 
                    transparency in India. Flat fees 
                    and no hidden charges.</p>
            <a href="/" className="mx-4">See pricing  <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
            </div>
            <div className="col-2"></div>
            <div className="col-6">
                <div className="row text-center">
                    <div className="col p-2 border ">
                        <h1 className=" mb-3">₹0</h1>
                        <p>Free equity delivery and <br /> direct mutual fund</p>    
                    </div>
                     <div className="col p-2 border">
                        <h1 className="mb-3">₹20</h1>
                        <p>intraday and F&O</p>
                     </div>
                </div>
            </div>
        </div>
       </div>
      );
}

export default Pricing;