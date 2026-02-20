function Stats() {
    return ( 
    <div className="cantainer p-5" >
        <div className="row p-5" >
            <div className=" col-6 p-5">
                <h1 className="mb-5">Trust with confidence</h1>
                <h3>Customer-first always</h3>
                <p className="text-muted">That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of 
                    equity investments, making us India’s largest broker;
                     contributing to 15% of daily retail exchange volumes in India.</p>

                     <h3>No spam or gimmicks</h3>
                     <p className="text-muted">No gimmicks, spam, "gamification", or 
                        annoying push notifications. High quality 
                        apps that you use at your pace, the way you
                         like. <a href="/"> Our philosophies.</a>
                     </p>

                     <h3>The Zerodha universe</h3>
                     <p className="text-muted">Not just an app, but a whole ecosystem. 
                        Our investments in 30+  fintech startups 
                        offer you tailored services specific to your needs.
                     </p>

                     <h3>Do better with money</h3>
                     <p className="text-muted">With initiatives like <a href="/"> Nudge </a>and <a href="/"> Kill Switch</a>, 
                        we don't just facilitate transactions,
                         but actively help you do better with your money.</p>

            </div>
              <div className=" col-6 p-5">
                <img src="media\images\ecosystem.png" alt="Stats" style={{width:"110%"}}/>
                <div className="text-center">
                <a href="/" className="mx-4">Explore our products <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
                <a href="/">Try Kite demo <i class="fa fa-arrow-right" aria-hidden="true"></i></a>
              </div>
              </div>
              
        </div>
    </div>
     );
}

export default Stats;