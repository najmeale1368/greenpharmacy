import { Button } from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/");
  };
  return (
    <>
      <h2>Products Page (Protected)</h2>
      <Button label="Back to Home" onClick={handleClick} />
    </>
  );
}
export default Products;
