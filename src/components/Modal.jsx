import { Button, Modal, Spinner } from "react-bootstrap"

const ModalReview = ({showModal,IsModalOpen,isLoading,review})=>{
    return  <Modal show={showModal} onHide={() => IsModalOpen(false)}>
            {isLoading && <Spinner></Spinner>}
            <Modal.Header closeButton>
                <Modal.Title>Modal heading</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h4>Recensioni</h4>
                {review.map(r => {
                    return <div key={r._id}>
                        <h4>{r.comment}</h4>
                        <p>{r.rate}</p>
                        <p>{r.author}</p>
                        <hr />
                    </div>
                })}
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={() => IsModalOpen(false)}>
                    Close
                </Button>

            </Modal.Footer>
        </Modal>
}

export default ModalReview