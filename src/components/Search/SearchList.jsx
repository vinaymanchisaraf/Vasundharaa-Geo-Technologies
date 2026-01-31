import { useState } from "react";
import styles from "./Search.module.css";

const namesData = [
  "Vinay",
  "Sathwika",
  "Santhoshi",
  "Santhu",
  "Sanvika",
  "Sunitha",
  "Keshav",
  "Vishwa",
  "Ravi",
  "Arjun",
];

export default function SearchList() {
  const [query, setQuery] = useState("");

  const filteredNames = namesData.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  const highlightMatch = (name) => {
    if (!query) return name;

    const regex = new RegExp(`(${query})`, "gi");
    const parts = name.split(regex);

    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} className={styles.highlight}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className={styles.container}>
      <h2>Live Search</h2>

      <input
        type="text"
        placeholder="Search names..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles.input}
      />

      <p className={styles.count}>
        {filteredNames.length > 0
          ? `${filteredNames.length} match(es) found`
          : "No matches found"}
      </p>

      <ul className={styles.list}>
        {filteredNames.map((name, index) => (
          <li key={index}>{highlightMatch(name)}</li>
        ))}
      </ul>
    </div>
  );
}
