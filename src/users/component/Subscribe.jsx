import React from "react";

const Subscribe = ({ onSubscribe }) => {
  return (
    <div className="bg-[#22275a] p-8 rounded-xl text-center shadow-lg">
      <h2 className="text-2xl text-white mb-2">Upgrade to Premium</h2>

      <p className="text-gray-300 mb-6">
        Subscribe to upload scripts, videos, and connect with creators.
      </p>

      <div className="bg-[#1B1F3B] p-6 rounded-lg mb-6">
        <p className="text-[#D4AF37] text-xl font-semibold">₹499 / month</p>
        <p className="text-gray-300 text-sm mt-2">
          &bull; Upload content &bull; View premium scripts &bull; Contact
          creators
        </p>
      </div>

      <button
        onClick={onSubscribe}
        className="bg-[#D4AF37] text-[#1B1F3B] px-8 py-2 rounded-full hover:opacity-90"
      >
        Subscribe Now
      </button>
    </div>
  );
};

export default Subscribe;
