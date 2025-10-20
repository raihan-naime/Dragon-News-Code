import React from "react";
import Facebook from '../../assets/fb.png'
import Twitter from '../../assets/twitter.png'
import Instagram from '../../assets/instagram.png'

const FindUs = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mt-8 mb-5">Find Us On</h2>
      <div>
        <div className="join join-vertical w-full">
        <button className="btn bg-base-100 justify-start join-item">
          <img src={Facebook} alt="" />
          Facebook</button>
        <button className="btn bg-base-100 justify-start join-item">
          <img src={Twitter} alt="" />
         
          Twitter</button>
        <button className="btn bg-base-100 justify-start join-item">
          <img src={Instagram} alt="" />
          Instagram</button>
      </div>
      </div>
    </div>
  );
};

export default FindUs;
