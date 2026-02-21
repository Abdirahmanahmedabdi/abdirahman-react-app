function Error () {
  const [error, setError] = useState(true);

  return <>{error && <p style={{ color: "red" }}>Something went wrong!</p>}</>;
}
export default Error