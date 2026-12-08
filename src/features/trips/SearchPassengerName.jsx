import { useSearchParams } from "react-router-dom";

function SearchPassengerName() {
  const [searchParams, setSearchParams] = useSearchParams();

  const name = searchParams.get("name") || "";

  function handleName(e) {
    if (!e.target.value) searchParams.delete("name");
    else searchParams.set("name", e.target.value);
    setSearchParams(searchParams);
  }

  return (
    <input
      className="trip-search"
      name="name"
      placeholder="ابحث باسم الراكب"
      value={name}
      onChange={handleName}
    />
  );
}

export default SearchPassengerName;
