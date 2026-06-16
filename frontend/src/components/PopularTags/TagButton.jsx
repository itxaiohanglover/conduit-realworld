import { useFeedContext } from "../../context/FeedContext";

function TagButton({ tagsList }) {
  const { changeTab } = useFeedContext();

  const handleClick = (e) => {
    changeTab(e, "tag");
  };

  const FIRE_THRESHOLD = 2;

  return tagsList.slice(0, 50).map((name, index) => (
    <button className="tag-pill tag-default" key={name} onClick={handleClick}>
      {index < FIRE_THRESHOLD && <span>🔥 </span>}
      {name}
    </button>
  ));
}

export default TagButton;
