
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import tagLine from './assets/images/tagline.png';
import mandirImage from './assets/images/spalash-mandir.png';

import './App.css';

function Login() {
  return (
   <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="innerPages pb-30 " >
      <img src={logoMain} alt="" className="max-w-50 me-auto " />
        <div className="loginForm ">
                <h2 className="">Fill Your Details</h2>
                <form>
                      
                    <div className="formGroup">
                            <label>Name</label>
                            <input type='text' placeholder='' className='formControl'/>
                    </div>
                     <div className="formGroup">
                            <label>Mobile</label>
                            <input type='text' placeholder='' className='formControl'/>
                    </div>
                    <div className="text-center mt-50"><button className="btn position-inherit">Next</button></div>
                    
                </form>
        </div>
</div>


        </div>
  );
}

export default Login;
