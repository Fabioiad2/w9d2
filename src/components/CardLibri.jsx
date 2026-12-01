import { Card, CardBody, CardText, CardTitle, Col } from "react-bootstrap"

const CardLibri = ({datiFiltrati})=>{
    return <>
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
    </> 
}
export default CardLibri