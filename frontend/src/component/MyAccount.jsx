import "tailwindcss";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyAccount = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyUser = async () => {
      let token = localStorage.getItem("tager");
      if (token) {
        let reqopt = {
          method: "GET",
          headers: { "Content-Type": "application/json", token },
        };

        try {
          // on verfication the data is fetced from the db of the user
          let result = await fetch(
            `${import.meta.env.VITE_BACKEND_URL}home`,
            reqopt
          );

          let data = await result.json();

          if (data === "User UnAuthorized") {
            navigate("/login");
          } else {
            setUser(data.message);
          }
        } catch (error) {
          console.log(error);
        }
      } else {
        console.log("token not founded");
      }
    };

    verifyUser();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 grid grid-cols-[280px_1fr]">
      {/* ================= SIDEBAR ================= */}
      <aside className="bg-gray-900 text-white flex flex-col items-center justify-center p-8 gap-6">
        <img
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQInby7t43TRm43pIHpenrZV1n0fN1eB9Fc0Q&s"
          }
          alt="Profile"
          className="w-24 h-24 rounded-full border-2 border-white object-cover"
        />
        <h2 className="text-xl font-semibold">{user?.name}</h2>
        <p className="text-gray-300 text-sm">{user?.email}</p>

        <button
          onClick={() => {
            localStorage.removeItem("userData");
            navigate("/login");
          }}
          className="mt-auto bg-red-500 hover:bg-red-600 py-2 px-4 rounded-lg w-full"
        >
          Logout
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="p-10 flex flex-col justify-center items-center">
        <div
          className="account-card bg-white rounded-2xl shadow-lg p-10 w-full max-w-md flex flex-col gap-6"
          style={{ padding: "20px 20px" }}
        >
          <h1 className="text-2xl font-bold text-gray-800 text-center ">
            My Account
          </h1>

          <div className="flex flex-col gap-2">
            <span
              className="text-gray-500 font-medium"
              style={{ font: "10px" }}
            >
              Name
            </span>
            <p style={{ border: "1px" }} className="text-gray-800 text-lg">
              {user?.name}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-gray-500 font-medium">Email</span>
            <p className="text-gray-800 text-lg">{user?.email}</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MyAccount;
