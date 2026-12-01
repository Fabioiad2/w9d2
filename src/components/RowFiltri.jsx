import { ButtonGroup } from "react-bootstrap"

const RowFiltri = ({obj})=>{
    return <>
        <ButtonGroup className={obj.state.filter == 'titolo' && 'btn btn-dark'} onClick={()=>obj.setFilter('titolo')}>Titolo</ButtonGroup>
            <ButtonGroup className={obj.state.filter == 'crescente' && 'btn btn-dark'}  onClick={()=>this.setFilter('crescente')}>Prezzo Cresente</ButtonGroup>
            <ButtonGroup className={obj.state.filter == 'decrescente' && 'btn btn-dark'}  onClick={()=>this.setFilter('decrescente')}>Prezzo Decresente</ButtonGroup>
    </> 
}

export default RowFiltri