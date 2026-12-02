import { Col, Container, FormControl, FormLabel, FormSelect, Row } from
    "react-bootstrap"
import dati from '../assets/data/fantasy.json'
import { Component } from "react"
import CardLibri from "./CardLibri"
import RowFiltri from "./RowFiltri"
class RowGriglia extends Component {
    state = {
        filter: '',
        form: {
            ricerca: '',
            prezzoMassimo:0
        }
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
        console.log(name.value)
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

            <Row>

                <Col sm={6} md={8}>
                    <FormLabel className="w-100">
                        Cerca un libro
                        <FormControl name="ricerca" onChange={(e) => this.takeInputValue(e)}></FormControl>
                    </FormLabel>
                </Col>
                <Col sm={6} md={4}>
                    <FormLabel className="w-100">
                        Prezzo massimo
                        <FormSelect name="prezzoMassimo"  onChange={(e) => this.takeInputValue(e)}  className="w-100">
                            <option value="">tutti</option>
                            <option  value="20">20</option>
                            <option  value="50">50</option>
                        </FormSelect>
                    </FormLabel>
                </Col>
            </Row>

            <RowFiltri filter={this.setFilter} obj={this.state} />

            <Row >
                <p className="my-4">{datiFiltrati.length}Libri</p>
                {datiFiltrati.length <= 0 && <h4>Non ci sono Libri</h4>}
                <CardLibri datiFiltrati={datiFiltrati} />
            </Row>
        </Container>
    }
}
export default RowGriglia