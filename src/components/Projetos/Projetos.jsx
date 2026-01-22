import Projetos from "../"


import { useState } from "react"
// importando o hook useState que nos permite guardar e controlar dados

import PetAdopt from '../../assets/petadopt.png'
import ReciclaTech from '../../assets/reciclatech.png'
import VerdeAcao from '../../assets/verdeacao.png'

function Projetos() {

    // const [valorAtual, funçãoQueMuda] = useState(valorInicial)

   // [ {PetAdopt}, {ReciclaTech}, {Verde Ação}]
    const [projetos, setProjetos] = useState([
        {
            //chave: valor,
            id: 1,
            imagem: PetAdopt,
            nome: "PetAdopt",
            descricao: "Projeto criado para adoção de pets."
        },
        {
            id: 2,
            imagem: ReciclaTech,
            nome: "ReciclaTech",
            descricao: "Projeto focado para facilitar doações de eletrônicos"
        },
        {
            id: 3,
            imagem: VerdeAcao,
            nome: "Verde Ação",
            descricao: "Projeto que conecta interessados em ações voluntárias"
        }
    ])

    return (
        <>
            <h1>Projetos</h1>
            
            <section>

            {projetos.map( (item) => (
                <article key={item.id}>
                    <img src={item.imagem} alt={item.descricao} />
                    <h2>{item.nome}</h2>
                    <p> {item.descricao} </p>
                </article>
            ) )}

            </section>
        
            
            {/* <article>
                <img src="" alt="" />
                <h2></h2>
                <p></p>
            </article> */}
        </>
    )
}

export default Projetos