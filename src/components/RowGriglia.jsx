import { Button, ButtonGroup, Card, CardBody, CardImgOverlay, CardText, CardTitle, Col, Container, Row } from 
"react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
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
        
            <ButtonGroup className={this.state.filter == 'titolo' && 'btn btn-dark'} onClick={()=>this.setFilter('titolo')}>Titolo</ButtonGroup>
            <ButtonGroup className={this.state.filter == 'crescente' && 'btn btn-dark'}  onClick={()=>this.setFilter('crescente')}>Prezzo Cresente</ButtonGroup>
            <ButtonGroup className={this.state.filter == 'decrescente' && 'btn btn-dark'}  onClick={()=>this.setFilter('decrescente')}>Prezzo Decresente</ButtonGroup>

            <Row >
                    <CardLibri datiFiltrati={datiFiltrati}/>
            </Row>
    </Container>
    }
}
export default RowGriglia