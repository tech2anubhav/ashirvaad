
import topBdr from './assets/images/top-border.png';
import bottomBdr from './assets/images/bottom-border.png';
import logoMain from './assets/images/logo.svg';
import tagLine from './assets/images/tagline.png';
import mandirImage from './assets/images/spalash-mandir.png';

import './App.css';

function App() {
  return (
    <div className="App">
        <div className="wraper bgBorder">
          <img src={topBdr} className='top-bdr' alt=''/>
          <img src={bottomBdr} className='bottom-bdr' alt=''/>
<div className="mainArea pt-30">
      <img src={logoMain} alt="" className="max-w-80 me-auto " />
      <img src={tagLine} alt="" className="max-w-80 me-auto mt-15" />
      {/* <img src={mandirImage} alt="" className="max-w-90 me-auto mt-35" /> */}
</div>
<button className="btn">Enter</button>

        </div>
    </div>
  );
}

export default App;
