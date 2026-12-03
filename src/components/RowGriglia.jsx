import { Container, Row } from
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
       review : [],
       showModal:false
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
      takePost = async(bookid)=>{
        try{
            const response = await fetch(`${COMMENTS_URL}${bookid}`, {
            headers: {
            Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
            },
        })
            
            if(!response.ok){
                throw new Error()
            }

            const posts = await response.json()

            this.setState(prev=>({...prev, review: posts}))
            console.log(posts)
        }catch(err){
            console.log(err)
        }
        finally{

        }
     }

     openReviewModal = (bookid)=>{
        this.takePost(bookid)
        this.setState(prev=>({...prev, showModal: true}))
     }

     closeModal = ()=>{
                this.setState(prev=>({...prev, showModal: false}))

     }

     componentDidMount(){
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
                <CardLibri closeModal={this.closeModal} showModal={this.state.showModal} review={this.state.review} openModal={this.openReviewModal} datiFiltrati={datiFiltrati} />
            </Row>
        </Container>
    }
}
export default RowGriglia