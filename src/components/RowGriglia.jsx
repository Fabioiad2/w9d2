import {Container, Row } from 
"react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
class RowGriglia extends Component{
    state = {filter:''}
     setFilter = (parametro) => {
        this.setState({ filter: parametro })
    }
    
    render(){
        let datiFiltrati = [...dati]
       switch(this.state.filter){
        case 'titolo' : datiFiltrati.sort((a,b)=> a.title.localeCompare(b.title))
        break
        case 'crescente': datiFiltrati.sort((a,b)=>a.price - b.price)
        break
        case'decrescente': datiFiltrati.sort((a,b)=>b.price - a.price )
        break
       }
    return <Container>

            <RowFiltri filter={this.setFilter} obj={this.state}/>

            <Row >
                    <CardLibri datiFiltrati={datiFiltrati}/>
            </Row>
    </Container>
    }
}
export default RowGriglia