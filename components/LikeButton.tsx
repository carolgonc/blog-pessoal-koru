'use client';

import { useState } from 'react';

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  function handleClick() {
    setLikes(likes + 1);
  }

  return (
    <button
      onClick={handleClick}
      className="mt-4 px-4 py-2 bg-[#a53860] text-white font-bold rounded-full shadow-md hover:bg-[#da627d] transition-colors duration-200"
    >
      Curtir ({likes})
    </button>
  );
}