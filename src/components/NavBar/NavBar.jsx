import { BrowserRouter, Routes } from "react-router-dom";
//BrowserRouter: Container que vai envolver tudo relacionado as rotas. E vai habilitar essa funcionalidade.

//Routes: Uma caixa que vai envolver todas as rotas.  

//Route <Route /> Define uma rota individual. Nele que vamos chamar os componentes. Ex: <Route path="/projetos" element={<Projetos />} />

//Link é usado para criar links entre as páginas, substituindo a tag <a>.

import Inicio from "../Inicio/Inicio"
import Projetos from "../Projetos/Projetos"
import Contatos from "../Contatos/Contatos";
function NavBar() {
    return(
        <BrowserRouter>
        <nav>
            <ul>
                <link to="/">
                    <li>Inicio</li>
                </link>

                <link to="/">
                    <li>Projetos</li>
                </link>

                <link to="/">
                    <li>Contatos</li>
                </link>
            
            </ul>
        </nav>
       
     <Routes>
        <route path="/" element={<inicio/>} />
        <route path="/projetos" element={<Projetos/>} />
        <route path="/contatos" element={<Contatos/>} />

         {/* rota inicio
        rota projetos
        rota contatos */}

     </Routes>
      </BrowserRouter>
    )
}

export default NavBar
