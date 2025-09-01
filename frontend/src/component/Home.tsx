import Meals from './Home/Meals';
import Nutrition from './Home/Nutrition';

const Home = () => {
  return (
    <div className='home'>
        <style>
            {`
                .home{
                color:white;
                display:flex;
                flex-direction:column;
                background:#191919;
      
                }
                .section{
                display:flex;
                justify-content:space-between;
                padding-bottom:7rem;
                }
                
                .nutrition {
                  width: 55%;
                }
                footer{
                  height: 4rem;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  color: #666;
                  font-size: 14px;
                }
                hr{
                border: none;
                height: 0.4px;
                background-color: #415185;
                width: 80%;
                margin: 20px auto;

                }
                @media only screen and (max-width: 1000px) {
                  .section {
                    flex-direction: column;
                    padding-bottom: 2rem;
                  }
                  .nutrition {
                    width: 100%;
                    margin-top: 2rem;
                  }
                }


            `}
        </style>
        <div className='section'>
          <div className="meal"><Meals/></div>
          <div className='nutrition'><Nutrition/></div>
        </div>
        <hr />
        <footer>@2025  Eat This Much, Inc.</footer>
        
    </div>
  )
}

export default Home