import React from "react";

const Userinfo = ({ setshowUserinfo, input, setInput, getFirstLetter }) => {
  return (
    <div id="userInfo">
      {/* Close Button */}
      <span onClick={() => setshowUserinfo(false)}>&times;</span>

      <div className="content">
        <input
          type="text"
          placeholder="Enter your name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="cancel" onClick={() => setshowUserinfo(false)}>
          Cancel
        </button>
        <button className="confirm" onClick={getFirstLetter}>
          Confirm
        </button>
      </div>
    </div>
  );
};

export default Userinfo;
