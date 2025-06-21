
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import prasad1 from './assets/images/malPua-1.png';
import prasad2 from './assets/images/khaja-1.png';
import chakki from './assets/images/aashirvaad-chakki.png';
import bowl from './assets/images/bowl.png';
import ghee from './assets/images/ghee.png';
import milk from './assets/images/milk.png';
import sooji from './assets/images/sooji.png';
import sugar from './assets/images/sugar.png';


function MakeMalpua() {
  return (
   <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="innerPages pt-20 selectPrasadPage" >
      <img src={logoMain} alt="" className="max-w-50 me-auto " />
        <div className="loginForm selectPrasad ">
                <h2 className='small'>Make your malpua  </h2>
                <div className="recipeItems">
                        <img src={chakki} className='chakkiImg' alt=''/>
                        <img src={milk} className='milkImg' alt=''/>
                         <img src={sooji} className='soojiImg' alt=''/>
                        
                       
                </div>
                <div className="itemsBttom"> 
                    <img src={sugar} className='sugarImg' alt=''/>
                   <img src={ghee} className='gheeImg' alt=''/>
                </div>

                <div className="importBowl text-center" >
                     <img src={bowl} className="me-auto" alt=''/>
                     <p>Drag and Drop 
item in Bowl</p>
                </div>

        

        </div>
      
</div>


        </div>
  );
}

export default MakeMalpua;
