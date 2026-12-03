import { Button, Card, CardBody, CardText, CardTitle, Col, Modal, Spinner } from "react-bootstrap"
import ModalReview from "./Modal"

const CardLibri = ({ datiFiltrati, selectBook, review, IsModalOpen, showModal, isLoading }) => {
    return <>
        {datiFiltrati.map(d => {
            return <Col key={d.asin} className="my-3" sm={12} md={6} lg={3} >
                <Card className={review[0]?.elementId == d.asin ? 'cardFocus' : ''} onClick={() => selectBook(d.asin)} style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={d.img} />
                    <CardBody className="p-4">
                        <CardTitle>{d.title}</CardTitle>
                        <CardText>{d.price}</CardText>
                    </CardBody>
                </Card>
            </Col>
        })}

       <ModalReview review={review} isLoading={isLoading} showModal={showModal} IsModalOpen={IsModalOpen}/>
    </>
}
export default CardLibri