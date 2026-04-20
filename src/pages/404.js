import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center text-center" style={{ height: "100vh" }}>
      
      <h1 className="display-1 fw-bold text-danger">404</h1>
      
      <h3 className="mb-3">Page Not Found 😢</h3>
      
      <p className="text-muted mb-4">
        The page you are looking for doesn't exist or has been moved.
      </p>

      <Link href="/" className="btn btn-primary">
        Go Back Home
      </Link>
      
    </div>
  );
}
NotFound.getLayout = function(page) {
    return <>{ page}</>
}