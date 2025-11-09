const Home = ({ onExit }) => {
  return (
    <>
      <h1>Home</h1>
      <h2>welcome to my application</h2>
      <button type="button" onClick={onExit}>
        Exit
      </button>
    </>
  );
};

export default Home;
