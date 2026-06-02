import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserHeader from "./UserHeader";
import Footer from "../../components/Footer";
import { paymentSuccessAPI } from "../../services/allAPIs";

const SuccessPay = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) return;

    const reqHeader = {
      Authorization: `Bearer ${token}`,
    };

    paymentSuccessAPI(reqHeader)
      .then(() => {
        // ✅ after DB update → go to profile
        navigate("/profile");
      })
      .catch((err) => {
        console.error("Payment success update failed", err);
      });
  }, []);

  return (
    <>
      <UserHeader />
      <img
        src="https://assets-v2.lottiefiles.com/a/0fec3d74-5606-11ef-8b0e-4ff82aa28e0f/SbuCh7VADR.gif"
        alt="Payment Success"
        style={{ width: "100%", height: "700px" }}
      />
      <Footer />
    </>
  );
};

export default SuccessPay;
