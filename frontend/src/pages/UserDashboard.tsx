import Navbar from "../component/Navbar"
import Sidemenu from "../component/Sidemenu"
import Home from "../component/Home"
const Dashboard = () => {
  return (
    <div className="dashboard">
      <style>
        {`.dashboard {
            display: flex;
            flex-direction: row; 
          }
          .home{
            display:flex;
            flex-direction:column;
          }
          
        `}
      </style>
      
        <Sidemenu/>
        
        <div style={{ flex: 1 }}>
        
        <div className="home">
          <Navbar />
          <Home/>
        </div>
       </div>
    </div>
  )
}

export default Dashboard