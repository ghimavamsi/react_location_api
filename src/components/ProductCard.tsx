type ProductcardProps={
    item:{
        id:number;
        name:string;
        price:number;
    }
}

const ProductCard = ({item}:ProductcardProps) => {
  return (
    <div className="card p-3 m-2">
        <h5>{item.name}</h5>
        <p>price:${item.price}</p>
    </div>
  )
}

export default ProductCard;