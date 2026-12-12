
import {
  Heart,
  ShieldCheck,
  Truck
} from "lucide-react";

export default function Footer() {

  return (
    <footer className="footer">

      <div className="footer-perks">

        <span>
          <Truck />
          Fast delivery
        </span>

        <span>
          <ShieldCheck />
          Secure checkout demo
        </span>

        <span>
          <Heart />
          Made for shoppers
        </span>

      </div>

      <p>
        © {new Date().getFullYear()}
        {" "}ShopSphere. All Rights Reserved.
      </p>

    </footer>
  );
}
