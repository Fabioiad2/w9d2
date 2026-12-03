import { Col, Container, Row, Spinner } from
    "react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
import { COMMENTS_URL } from "../config"
import ModalReview from "./Modal"
class RowGriglia extends Component {
    state = {
        filter: '',
        form: {
            ricerca: '',
            prezzoMassimo: ''
        },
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
    takePost = async (bookid) => {
        try {
            this.setState(prev => ({ ...prev, isLoading: true }))
            const response = await fetch(`${COMMENTS_URL}${bookid}`, {
                headers: {
                    Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
                },
            })

            if (!response.ok) {
                throw new Error()
            }

            const posts = await response.json()

            this.setState(prev => ({ ...prev, review: posts }))
        } catch (err) {
            console.log(err)
        }
        finally {

            this.setState(prev => ({ ...prev, isLoading: false }))

        }
    }
    IsModalOpen = (choice) => {
        this.setState(prev => ({ ...prev, showModal: choice }))

    }

    openReviewModal = (bookid) => {
        this.takePost(bookid)
        this.IsModalOpen(true)
    }



    componentDidMount() {
        this.state.review = []
    }

    render() {
        const { review, isLoading, showModal } = this.state;
        const { takeInputValue, setFilter } = this;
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
                review={review}
                isLoading={isLoading}
                showModal={showModal}
                IsModalOpen={this.IsModalOpen}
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