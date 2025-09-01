import { useState, type FunctionComponent } from "react";
import { LinkButton } from "../../components/LinkButton/LinkButton";
import "./Home.scss";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";

interface HomeProps {}
export const Home: FunctionComponent<HomeProps> = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const [isLogin, setIsLogin] = useState<boolean>(!!token);
  const [isError, setIsError] = useState(false);

  const handleClickLogout = () => {
    localStorage.removeItem("token");
    setIsLogin(false);
  };
  console.log("isLogin", isLogin);

  const handleClickProduct = () => {
    console.log("isLoginss", isLogin);

    if (isLogin) {
      navigate("/Products");
    } else {
      setIsError(true);
    }
  };
  return (
    <div className="home">
      <h1 className="hometext">داروخانه پنجه شاهین</h1>
      <div style={{ margin: "20px" }}>
        {isLogin ? (
          <Button label="خروج" onClick={handleClickLogout} />
        ) : (
          <LinkButton label="ورود" path="/login" />
        )}
      </div>
      <div style={{ margin: "30px" }}>
        <Button label="پروداکت" onClick={handleClickProduct} />
      </div>
      {isError && <p>لطفالاگین شوید</p>}
      {isLogin ? (
        <h3 style={{ color: "yellow", margin: "20px" }}>
          به داروخانه سبزخوش امدید
        </h3>
      ) : (
        ""
      )}
    </div>
  );
};
