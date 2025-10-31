import React, { useState } from "react";
import Avtar from "./Avtar.jsx";
import Userinfo from "./Userinfo.jsx";

const App = () => {
  const [showUserinfo, setShowUserinfo] = useState(false);
  const [showAvtar, setShowAvtar] = useState(false);

  const [input, setInput] = useState("");
  const [avtars, setAvtars] = useState([]);

  function getFirstLetter() {
    if (input.trim().length === 0) return;

    const firstLetter = input.slice(0, 1).toUpperCase();

    setAvtars([...avtars, { id: Date.now(), avtar: firstLetter }]);

    setInput("");
    setShowAvtar(true);
    setShowUserinfo(false);
  }

    function handleDelete(id) {
        setAvtars(avtars.filter((avatar) => avatar.id !== id))
    }
  return (
    <div id="userAvtar">
      {!showUserinfo && (
        <button onClick={() => setShowUserinfo(true)}>+</button>
      )}

      {showUserinfo && (
        <Userinfo
          setshowUserinfo={setShowUserinfo}
          input={input}
          setInput={setInput}
          getFirstLetter={getFirstLetter}
        />
      )}

      {showAvtar && <Avtar avtars={avtars}
                handleDelete={handleDelete} />}
    </div>
  );
};

export default App;
