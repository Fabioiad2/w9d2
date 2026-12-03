import { Container, Row, Spinner } from
    "react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
import { COMMENTS_URL } from "../config"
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

            <RowFiltri takeInputValue={this.takeInputValue} filter={this.setFilter} obj={this.state} />

            <Row >
                <p className="my-4">{datiFiltrati.length}Libri</p>
                {datiFiltrati.length <= 0 && <h4>Non ci sono Libri</h4>}
                <CardLibri selectBook={this.openReviewModal} showModal={this.state.showModal} isLoading={this.state.isLoading} IsModalOpen={this.IsModalOpen} review={this.state.review} datiFiltrati={datiFiltrati} />
            </Row>
        </Container>
    }
}
export default RowGriglia