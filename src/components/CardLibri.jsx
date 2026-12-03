import { Button, Card, CardBody, CardText, CardTitle, Col, Modal, Spinner } from "react-bootstrap"
import ModalReview from "./Modal"

const CardLibri = ({selectBook, review,obj}) => {
    return <Card className={review[0]?.elementId == obj.asin ? 'cardFocus' : ''} onClick={() => selectBook(obj.asin)} style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={obj.img} />
                    <CardBody className="p-4">
                        <CardTitle>{obj.title}</CardTitle>
                        <CardText>{obj.price}</CardText>
                    </CardBody>
                </Card>
    
}
export default CardLibri