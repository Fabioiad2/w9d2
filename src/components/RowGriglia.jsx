import { Button, ButtonGroup, Card, CardBody, CardImgOverlay, CardText, CardTitle, Col, Container, Row } from 
"react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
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
                    {datiFiltrati.map(d=>{
                        return <Col  key={d.asin} className="my-3" sm={12} md={6} lg={3} >
                         <Card   style={{ width: '18rem' }}>
                        <Card.Img  variant="top" src={d.img} />
                        <CardBody className="p-4">
                        <CardTitle>{d.title}</CardTitle>
                        <CardText>{d.price}</CardText>
                        </CardBody>
                        </Card>
                </Col>
                    })}
            </Row>
    </Container>
    }
}
export default RowGriglia