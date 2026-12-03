import { Button, Card, CardBody, CardText, CardTitle, Col, Modal } from "react-bootstrap"

const CardLibri = ({ datiFiltrati, openModal, review, showModal ,closeModal }) => {
    console.log(review, "review")
    return <>
        {datiFiltrati.map(d => {
            return <Col key={d.asin} className="my-3" sm={12} md={6} lg={3} >
                <Card className={review[0]?.elementId == d.asin ? 'cardFocus' : ''} onClick={() => openModal(d.asin)} style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={d.img} />
                    <CardBody className="p-4">
                        <CardTitle>{d.title}</CardTitle>
                        <CardText>{d.price}</CardText>
                    </CardBody>
                </Card>
            </Col>
        })}

        <Modal show={showModal} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <h4>Recensioni</h4>
            {review.map(r=>{
                return <>
                    <h4>{r.comment}</h4>
                    <p>{r.rate}</p>
                    <p>{r.author}</p>
                    <hr />
                </>
            })}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>
            Close
          </Button>
          
        </Modal.Footer>
      </Modal>
    </>
}
export default CardLibri