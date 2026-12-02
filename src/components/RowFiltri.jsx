import { Button, Col, FormControl, FormLabel, FormSelect, Row} from "react-bootstrap"

const RowFiltri = ({ obj, filter }) => {
    return <>
   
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