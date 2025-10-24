import DataPemesanan from "./DataPemesanan";
import Pemesanan from "./Pemesanan";
import DataLayanan from "./DataLayanan";
import HalamanAwal from "./HalamanAwal";
import Layanan from "./Layanan";
import Login from "./Login";
import Register from "./Register";
import Movie from "./Layanan";
import { Routes, Route } from 'react-router-dom';

function AppRoutes() {
    return(
        <div className="container">

            <Routes>
                <Route path="/DataLayanan" element={<DataLayanan/>}/>
                <Route path="/" element={<HalamanAwal/>}/>
                <Route path="/Layanan" element={<Layanan/>}/>
                <Route path="/Layanan/:id" element={<Layanan />} />
                <Route path="/DataPemesanan" element={<DataPemesanan />} />
                <Route path="/Pemesanan/:id" element={<Pemesanan />} />
                <Route path="/Pemesanan" element={<Pemesanan />} />
                <Route path="/Login" element={<Login/>}/>
                <Route path="/Register" element={<Register />} />
                <Route path="/Movie" element={<Movie />} />
                <Route path="/Movie/:id" element={<Movie />} />
            </Routes>
        </div>
    )
}

export default AppRoutes;