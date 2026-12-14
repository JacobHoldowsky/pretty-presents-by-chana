import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="wrap page narrow center">
      <h1>We couldn’t find that page</h1>
      <p className="lede">The gift may have moved. The full collection is in the shop.</p>
      <Link className="btn btn-primary" to="/catalog">
        Shop gifts
      </Link>
    </div>
  );
}

export default NotFound;
