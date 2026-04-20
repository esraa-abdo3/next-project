export default function ProductDetails({ product }) {
  return (
    <div className="container mt-5">

      <h2>{product.title}</h2>
      <div style={{display:"flex" , justifyContent:"space-between" , gap:"50px"}}>
             <div style={{border:"1px solid black" , borderRadius:"16px", width:"50%" , margin:"0 auto"}}>      <img
        src={product.thumbnail}
        alt={product.title}
        style={{ width: "300px", borderRadius: "10px" }}
      />

      </div>

      <div>
        
      <h4 className="mt-3">${product.price}</h4>

      <p>{product.description}</p>

      <div className="text-warning">
        {"⭐".repeat(Math.round(product.rating))}
        <span className="text-dark ms-2">
          ({product.rating})
        </span>
      </div>
        
   </div>


      </div>

 

    </div>
  );
}
export async function getStaticPaths() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  const paths = data.products.map((product) => ({
    params: { ID: product.id.toString() },
  }));

  return {
    paths,
    fallback: false,
  };
}
export async function getStaticProps(context) {
  const { ID} = context.params;

  const res = await fetch(`https://dummyjson.com/products/${ID}`);
  const product = await res.json();

  return {
    props: {
      product,
    },
  };
}