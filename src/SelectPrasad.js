
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import prasad1 from './assets/images/malPua-1.png';
import prasad2 from './assets/images/khaja-1.png';





import './App.css';

function SelectPrasad() {
  return (
   <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="innerPages pt-20 selectPrasadPage pb-40" >
      <img src={logoMain} alt="" className="max-w-50 me-auto " />
        <div className="loginForm selectPrasad ">
                <h2 className='small'>Select Your Prasad </h2>
                <ul className="selectPrasadListing">
                    <li>
                        <span className="pr-20">Malpua </span>
                        <span> <img src={prasad1} alt=''/> </span>
                    </li>
                       <li>
                          <span> <img src={prasad2} alt=''/> </span>
                        <span className="pl-20">Khaja  </span>
                      
                    </li>
                </ul>
        </div>
       <div className="text-center"> <button className="btn  position-inherit">NEXT</button></div>
</div>


        </div>
  );
}

export default SelectPrasad;
