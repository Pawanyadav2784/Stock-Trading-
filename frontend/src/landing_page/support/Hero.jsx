function Hero() {
    return ( 
      <section className="container-fluid" id="supportHero">
        <div className="p-3 " id="supportWrapper">
        <h3>Sopport Portal</h3>
        <a href="">Track Tickets</a>
        </div>
        <div className=" row p-3 " >
            <div className="col-6 p-3  ">
                <h1 className="fs-3">search for an answer or brower help topic to create a ticket</h1>
                <input placeholder="Eg: How do I open my account F&O..." /><br />
                <a href="">Track account opening</a><br />
                 <a href="">Track segment activation</a><br />
                  <a href="">Intady margin</a><br />
                   <a href="">Kite user manual</a>
            </div>
            <div className="col-6 p-3  ">
                <h1 className="fs-3 mx-4">feature</h1>
               <ol start="1">
                  <li>  <a href="">Current takeover and delisting-january 2025</a></li>
                  <li>  <a href="">Latest intraday leverages -MIS %CO</a></li>
               </ol>

            </div>
            
           
        </div>
      </section>
     );
}

export default Hero;