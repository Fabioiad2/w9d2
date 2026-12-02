import { Button, Col, FormControl, FormLabel, FormSelect, Row } from "react-bootstrap"

const RowFiltri = ({ obj, filter, takeInputValue }) => {
    return <>
        <Row>

            <Col sm={6} md={8}>
                <FormLabel className="w-100">
                    Cerca un libro
                    <FormControl name="ricerca" onChange={(e) => takeInputValue(e)}></FormControl>
                </FormLabel>
            </Col>
            <Col sm={6} md={4}>
                <FormLabel className="w-100">
                    Prezzo massimo
                    <FormSelect name="prezzoMassimo" onChange={(e) => takeInputValue(e)} className="w-100">
                        <option value="">tutti</option>
                        <option value="20">20</option>
                        <option value="50">50</option>
                    </FormSelect>
                </FormLabel>
            </Col>
        </Row>
        <Button
            variant={obj.filter === 'titolo' ? 'dark' : 'outline-dark'}
            onClick={() => filter('titolo')}
        >
            Titolo
        </Button>
        <Button
            variant={obj.filter === 'crescente' ? 'dark' : 'outline-dark'}
            onClick={() => filter('crescente')}
        >
            Prezzo Crescente
        </Button>
        <Button
            variant={obj.filter === 'decrescente' ? 'dark' : 'outline-dark'}
            onClick={() => filter('decrescente')}
        >
            Prezzo Decrescente
        </Button>
    </>

}
export default RowFiltri