import { companyNavigateButtons } from "../../../pages/company/company.config";
import { Link } from "react-router-dom";

function ShowProductList() {
  return (
    <>
      <h3 className="poducts-label">Προϊόντα</h3>
      <ul>
        {companyNavigateButtons.map((btn) => (
          <li key={btn.id} className="company-button-list">
            <Link to={btn.navigateUrl ?? ""} className="category-links">
              {btn.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ShowProductList;
