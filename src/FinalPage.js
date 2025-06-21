
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import prasad1 from './assets/images/malPua-1.png';
import prasad2 from './assets/images/khaja-1.png';
import tempele from './assets/images/gate.png';


function FinalPage() {
  return (
   <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="innerPages pt-20 selectPrasadPage pb-30" >
      <img src={logoMain} alt="" className="max-w-50 me-auto " />
        <div className="loginForm selectPrasad p-0 ">
               
              <div> <img src={tempele} alt=''/></div>
               <div> <img src={prasad1} alt='' className="max-w-50 me-auto" /> </div>
        </div>
       <div className="text-center  mb-20 mt-20"> <button className="btn  position-inherit">Submit</button></div>
</div>


        </div>
  );
}

export default FinalPage;
