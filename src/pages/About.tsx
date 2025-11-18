import Button from "../components/button"
import ProductCard from "../components/ProductCard"
import Contact from "./Contact"



const About = () => {
  return (
    <>
        <div>About Page</div>
        <Contact text="9182291523" />
        <Button label="click" color="danger"/>
        <ProductCard item={{id:1,name:"mobile",price:9000}}/>
    </>
  )
}

export default About