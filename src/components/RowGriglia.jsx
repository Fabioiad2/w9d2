import { Col, Container, Row, Spinner } from
    "react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
import { COMMENTS_URL, authHeaders } from "../config"
import ModalReview from "./Modal"
class RowGriglia extends Component {
    state = {
        filter: '',
        form: {
            ricerca: '',
            prezzoMassimo: ''
        },
        newReviewForm: {
            comment: '',
            rate: '',
            elementId: ''
        },
        newReviewError: '',
        review: [],
        showModal: false,
        isLoading: false
    }
    setFilter = (parametro) => {
        this.setState({ filter: parametro })
    }

  

    takeInputValue = (e) => {
        const { name, value } = e.target
        this.setState((prevState) => ({
            form: {
                ...prevState.form,
                [name]: value
            }
        }
        ))
    }
    takeReviewInputValue = (e) => {
        const { name, value } = e.target
        this.setState(prev => ({
            newReviewForm: {
                ...prev.newReviewForm,
                [name]: value
            }
        }))
    }

    newReview = async (e) => {
        e.preventDefault()
        const { newReviewForm, isLoading } = this.state
        const { comment, rate, elementId } = newReviewForm
        const voto = Number(rate)

        if (isLoading || !elementId) return
        if (!comment.trim() || !Number.isInteger(voto) || voto < 1 || voto > 5) {
            this.setState({ newReviewError: 'Inserisci un commento e un voto da 1 a 5.' })
            return
        }

        try {
            this.setState({ isLoading: true, newReviewError: '' })
            const response = await fetch(COMMENTS_URL, {
                method: 'POST',
                headers: { ...authHeaders(), 'Content-Type': 'application/json' },
                body: JSON.stringify({ comment: comment.trim(), rate: voto, elementId })
            })

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            if (this.state.newReviewForm.elementId === elementId) {
                this.setState({ newReviewForm: { comment: '', rate: '', elementId } })
                await this.takePost(elementId)
            }
        } catch (err) {
            console.error(err)
            this.setState(prev => prev.newReviewForm.elementId === elementId
                ? { newReviewError: 'Impossibile salvare la recensione. Riprova.' }
                : null)
        } finally {
            this.setState(prev => prev.newReviewForm.elementId === elementId
                ? { isLoading: false }
                : null)
        }
    }

    takePost = async (bookid) => {
        try {
            this.setState(prev => ({ ...prev, isLoading: true }))
            const response = await fetch(`${COMMENTS_URL}${bookid}`, {
                headers: authHeaders(),
            });

            if (!response.ok) {
                throw new Error()
            }

            const posts = await response.json()

            this.setState(prev => prev.newReviewForm.elementId === bookid
                ? { review: posts }
                : null)
        } catch (err) {
            console.log(err)
        }
        finally {

            this.setState(prev => prev.newReviewForm.elementId === bookid
                ? { isLoading: false }
                : null)

        }
    }
    IsModalOpen = (choice) => {
        this.setState(prev => ({ ...prev, showModal: choice }))

    }

    openReviewModal = (bookid) => {
        this.setState({
            newReviewForm: { comment: '', rate: '', elementId: bookid },
            newReviewError: '',
            review: []
        })
        this.takePost(bookid)
        this.IsModalOpen(true)
    }



    componentDidMount() {
        this.state.review = []

    }
  

  deleteReview = async (obj) => {
    try {
        const response = await fetch(`${COMMENTS_URL}${obj._id}`, {
            method: 'DELETE',
            headers: authHeaders()
        })

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }

        await this.takePost(obj.elementId)
    } catch (error) {
        console.error(error)
    }
}

    render() {
        const { review, isLoading, showModal, newReviewForm, newReviewError } = this.state;
        const { takeInputValue, takeReviewInputValue, setFilter, newReview, deleteReview } = this;
        let datiFiltrati = [...dati]
        datiFiltrati = datiFiltrati.filter((d) =>
            d.title.toLowerCase().includes(this.state.form.ricerca.toLowerCase()) &&
            (this.state.form.prezzoMassimo > 0
                ? d.price <= Number(this.state.form.prezzoMassimo)
                : true)
        )

        switch (this.state.filter) {
            case 'titolo': datiFiltrati.sort((a, b) => a.title.localeCompare(b.title))
                break
            case 'crescente': datiFiltrati.sort((a, b) => a.price - b.price)
                break
            case 'decrescente': datiFiltrati.sort((a, b) => b.price - a.price)
                break
        }
        return <Container>
            <ModalReview
                deleteReview={deleteReview}
                review={review}
                isLoading={isLoading}
                showModal={showModal}
                IsModalOpen={this.IsModalOpen}
                newReviewForm={newReviewForm}
                newReview={newReview}
                newReviewError={newReviewError}
                takeReviewInputValue={takeReviewInputValue}
            />
            <RowFiltri takeInputValue={takeInputValue} filter={setFilter} obj={this.state} />

            <Row >
                <p className="my-4">{datiFiltrati.length}Libri</p>
                {datiFiltrati.length <= 0 && <h4>Non ci sono Libri</h4>}
                {datiFiltrati.map(d => (
                    <Col key={d.asin} className="my-3" sm={12} md={6} lg={3} >
                        <CardLibri obj={d} selectBook={this.openReviewModal} showModal={showModal} isLoading={isLoading} review={this.state.review} datiFiltrati={datiFiltrati} />
                    </Col>
                )
                )}
            </Row>
        </Container>
    }
}
export default RowGriglia
