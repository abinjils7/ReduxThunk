import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Fetchpost from "./PostSlice";

export default function PostUI() {
  const dispatch = useDispatch();
  const { Posts, loading, error } = useSelector((state) => state.Posts);

  useEffect(() => {
    dispatch(Fetchpost());
  }, []);

  if (loading) return <h1>Fetching the data please wait</h1>;
  if (error) return <h2>{error}</h2>;

  console.log(Posts);

  return (
    <ul>
      <li>
        {Posts.map((p) => {
          return <p key={p.id}>{p.title}</p>;
        })}
      </li>
    </ul>
  );
}
