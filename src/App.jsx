import {Routes,Route,useLocation} from 'react-router-dom';
import {Navbar,Footer} from './components/ui';
import Home from './pages/Home';import {Rooms,RoomDetails} from './pages/Rooms';import Booking from './pages/Booking';
import {Dining,Experiences,Offers,About} from './pages/Info';import Gallery from './pages/Gallery';import Contact from './pages/Contact';import Admin from './pages/Admin';
export default function App(){const {pathname}=useLocation();const admin=pathname.startsWith('/admin');
 return <>{!admin&&<Navbar/>}<Routes><Route path="/" element={<Home/>}/><Route path="/rooms" element={<Rooms/>}/><Route path="/rooms/:id" element={<RoomDetails/>}/><Route path="/booking" element={<Booking/>}/><Route path="/dining" element={<Dining/>}/><Route path="/experiences" element={<Experiences/>}/><Route path="/offers" element={<Offers/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Home/>}/></Routes>{!admin&&<Footer/>}</>}
