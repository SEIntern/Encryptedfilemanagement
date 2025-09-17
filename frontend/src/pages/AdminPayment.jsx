import React from 'react';

const AdminPayment = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-800 px-4">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 text-white text-center">
        <h2 className="text-3xl font-extrabold mb-6 drop-shadow">
          Payment Required
        </h2>
        <p className="text-lg mb-4">
          Your admin account requires payment to access the dashboard.
        </p>
        <p className="text-md">
          Please contact support or make a payment to activate your account.
        </p>
        {/* You can add a payment form or a link to a payment portal here */}
      </div>
    </div>
  );
};

export default AdminPayment;
