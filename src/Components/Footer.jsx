import "./Footer.css";
export default function Footer({ query, onQuery }) {
  return (
    <footer className="footer">
        <div className="footer-inner">
            <p>&copy; {new Date().getFullYear()} Departure. All rights reserved.</p>
        </div>
    </footer>
  );
}

