
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import malpuraReady from './assets/images/malpura-Redey.png';



function PrasadReady() {
  return (
   <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="innerPages pt-20 selectPrasadPage pb-30" >
      <img src={logoMain} alt="" className="max-w-50 me-auto " />
        <div className="loginForm selectPrasad ">
           <h2 className="large">Your Prasad is Ready </h2>
               
               <img src={malpuraReady} alt="" className=" me-auto" />
    </div>
     <div className="text-center"> <button className='btn position-inherit'>Submit</button></div>
      
</div>


        </div>
  );
}

export default PrasadReady;
