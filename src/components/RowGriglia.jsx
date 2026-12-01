import { Button, ButtonGroup, Card, CardBody, CardImgOverlay, CardText, CardTitle, Col, Container, Row } from 
"react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
class RowGriglia extends Component{
    state = {filter:''}
    setFilter(parametro){
        this.setState({filter:parametro})
        console.log(this.state)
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

            <RowFiltri obj={this}/>

            <Row >
                    <CardLibri datiFiltrati={datiFiltrati}/>
            </Row>
    </Container>
    }
}
export default RowGriglia