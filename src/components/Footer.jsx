import { Container } from "react-bootstrap"
const Year  = new Date().getFullYear()

const Footer = ()=>{
    return <Container as={'footer'} fluid className="text-center">
        <p>EPICODE - copyright {Year} </p>
    </Container>
}
export default Footer