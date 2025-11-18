import { Link } from "react-router-dom"
import ProductCard from "../components/ProductCard";
import { Products } from "../data/ProductData";



const Services = () => {
  // const params=useParams();
  // const {id}=params as  {id:string};

  // const location= useLocation();
  // const{ username, age}=location.state as { username: string; age: number };


  return (
    <>
      {/* <div className="text-center">Services Page</div>
     <h3 className="text-center" >username(state):{username}</h3>
     <p className="text-center">age():{age}</p>
     <p className="text-center">id(params):{id}</p> */}

      {Products.map((P, i) => (
        <>
          <ProductCard key={i} item={P} />
          <Link to={`/servicedetails/${P.name}`}>
            View Product
          </Link>
        </>
      ))}




    </>

  )
}

export default Services