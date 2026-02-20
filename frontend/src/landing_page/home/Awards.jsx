function Awards() {
    return ( 
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
              <img src="media/images/largestBroker.svg" alt="Awards" />
              </div>
                <div className="col-6 p-5 mt-3">
                    <h1>Largest stock broken in India</h1>
                    <p>2+ million Zerodha client contribute to over 15% off all retail order
                         volumes in india daily by tradin an d investing in:
                    </p>
                    <div className="row">
                        <div className="col-6">
                            <ul>
                                 <li><p>Futute and opction</p></li>
                                 <li><p>commodity derivative </p></li>
                                 <li><p>currencyderivatives</p></li>
                            </ul>
                        </div>
                         <div className="col-6">
                             <ul>
                               <li><p>Stock &Ipos</p></li>
                               <li><p>Direct mutual funds</p> </li>
                               <li><p>Bonds and goal</p></li>
                              </ul>
                         </div>
                    </div>
                   <img src="media\images\pressLogos.png" alt="Award" style={{width:"90%"}} />
                </div>
            </div>
        </div>
     );
}

export default Awards;