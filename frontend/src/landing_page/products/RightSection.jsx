function RightSection({
    imageURL,
    productName,
    productDescription,
    learnMore,
}) {
    return (
     
          <div className="container  ">
        <div className="row ">
            
            <div className=" col-5 "style={{ marginTop:"15%", padding:"3%"}} >
                <h1>{productName}</h1>
                <p>{productDescription} </p>

                <div className="mt-4">
            
                <a href={learnMore} style={{ textDecoration:"none"}}> Learn More <i className="fa fa-arrow-right ms-3" aria-hidden="true"></i></a>
                </div>

            </div>
            <div className=" col-6 p-5">
                <img src={imageURL} style={{width:"140%"}} />
            </div>
            <div className="col-1"></div>
        </div>
       </div>
      );
}

export default RightSection;