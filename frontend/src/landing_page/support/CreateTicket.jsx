function CreateTicket() {
  return (
    <div className="container">
      <div className="row mt-5 mb-5">
        <h1 className="fs-5 mb-4">
          To create a ticket, select a relevant topic
        </h1>

        {/* Column 1 */}
        <div className="col-4">
          <h4 className="fs-5"><i class="fa fa-plus-circle" aria-hidden="true"></i>Account Opening</h4>
          <a href="#" style={{textDecoration:"none"}}>Open demat account</a><br />
          <a href="#"  style={{textDecoration:"none"}}>Minor demat account</a><br />
          <a href="#" style={{textDecoration:"none"}}>NRI demat account</a><br />
          <a href="#" style={{textDecoration:"none"}}>Commodity</a><br />
          <a href="#" style={{textDecoration:"none"}}>Dematerialisation</a><br />
          <a href="#" style={{textDecoration:"none"}}>Fund transfer</a><br />
          <a href="#" style={{textDecoration:"none"}}>MTF</a><br />
          <a href="#" style={{textDecoration:"none"}}>Referral program</a>
        </div>

        {/* Column 2 */}
        <div className="col-4">
          <h4 className="fs-5"><i class="fa fa-user-circle-o" aria-hidden="true"></i>Your Zerodha Account</h4>
          <a href="#" style={{textDecoration:"none"}}>Login credentials</a><br />
          <a href="#" style={{textDecoration:"none"}}>Account modification</a><br />
          <a href="#" style={{textDecoration:"none"}}>DP ID & bank details</a><br />
          <a href="#" style={{textDecoration:"none"}}>Your profile</a><br />
          <a href="#" style={{textDecoration:"none"}}>Transfer of shares</a>
        </div>

        {/* Column 3 */}
        <div className="col-4">
          <h4 className="fs-5"> <i class="fa fa-signal" aria-hidden="true"></i>Trading & Platforms</h4>
          <a href="#" style={{textDecoration:"none"}}>Kite web & mobile</a><br />
          <a href="#" style={{textDecoration:"none"}}>Margin & leverage</a><br />
          <a href="#" style={{textDecoration:"none"}}>Order types</a><br />
          <a href="#" style={{textDecoration:"none"}}>Trading FAQs</a><br />
          <a href="#" style={{textDecoration:"none"}}>GTT</a>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
