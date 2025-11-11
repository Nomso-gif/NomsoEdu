import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const PayPage = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const handlePaymentSuccess = async () => {
    try {
      // After successful payment, mark enrollment as paid
      const res = await fetch(
        `http://localhost:3000/api/enrollments/course/${id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fullName: `${user.firstName} ${user.lastName}`,
            email: user.email,
            phoneNumber: user.phoneNumber || "",
            paymentCompleted: true,
          }),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Payment failed");

      alert("Payment successful! You are now enrolled.");
      navigate(`/courses/${id}`);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="max-w-2xl mx-auto p-6 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">Payment Page</h1>
      <p className="mb-4">Complete your payment to enroll in this course.</p>

      {/* Integrate actual payment SDK here */}
      <button
        onClick={handlePaymentSuccess}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Pay Now
      </button>
    </section>
  );
};

export default PayPage;
