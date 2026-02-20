function Education() {
    return ( 
     <div className="container p-4">
        <div className="row">
            <div className="col-6">
                <img src="media\images\education.svg" alt="Education" style={{width:"80%"}}/>
            </div>
             <div className="col-6 p-5">
                <h2 className="mb-3">Free and open market education</h2>
                <p>Varsity, the largest online stock market education book in the world covering 
                    everything from the basics to advanced trading.</p>
                     <a href="/" style={{textDecoration:"none"}} >Varsity <i class="fa fa-arrow-right" aria-hidden="true"></i></a>

                     <p>TradingQ&A, the most active trading and
                         investment community in India for all 
                         your market related queries.</p>
                     <a href="/" style={{textDecoration:"none"}} >TradingQ&A  <i class="fa fa-arrow-right" aria-hidden="true"></i></a>     
             </div>
        </div>
     </div>
     );
}

export default Education;