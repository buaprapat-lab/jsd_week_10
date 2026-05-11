const Dashboard = ({ email, onLogout }) => {
  return (
    <div className="bg-white p-10 rounded-xl shadow-2xl text-center max-w-md w-full">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Welcome Back!</h1>

      <div className="bg-emerald-100 p-4 rounded-lg mb-6">
        <p className="text-gray-600 text-sm uppercase tracking-wide">
          Your email
        </p>
        <p className="text-xl font-mono font-bold text-emerald-700">{email}</p>
      </div>

      <p className="text-gray-500 mb-8">
        Welcome to Hogwart!
        <br />
        Your status remain true unless you're expelled.
      </p>

      <button
        onClick={onLogout}
        className="w-full border-2 border-red-400 text-red-500 py-2 rounded-md font-bold hover:bg-red-50 transition"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
