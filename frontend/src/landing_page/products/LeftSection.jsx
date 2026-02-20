function LeftSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googleplay,
    appStore,
}) {
    return ( 
       <div className="container  ">
        <div className="row ">
            <div className=" col-5 p-5">
                <img src={imageURL} style={{width:"150%"}} />
            </div>
            <div className="col-1"></div>
            <div className=" col-6 "style={{ marginTop:"8%", paddingLeft:"13%"}} >
                <h1>{productName}</h1>
                <p>{productDescription} </p>

                <div className="mt-4">
                <a href={tryDemo} style={{textDecoration:"none"}}>  Try demo <i className="fa fa-arrow-right ms-3" aria-hidden="true"></i></a>
                <a href={learnMore} style={{ textDecoration:"none", marginLeft:"90px"}}> Learn More <i className="fa fa-arrow-right ms-3" aria-hidden="true"></i></a>
                </div>

                <div className="mt-3">
                   <a href={googleplay}> <img src="media\images\googlePlayBadge.svg"  /></a>
                   <a href={appStore} > <img src="media\images\appstoreBadge.svg" 
                   style={{marginLeft:"50px"}} /> </a>
                </div>
                
            </div>
        </div>
       </div>
     );
}

export default LeftSection;