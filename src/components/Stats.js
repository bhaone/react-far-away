export default function Stats({ items }) {
  if (!items.length)
    return (
      <p className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </p>
    );

  const numItems = items.length;
  const numPackedItem = items.filter((item) => item.packed).length;
  const percentagePackedItem = Math.round((numPackedItem / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentagePackedItem === 100
          ? "You have everything! Ready to go ✈️"
          : `💼 You have ${numItems} items on your list, and you already packed
        ${numPackedItem} (${percentagePackedItem} %)`}
      </em>
    </footer>
  );
}
