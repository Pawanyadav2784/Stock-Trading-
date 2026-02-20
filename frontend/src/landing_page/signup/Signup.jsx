import AccountTypesSection from "./AccountTypesSection";
import Benefits from "./Benefits";
import FAQ from "./FAQ";
import Hero from "./Hero";
import InvestmentOptions from "./InvestmentOptions"
import Steps from "./Steps";

function Singup() {
    return ( 
       <>
       <Hero/>
       <InvestmentOptions/>
       <Steps/>
       <Benefits/>
       <AccountTypesSection/>
       <FAQ/>
       </>
     );
}

export default Singup;