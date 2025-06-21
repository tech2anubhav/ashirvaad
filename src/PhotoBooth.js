
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import prasad1 from './assets/images/malPua-1.png';
import prasad2 from './assets/images/khaja-1.png';
import tempele from './assets/images/gate.png';
import photoFrame from './assets/images/frame.png';


function PhotoBooth() {
  return (
   <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="innerPages photoboothPage pt-20 pb-40" >
      <img src={logoMain} alt="" className="max-w-50 me-auto " />
        <h2>Click Your Selfie</h2>
        <div className="photoboothOuter">
            <img src={photoFrame} alt=''/>   
        </div>
       <div className="text-center"> <button className="btn  position-inherit">Download</button></div>
</div>


        </div>
  );
}

export default PhotoBooth;
