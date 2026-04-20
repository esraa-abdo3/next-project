import Link from "next/link";

export default function Homepage() {
  return (
    <div className="herosec d-flex align-items-center">
      <div className="container">
        <div className="col-md-6 text-white">
          <h1 className="fw-bold mb-3">
            Discover Amazing Products
          </h1>
          <p className="mb-4">
            Shop the latest trends with the best prices and quality.
          </p>
                  <button className="btn  px-4 py-2 fw-semibold"
                      style={{color:"white", backgroundColor:"#af4457"}}
                  
                  >
                      <Link href={"/products"} style={{color:"white" , textDecoration:"none"}}>
                               Shop Now
                      </Link>
       
          </button>
        </div>
      </div>
    </div>
  );
}