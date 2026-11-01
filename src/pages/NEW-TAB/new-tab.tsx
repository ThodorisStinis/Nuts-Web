import "../NEW-TAB/new-tab.css";
import { useSearchParams } from "react-router-dom";

function NewTab() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page") ?? 1);
  console.log(page);

  return (
    <div>
      <h1>Σελίδα {page}</h1>

      {page === 1 && <p>Αμύγδαλα</p>}
      {page === 2 && <p>Καρύδια</p>}
      {page === 3 && <p>Φιστίκια</p>}

      <button onClick={() => setSearchParams({ page: "1" })}>Page 1</button>

      <button onClick={() => setSearchParams({ page: "2" })}>Page 2</button>

      <button onClick={() => setSearchParams({ page: "3" })}>Page 3</button>
    </div>
  );
}

export default NewTab;
